const PROJECTS_ROUTE = "/projetos";
const PROJECTS_PRELOADER_AUDIT_PARAM = "auditProjectsPreloader";

/**
 * Diagnostic-only switch that bypasses the global Preloader on /projetos.
 * The normal route and all other pages retain the regular loading experience.
 */
export function shouldSkipProjectsPreloaderForAudit(pathname, search = "") {
    const normalizedPath = pathname.replace(/\\/+$/, "") || "/";

    if (normalizedPath !== PROJECTS_ROUTE) return false;

    return new URLSearchParams(search).get(PROJECTS_PRELOADER_AUDIT_PARAM) === "off";
}
