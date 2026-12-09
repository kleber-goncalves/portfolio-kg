import { describe, expect, it } from "vitest";

import { isProjectsDescriptionStaticAudit } from "../routeEntranceAudit.js";

describe("routeEntranceAudit", () => {
    it("desativa somente a animação do parágrafo em /projetos com o parâmetro explícito", () => {
        expect(isProjectsDescriptionStaticAudit(
            "/projetos",
            "?auditProjectsDescription=static",
        )).toBe(true);
    });

    it("aceita /projetos/ sem ampliar o escopo para outras rotas", () => {
        expect(isProjectsDescriptionStaticAudit(
            "/projetos/",
            "?auditProjectsDescription=static",
        )).toBe(true);

        expect(isProjectsDescriptionStaticAudit(
            "/sobre",
            "?auditProjectsDescription=static",
        )).toBe(false);
    });

    it("mantém a animação padrão quando o parâmetro está ausente ou possui outro valor", () => {
        expect(isProjectsDescriptionStaticAudit("/projetos", "")).toBe(false);
        expect(isProjectsDescriptionStaticAudit(
            "/projetos",
            "?auditProjectsDescription=off",
        )).toBe(false);
    });

    it("não altera a animação de /projetos por parâmetros não relacionados", () => {
        expect(isProjectsDescriptionStaticAudit(
            "/projetos",
            "?auditPair=1",
        )).toBe(false);
    });
});
