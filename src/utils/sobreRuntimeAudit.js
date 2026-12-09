const SOBRE_ROUTE = "/sobre";
const AUDIT_PARAM = "auditSobreRuntime";
let collectorPromise = null;

export function isSobreRuntimeAuditEnabled(pathname, search = "") {
    const normalizedPath = pathname.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
    return normalizedPath === SOBRE_ROUTE && new URLSearchParams(search).get(AUDIT_PARAM) === "1";
}

function isRuntimeAuditActive() {
    return typeof window !== "undefined"
        && typeof performance !== "undefined"
        && !window.__SOBRE_RUNTIME_AUDIT__?.finished
        && isSobreRuntimeAuditEnabled(window.location.pathname, window.location.search);
}

function loadCollector() {
    if (!collectorPromise) collectorPromise = import("./sobreRuntimeAuditCollector.js");
    return collectorPromise;
}

export function markSobreRuntimeAudit(name, detail = {}) {
    if (!isRuntimeAuditActive()) return null;
    const pending = window.__SOBRE_RUNTIME_AUDIT_PENDING__
        ?? (window.__SOBRE_RUNTIME_AUDIT_PENDING__ = []);
    const event = { name, detail, occurredAt: performance.now() };
    pending.push(event);
    void loadCollector()
        .then((collector) => collector.flushSobreRuntimeAuditEvents())
        .catch((error) => console.warn("[Sobre runtime audit] Falha ao carregar coletor.", error));
    return event;
}

export function startSobreRuntimeAudit(detail = {}) {
    return markSobreRuntimeAudit("app:runtime-audit-mounted", detail);
}

export function measureSobreRuntimeAudit(name, callback, detail = {}) {
    if (!isRuntimeAuditActive()) return callback();
    const startedAt = performance.now();
    markSobreRuntimeAudit(`${name}:start`, detail);
    try {
        const result = callback();
        markSobreRuntimeAudit(`${name}:end`, {
            ...detail,
            durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
        });
        return result;
    } catch (error) {
        markSobreRuntimeAudit(`${name}:error`, {
            ...detail,
            durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
            message: error instanceof Error ? error.message : String(error),
        });
        throw error;
    }
}
