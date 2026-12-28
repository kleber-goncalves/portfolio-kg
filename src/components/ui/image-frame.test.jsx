import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import ImageFrame from "./image-frame";

describe("ImageFrame", () => {
    it("renderiza um placeholder acessível quando não existe imagem", () => {
        const markup = renderToStaticMarkup(
            createElement(ImageFrame, {
                alt: "Tela inicial do projeto",
                caption: "Página inicial",
            }),
        );

        expect(markup).toContain('data-slot="image-frame"');
        expect(markup).toContain('data-slot="image-frame-placeholder"');
        expect(markup).toContain('aria-label="Captura pendente: Tela inicial do projeto"');
        expect(markup).toContain("Imagem ainda não adicionada");
        expect(markup).toContain("Página inicial");
        expect(markup).toContain("aspect-ratio:16 / 9");
    });

    it("renderiza a imagem quando src é informado", () => {
        const markup = renderToStaticMarkup(
            createElement(ImageFrame, {
                src: "/capture.webp",
                alt: "Captura da biblioteca",
                fit: "contain",
            }),
        );

        expect(markup).toContain('<img src="/capture.webp"');
        expect(markup).toContain('alt="Captura da biblioteca"');
        expect(markup).not.toContain("image-frame-placeholder");
    });
});
