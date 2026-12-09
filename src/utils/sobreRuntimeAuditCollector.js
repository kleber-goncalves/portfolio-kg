const SOBRE_ROUTE = "/sobre";
const AUDIT_PARAM = "auditSobreRuntime";
const AUDIT_DURATION_MS = 20000;
const MAX_FRAME_SAMPLES = 3000;

function round(value) { return Math.round(value * 100) / 100; }

function isAuditEnabled() {
    return typeof window !== "undefined"
        && window.location.pathname.replace(/\/+$/, "") === SOBRE_ROUTE
        && new URLSearchParams(window.location.search).get(AUDIT_PARAM) === "1";
}

function appendEvent(audit, name, detail = {}, occurredAt = performance.now()) {
    audit.events.push({ name, atMs: round(occurredAt - audit.startedAt), detail });
    try { performance.mark(`sobre-runtime:${name}`); } catch { /* Diagnostic-only mark. */ }
}

function collectNavigationTiming() {
    const nav = performance.getEntriesByType("navigation")[0];
    if (!nav) return null;
    return {
        type: nav.type,
        responseStart: round(nav.responseStart),
        responseEnd: round(nav.responseEnd),
        domInteractive: round(nav.domInteractive),
        domContentLoaded: round(nav.domContentLoadedEventEnd),
        loadEventEnd: round(nav.loadEventEnd),
        duration: round(nav.duration),
    };
}

function collectResources() {
    const origin = window.location.origin;
    return performance.getEntriesByType("resource")
        .filter((entry) => {
            try {
                const url = new URL(entry.name);
                return url.origin === origin
                    && ["img", "script", "link", "css", "fetch", "xmlhttprequest"].includes(entry.initiatorType);
            } catch { return false; }
        })
        .map((entry) => ({
            url: entry.name.replace(origin, ""),
            initiatorType: entry.initiatorType,
            startTimeMs: round(entry.startTime),
            durationMs: round(entry.duration),
            responseEndMs: round(entry.responseEnd),
            transferSize: entry.transferSize ?? null,
            encodedBodySize: entry.encodedBodySize ?? null,
            decodedBodySize: entry.decodedBodySize ?? null,
        }))
        .sort((a, b) => a.startTimeMs - b.startTimeMs)
        .slice(0, 80);
}

function startCollectors(audit) {
    if ("PerformanceObserver" in window) {
        try {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    audit.longTasks.push({
                        startAtMs: round(entry.startTime - audit.startedAt),
                        durationMs: round(entry.duration),
                        name: entry.name,
                    });
                }
                if (audit.longTasks.length > 100) audit.longTasks.splice(0, audit.longTasks.length - 100);
            });
            observer.observe({ type: "longtask", buffered: true });
            audit.observers.push(observer);
            audit.entryTypeSupport.longtask = true;
        } catch { audit.entryTypeSupport.longtask = false; }

        for (const type of ["paint", "largest-contentful-paint", "layout-shift"]) {
            try {
                const observer = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        if (type === "paint") {
                            audit.paint[entry.name] = {
                                startTimeMs: round(entry.startTime),
                                relativeToAuditMs: round(entry.startTime - audit.startedAt),
                            };
                        } else if (type === "layout-shift") {
                            if (entry.hadRecentInput) continue;
                            audit.layoutShifts.push({
                                startTimeMs: round(entry.startTime),
                                relativeToAuditMs: round(entry.startTime - audit.startedAt),
                                value: round(entry.value),
                                sourceCount: entry.sources?.length ?? 0,
                            });
                        } else {
                            const el = entry.element;
                            audit.lcpCandidates.push({
                                startTimeMs: round(entry.startTime),
                                relativeToAuditMs: round(entry.startTime - audit.startedAt),
                                renderTimeMs: round(entry.renderTime ?? 0),
                                loadTimeMs: round(entry.loadTime ?? 0),
                                size: entry.size ?? null,
                                elementTag: el?.tagName?.toLowerCase() ?? null,
                                elementId: el?.id ?? null,
                                elementClass: typeof el?.className === "string" ? el.className.slice(0, 120) : "",
                                imageUrl: entry.url ?? null,
                            });
                            if (audit.lcpCandidates.length > 12) audit.lcpCandidates.shift();
                        }
                    }
                });
                observer.observe({ type, buffered: true });
                audit.entryTypeSupport[type] = true;
                audit.observers.push(observer);
            } catch { audit.entryTypeSupport[type] = false; }
        }
    }

    const onScroll = () => {
        audit.scroll.eventCount += 1;
        if (audit.scroll.firstEventAtMs === null) {
            audit.scroll.firstEventAtMs = round(performance.now() - audit.startedAt);
        }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    audit.cleanups.push(() => window.removeEventListener("scroll", onScroll));

    let previousFrame = null;
    const sample = (timestamp) => {
        if (audit.finished) return;
        if (previousFrame !== null) {
            const interval = timestamp - previousFrame;
            audit.frames.sampleCount += 1;
            audit.frames.totalIntervalMs += interval;
            audit.frames.maxIntervalMs = Math.max(audit.frames.maxIntervalMs, interval);
            if (interval > 32) audit.frames.gapsOver32ms += 1;
            if (interval > 50) audit.frames.gapsOver50ms += 1;
            if (audit.frames.intervalsMs.length < MAX_FRAME_SAMPLES) audit.frames.intervalsMs.push(round(interval));
        }
        previousFrame = timestamp;
        if (timestamp - audit.startedAt < AUDIT_DURATION_MS) {
            audit.frameRequestId = window.requestAnimationFrame(sample);
        }
    };
    audit.frameRequestId = window.requestAnimationFrame(sample);
    audit.finishTimeoutId = window.setTimeout(finishSobreRuntimeAudit, AUDIT_DURATION_MS + 150);
}

function getOrCreateAudit() {
    if (typeof window === "undefined" || typeof performance === "undefined" || !isAuditEnabled()) return null;
    if (window.__SOBRE_RUNTIME_AUDIT__) return window.__SOBRE_RUNTIME_AUDIT__;

    const pending = window.__SOBRE_RUNTIME_AUDIT_PENDING__ ?? [];
    const startedAt = pending[0]?.occurredAt ?? performance.now();
    const audit = {
        enabled: true,
        route: SOBRE_ROUTE,
        startedAt,
        startedAtIso: new Date().toISOString(),
        navigation: collectNavigationTiming(),
        events: [],
        longTasks: [],
        paint: {},
        lcpCandidates: [],
        layoutShifts: [],
        resources: [],
        entryTypeSupport: { paint: null, "largest-contentful-paint": null, longtask: null, "layout-shift": null },
        observers: [],
        cleanups: [],
        frameRequestId: null,
        finishTimeoutId: null,
        finished: false,
        frames: {
            sampleCount: 0,
            totalIntervalMs: 0,
            maxIntervalMs: 0,
            gapsOver32ms: 0,
            gapsOver50ms: 0,
            intervalsMs: [],
        },
        scroll: { eventCount: 0, firstEventAtMs: null },
    };

    window.__SOBRE_RUNTIME_AUDIT__ = audit;
    appendEvent(audit, "runtime-audit:started", {
        readyState: document.readyState,
        visibilityState: document.visibilityState,
        viewport: {
            width: window.innerWidth,
            height: window.innerHeight,
            devicePixelRatio: window.devicePixelRatio,
        },
        navigation: audit.navigation,
    }, startedAt);
    startCollectors(audit);
    window.__finishSobreRuntimeAudit__ = finishSobreRuntimeAudit;
    return audit;
}

export function flushSobreRuntimeAuditEvents() {
    const audit = getOrCreateAudit();
    if (!audit || audit.finished) return null;
    const pending = window.__SOBRE_RUNTIME_AUDIT_PENDING__ ?? [];
    window.__SOBRE_RUNTIME_AUDIT_PENDING__ = [];
    for (const event of pending) appendEvent(audit, event.name, event.detail, event.occurredAt);
    return audit;
}

export function finishSobreRuntimeAudit() {
    const audit = typeof window !== "undefined" ? window.__SOBRE_RUNTIME_AUDIT__ : null;
    if (!audit || audit.finished) return audit;

    audit.finished = true;
    audit.finishedAtMs = round(performance.now() - audit.startedAt);
    audit.frames.averageIntervalMs = audit.frames.sampleCount
        ? round(audit.frames.totalIntervalMs / audit.frames.sampleCount)
        : null;
    audit.frames.intervalsMs.sort((a, b) => a - b);
    audit.frames.p95IntervalMs = audit.frames.intervalsMs.length
        ? audit.frames.intervalsMs[Math.min(audit.frames.intervalsMs.length - 1, Math.ceil(audit.frames.intervalsMs.length * 0.95) - 1)]
        : null;
    delete audit.frames.intervalsMs;
    audit.resources = collectResources();

    audit.observers.forEach((observer) => observer.disconnect());
    audit.cleanups.forEach((cleanup) => cleanup());
    if (audit.frameRequestId !== null) window.cancelAnimationFrame(audit.frameRequestId);
    if (audit.finishTimeoutId !== null) window.clearTimeout(audit.finishTimeoutId);

    appendEvent(audit, "runtime-audit:finished", {
        durationMs: audit.finishedAtMs,
        longTaskCount: audit.longTasks.length,
        layoutShiftCount: audit.layoutShifts.length,
        frameGapsOver32ms: audit.frames.gapsOver32ms,
        frameGapsOver50ms: audit.frames.gapsOver50ms,
        scrollEventCount: audit.scroll.eventCount,
        resourceCount: audit.resources.length,
    });
    console.info("[Sobre runtime audit] Diagnóstico concluído. Consulte window.__SOBRE_RUNTIME_AUDIT__.", audit);
    return audit;
}
