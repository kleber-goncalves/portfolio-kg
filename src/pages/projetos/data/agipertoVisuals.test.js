import { describe, expect, it } from "vitest";

import { agipertoVisuals } from "./agipertoVisuals";

describe("imagens do estudo de caso AgiPerto", () => {
    it("mantém uma capa disponível", () => {
        expect(agipertoVisuals.cover.src).toBeTruthy();
        expect(agipertoVisuals.cover.alt).toBeTruthy();
        expect(agipertoVisuals.cover.caption).toBeTruthy();
    });

    it("define as capturas internas necessárias para explicar as duas jornadas", () => {
        expect(Object.keys(agipertoVisuals.gallery)).toEqual([
            "catalogo",
            "filtros",
            "detalheServico",
            "perfilProfissional",
            "contato",
            "dashboard",
        ]);

        Object.values(agipertoVisuals.gallery).forEach((image) => {
            expect(image.alt).toBeTruthy();
            expect(image.caption).toBeTruthy();
        });
    });
});
