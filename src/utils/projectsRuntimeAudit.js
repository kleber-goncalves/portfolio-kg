const PROJECTS_ROUTE = "/projetos";
const AUDIT_PARAM = "auditProjectsRuntime";

let collectorPromise = null;

export function isProjectsRuntimeAuditEnabled(pathname, search = "") {
    const normalizedPath = pathname.endsWith("/") && pathname.length > 1
        ? pathname.slice(0, -1)
        : pathname;

    if (normalizedPath !== PROJECTS_ROUTE) return false;

    return new URLSearchParams(search).get(AUDIT_PARAM) === "1";
}

function isRuntimeAuditActive() {
    return typeof window !== "undefined"
        && typeof performance !== "undefined"
        && !window.__PROJECTS_RUNTIME_AUDIT__?.finished
        && isProjectsRuntimeAuditEnabled(window.location.pathname, window.location.search);
}

function loadCollector() {
    if (!collectorPromise) {
        collectorPromise = import("./projectsRuntimeAuditCollector.js");
    }

    return collectorPromise;
}

export function markProjectsRuntimeAudit(name, detail = {}) {
    if (!isRuntimeAuditActive()) return null;

    const pending = window.__PROJECTS_RUNTIME_AUDIT_PENDING__
        ?? (window.__PROJECTS_RUNTIME_AUDIT_PENDING__ = []);

    const event = {
        name,
        detail,
        occurredAt: performance.now(),
    };

    pending.push(event);

    void loadCollector()
        .then((collector) => collector.flushProjectsRuntimeAuditEvents())
        .catch((error) => {
            console.warn("[Projects runtime audit] Não foi possível carregar o coletor.", error);
        });

    return event;
}

export function startProjectsRuntimeAudit(detail = {}) {
    return markProjectsRuntimeAudit("app:runtime-audit-mounted", detail);
}

export function measureProjectsRuntimeAudit(name, callback, detail = {}) {
    if (!isRuntimeAuditActive()) return callback();

    const startedAt = performance.now();
    markProjectsRuntimeAudit(`${name}:start`, detail);

    try {
        const result = callback();

        markProjectsRuntimeAudit(`${name}:end`, {
            ...detail,
            durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
        });

        return result;
    } catch (error) {
        markProjectsRuntimeAudit(`${name}:error`, {
            ...detail,
            durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
            message: error instanceof Error ? error.message : String(error),
        });
        throw error;
    }
}

export async function finishProjectsRuntimeAudit() {
    if (!isRuntimeAuditActive()) return null;

    const collector = await loadCollector();
    collector.flushProjectsRuntimeAuditEvents();
    return collector.finishProjectsRuntimeAudit();
}
