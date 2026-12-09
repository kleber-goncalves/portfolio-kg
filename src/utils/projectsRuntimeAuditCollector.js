const PROJECTS_ROUTE = "/projetos";
const AUDIT_PARAM = "auditProjectsRuntime";
const AUDIT_DURATION_MS = 20000;
const FRAME_GAP_WARNING_MS = 32;
const FRAME_GAP_SEVERE_MS = 50;

function round(value) {
    return Math.round(value * 100) / 100;
}

export function isProjectsRuntimeAuditEnabled(pathname, search = "") {
    const normalizedPath = pathname.endsWith("/") && pathname.length > 1
        ? pathname.slice(0, -1)
        : pathname;

    if (normalizedPath !== PROJECTS_ROUTE) return false;

    return new URLSearchParams(search).get(AUDIT_PARAM) === "1";
}

function appendEvent(audit, name, detail = {}, occurredAt = performance.now()) {
    const event = {
        name,
        atMs: round(occurredAt - audit.startedAt),
        detail,
    };

    audit.events.push(event);

    try {
        performance.mark(`projects-runtime:${name}`);
    } catch {
        // A falha de Performance API não deve interferir na navegação.
    }

    return event;
}

function collectNavigationTiming() {
    const navigation = performance.getEntriesByType("navigation")[0];

    if (!navigation) return null;

    return {
        type: navigation.type,
        responseStart: round(navigation.responseStart),
        responseEnd: round(navigation.responseEnd),
        domInteractive: round(navigation.domInteractive),
        domContentLoaded: round(navigation.domContentLoadedEventEnd),
        loadEventEnd: round(navigation.loadEventEnd),
        duration: round(navigation.duration),
    };
}

function collectScriptResources() {
    const origin = window.location.origin;

    return performance
        .getEntriesByType("resource")
        .filter((entry) => {
            try {
                const resourceUrl = new URL(entry.name);
                return resourceUrl.origin === origin && resourceUrl.pathname.toLowerCase().endsWith(".js");
            } catch {
                return false;
            }
        })
        .map((entry) => ({
            url: entry.name.replace(origin, ""),
            durationMs: round(entry.duration),
            transferSize: entry.transferSize ?? null,
            decodedBodySize: entry.decodedBodySize ?? null,
        }))
        .sort((a, b) => b.durationMs - a.durationMs)
        .slice(0, 20);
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

                if (audit.longTasks.length > 100) {
                    audit.longTasks.splice(0, audit.longTasks.length - 100);
                }
            });

            observer.observe({ type: "longtask", buffered: true });
            audit.observers.push(observer);
            audit.longTaskObserverAvailable = true;
            audit.entryTypeSupport.longtask = true;
        } catch {
            audit.longTaskObserverAvailable = false;
            audit.entryTypeSupport.longtask = false;
        }
    }

    for (const entryType of ["paint", "largest-contentful-paint"]) {
        try {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entryType === "paint") {
                        audit.paint[entry.name] = {
                            startTimeMs: round(entry.startTime),
                            relativeToAuditMs: round(entry.startTime - audit.startedAt),
                        };
                        continue;
                    }

                    const element = entry.element;
                    const className = typeof element?.className === "string"
                        ? element.className
                        : "";

                    audit.lcpCandidates.push({
                        startTimeMs: round(entry.startTime),
                        relativeToAuditMs: round(entry.startTime - audit.startedAt),
                        renderTimeMs: round(entry.renderTime ?? 0),
                        loadTimeMs: round(entry.loadTime ?? 0),
                        size: entry.size ?? null,
                        elementTag: element?.tagName?.toLowerCase() ?? null,
                        elementId: element?.id ?? null,
                        elementClass: className.slice(0, 120),
                    });

                    if (audit.lcpCandidates.length > 10) {
                        audit.lcpCandidates.shift();
                    }
                }
            });

            observer.observe({ type: entryType, buffered: true });
            audit.entryTypeSupport[entryType] = true;
            audit.observers.push(observer);
        } catch {
            audit.entryTypeSupport[entryType] = false;
        }
    }

    const handleScroll = () => {
        audit.scroll.eventCount += 1;

        if (audit.scroll.firstEventAtMs === null) {
            audit.scroll.firstEventAtMs = round(performance.now() - audit.startedAt);
        }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    audit.cleanups.push(() => window.removeEventListener("scroll", handleScroll));

    let previousFrameAt = null;

    const sampleFrame = (timestamp) => {
        if (audit.finished) return;

        if (previousFrameAt !== null) {
            const interval = timestamp - previousFrameAt;
            const frames = audit.frames;

            frames.sampleCount += 1;
            frames.totalIntervalMs += interval;
            frames.maxIntervalMs = Math.max(frames.maxIntervalMs, interval);

            if (interval > FRAME_GAP_WARNING_MS) frames.gapsOver32ms += 1;
            if (interval > FRAME_GAP_SEVERE_MS) frames.gapsOver50ms += 1;

            if (frames.intervalsMs.length < 600) {
                frames.intervalsMs.push(round(interval));
            }
        }

        previousFrameAt = timestamp;

        if (timestamp - audit.startedAt < AUDIT_DURATION_MS) {
            audit.frameRequestId = window.requestAnimationFrame(sampleFrame);
        }
    };

    audit.frameRequestId = window.requestAnimationFrame(sampleFrame);

    audit.finishTimeoutId = window.setTimeout(() => {
        finishProjectsRuntimeAudit();
    }, AUDIT_DURATION_MS + 100);
}

function getOrCreateAudit() {
    if (typeof window === "undefined" || typeof performance === "undefined") return null;

    if (!isProjectsRuntimeAuditEnabled(window.location.pathname, window.location.search)) {
        return null;
    }

    if (window.__PROJECTS_RUNTIME_AUDIT__) {
        return window.__PROJECTS_RUNTIME_AUDIT__;
    }

    const pending = window.__PROJECTS_RUNTIME_AUDIT_PENDING__ ?? [];
    const firstPendingAt = pending[0]?.occurredAt ?? performance.now();
    const audit = {
        enabled: true,
        route: PROJECTS_ROUTE,
        startedAt: firstPendingAt,
        startedAtIso: new Date().toISOString(),
        navigation: collectNavigationTiming(),
        events: [],
        longTasks: [],
        paint: {},
        lcpCandidates: [],
        entryTypeSupport: {
            paint: null,
            "largest-contentful-paint": null,
            longtask: null,
        },
        longTaskObserverAvailable: null,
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
        scroll: {
            eventCount: 0,
            firstEventAtMs: null,
        },
    };

    window.__PROJECTS_RUNTIME_AUDIT__ = audit;
    appendEvent(audit, "runtime-audit:started", {
        readyState: document.readyState,
        viewport: {
            width: window.innerWidth,
            height: window.innerHeight,
            devicePixelRatio: window.devicePixelRatio,
        },
        navigation: audit.navigation,
    }, firstPendingAt);
    startCollectors(audit);

    return audit;
}

export function flushProjectsRuntimeAuditEvents() {
    const audit = getOrCreateAudit();
    if (!audit || audit.finished) return null;

    const pending = window.__PROJECTS_RUNTIME_AUDIT_PENDING__ ?? [];
    window.__PROJECTS_RUNTIME_AUDIT_PENDING__ = [];

    for (const event of pending) {
        appendEvent(audit, event.name, event.detail, event.occurredAt);
    }

    return audit;
}

export function startProjectsRuntimeAudit(detail = {}) {
    const audit = flushProjectsRuntimeAuditEvents();
    if (!audit) return null;

    appendEvent(audit, "app:runtime-audit-mounted", detail);
    return audit;
}

export function markProjectsRuntimeAudit(name, detail = {}) {
    const occurredAt = performance.now();
    const pending = window.__PROJECTS_RUNTIME_AUDIT_PENDING__ ?? (window.__PROJECTS_RUNTIME_AUDIT_PENDING__ = []);
    pending.push({ name, detail, occurredAt });

    return flushProjectsRuntimeAuditEvents();
}

export function measureProjectsRuntimeAudit(name, callback, detail = {}) {
    const audit = getOrCreateAudit();
    if (!audit || audit.finished) return callback();

    const startedAt = performance.now();
    appendEvent(audit, `${name}:start`, detail);

    try {
        const result = callback();
        appendEvent(audit, `${name}:end`, {
            ...detail,
            durationMs: round(performance.now() - startedAt),
        });
        return result;
    } catch (error) {
        appendEvent(audit, `${name}:error`, {
            ...detail,
            durationMs: round(performance.now() - startedAt),
            message: error instanceof Error ? error.message : String(error),
        });
        throw error;
    }
}

export function finishProjectsRuntimeAudit() {
    const audit = typeof window !== "undefined"
        ? window.__PROJECTS_RUNTIME_AUDIT__
        : null;

    if (!audit || audit.finished) return audit;

    audit.finished = true;
    audit.finishedAtMs = round(performance.now() - audit.startedAt);
    audit.frames.averageIntervalMs = audit.frames.sampleCount
        ? round(audit.frames.totalIntervalMs / audit.frames.sampleCount)
        : null;
    audit.frames.intervalsMs.sort((a, b) => a - b);
    audit.frames.p95IntervalMs = audit.frames.intervalsMs.length
        ? audit.frames.intervalsMs[Math.min(
            audit.frames.intervalsMs.length - 1,
            Math.ceil(audit.frames.intervalsMs.length * 0.95) - 1,
        )]
        : null;
    delete audit.frames.intervalsMs;
    audit.resources = collectScriptResources();

    for (const observer of audit.observers) observer.disconnect();
    for (const cleanup of audit.cleanups) cleanup();

    if (audit.frameRequestId !== null) {
        window.cancelAnimationFrame(audit.frameRequestId);
    }
    if (audit.finishTimeoutId !== null) {
        window.clearTimeout(audit.finishTimeoutId);
    }

    appendEvent(audit, "runtime-audit:finished", {
        durationMs: audit.finishedAtMs,
        longTaskCount: audit.longTasks.length,
        frameGapsOver32ms: audit.frames.gapsOver32ms,
        frameGapsOver50ms: audit.frames.gapsOver50ms,
        scrollEventCount: audit.scroll.eventCount,
    });

    console.info(
        "[Projects runtime audit] Diagnóstico concluído. Consulte window.__PROJECTS_RUNTIME_AUDIT__.",
        audit,
    );

    return audit;
}
