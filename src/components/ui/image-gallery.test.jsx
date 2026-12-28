import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import ImageGallery from "./image-gallery";

describe("ImageGallery", () => {
    it("renderiza uma grade nomeada e mantém seus filhos", () => {
        const markup = renderToStaticMarkup(
            createElement(
                ImageGallery,
                { label: "Capturas do projeto", columns: 2 },
                createElement("span", { key: "one" }, "Primeira captura"),
                createElement("span", { key: "two" }, "Segunda captura"),
            ),
        );

        expect(markup).toContain('data-slot="image-gallery"');
        expect(markup).toContain('role="group"');
        expect(markup).toContain('aria-label="Capturas do projeto"');
        expect(markup).toContain("sm:grid-cols-2");
        expect(markup).toContain("Primeira captura");
        expect(markup).toContain("Segunda captura");
    });

    it("usa duas colunas como fallback para valores não suportados", () => {
        const markup = renderToStaticMarkup(
            createElement(ImageGallery, { columns: 4 }, "Conteúdo"),
        );

        expect(markup).toContain("sm:grid-cols-2");
    });
});
