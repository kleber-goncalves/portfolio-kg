const PROJECTS_ROUTE = "/projetos";
const PROJECTS_DESCRIPTION_AUDIT_PARAM = "auditProjectsDescription";

/**
 * Diagnostic-only switch used to measure the LCP paragraph without its GSAP
 * entrance animation. No effect on normal routes or normal /projetos visits.
 */
export function isProjectsDescriptionStaticAudit(pathname, search = "") {
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";

    if (normalizedPath !== PROJECTS_ROUTE) return false;

    return new URLSearchParams(search).get(PROJECTS_DESCRIPTION_AUDIT_PARAM) === "static";
}
