/**
 * Encaminha marcos para o coletor injetado pelo script de auditoria.
 *
 * Em navegação normal, window.__HOME_PERF_AUDIT__ não existe e a função
 * retorna imediatamente. O coletor é instalado apenas pelo Playwright
 * quando a URL contém ?perfAudit=1.
 */
export function markHomePerformance(name, detail = {}) {
    if (typeof window === "undefined") return;

    const audit = window.__HOME_PERF_AUDIT__;

    if (typeof audit?.mark !== "function") return;

    audit.mark(name, detail);
}
