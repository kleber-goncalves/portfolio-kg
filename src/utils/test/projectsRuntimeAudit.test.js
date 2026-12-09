import { describe, expect, it } from "vitest";

import { isProjectsRuntimeAuditEnabled } from "../projectsRuntimeAudit.js";

describe("projectsRuntimeAudit", () => {
    it("ativa o diagnóstico somente em /projetos com o parâmetro explícito", () => {
        expect(isProjectsRuntimeAuditEnabled("/projetos", "?auditProjectsRuntime=1")).toBe(true);
        expect(isProjectsRuntimeAuditEnabled("/projetos/", "?auditProjectsRuntime=1")).toBe(true);
    });

    it("não ativa o diagnóstico em outras rotas", () => {
        expect(isProjectsRuntimeAuditEnabled("/", "?auditProjectsRuntime=1")).toBe(false);
        expect(isProjectsRuntimeAuditEnabled("/sobre", "?auditProjectsRuntime=1")).toBe(false);
    });

    it("mantém a navegação normal sem parâmetro ou com valor diferente", () => {
        expect(isProjectsRuntimeAuditEnabled("/projetos", "")).toBe(false);
        expect(isProjectsRuntimeAuditEnabled("/projetos", "?auditProjectsRuntime=0")).toBe(false);
        expect(isProjectsRuntimeAuditEnabled("/projetos", "?auditProjectsRuntime=true")).toBe(false);
        expect(isProjectsRuntimeAuditEnabled("/projetos", "?auditProjectsPreloader=off")).toBe(false);
    });

    it("aceita parâmetros adicionais sem ampliar o escopo do diagnóstico", () => {
        expect(isProjectsRuntimeAuditEnabled(
            "/projetos",
            "?auditProjectsRuntime=1&source=preview",
        )).toBe(true);

        expect(isProjectsRuntimeAuditEnabled(
            "/projetos-extra",
            "?auditProjectsRuntime=1&source=preview",
        )).toBe(false);
    });
});
