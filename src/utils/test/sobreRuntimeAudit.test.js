import { describe, expect, it } from "vitest";
import { isSobreRuntimeAuditEnabled } from "../sobreRuntimeAudit.js";

describe("sobreRuntimeAudit", () => {
    it("ativa somente em /sobre com o parâmetro explícito", () => {
        expect(isSobreRuntimeAuditEnabled("/sobre", "?auditSobreRuntime=1")).toBe(true);
        expect(isSobreRuntimeAuditEnabled("/sobre/", "?auditSobreRuntime=1")).toBe(true);
    });
    it("não ativa em outras rotas", () => {
        expect(isSobreRuntimeAuditEnabled("/", "?auditSobreRuntime=1")).toBe(false);
        expect(isSobreRuntimeAuditEnabled("/projetos", "?auditSobreRuntime=1")).toBe(false);
    });
    it("mantém a navegação normal sem parâmetro válido", () => {
        expect(isSobreRuntimeAuditEnabled("/sobre", "")).toBe(false);
        expect(isSobreRuntimeAuditEnabled("/sobre", "?auditSobreRuntime=0")).toBe(false);
        expect(isSobreRuntimeAuditEnabled("/sobre", "?auditSobreRuntime=true")).toBe(false);
    });
    it("aceita parâmetros extras sem ampliar o escopo", () => {
        expect(isSobreRuntimeAuditEnabled("/sobre", "?auditSobreRuntime=1&source=preview")).toBe(true);
        expect(isSobreRuntimeAuditEnabled("/sobre-extra", "?auditSobreRuntime=1")).toBe(false);
    });
});
