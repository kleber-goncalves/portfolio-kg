import { describe, expect, it } from "vitest";

import { shouldSkipProjectsPreloaderForAudit } from "../preloaderAudit.js";

describe("preloaderAudit", () => {
    it("ignora o Preloader somente em /projetos com o parâmetro explícito", () => {
        expect(shouldSkipProjectsPreloaderForAudit(
            "/projetos",
            "?auditProjectsPreloader=off",
        )).toBe(true);
    });

    it("normaliza a barra final sem ampliar o escopo para outras rotas", () => {
        expect(shouldSkipProjectsPreloaderForAudit(
            "/projetos/",
            "?auditProjectsPreloader=off",
        )).toBe(true);

        expect(shouldSkipProjectsPreloaderForAudit(
            "/sobre",
            "?auditProjectsPreloader=off",
        )).toBe(false);
    });

    it("mantém o Preloader normal quando o parâmetro está ausente ou possui outro valor", () => {
        expect(shouldSkipProjectsPreloaderForAudit("/projetos", "")).toBe(false);
        expect(shouldSkipProjectsPreloaderForAudit(
            "/projetos",
            "?auditProjectsPreloader=on",
        )).toBe(false);
    });

    it("ignora parâmetros de auditoria que não desativam o Preloader", () => {
        expect(shouldSkipProjectsPreloaderForAudit(
            "/projetos",
            "?auditProjectsDescription=static&auditPair=1",
        )).toBe(false);
    });
});
