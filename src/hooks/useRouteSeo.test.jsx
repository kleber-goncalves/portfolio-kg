import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import useRouteSeo from "./useRouteSeo";

function RouteSeoProbe({ pathname }) {
    useRouteSeo(pathname);
    return null;
}

let container;
let root;
let originalHeadHtml;

function renderRoute(pathname) {
    act(() => {
        root.render(createElement(RouteSeoProbe, { pathname }));
    });
}

describe("useRouteSeo", () => {
    beforeEach(() => {
        originalHeadHtml = document.head.innerHTML;
        document.head.innerHTML = `
            <title>Old title</title>
            <meta name="description" content="Old description" />
            <meta name="robots" content="index,follow" />
            <meta property="og:url" content="https://example.com/" />
            <link rel="canonical" href="https://example.com/" />
            <script id="route-seo-jsonld" type="application/ld+json">{}</script>
        `;

        container = document.createElement("div");
        document.body.appendChild(container);
        root = createRoot(container);
        globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    });

    afterEach(() => {
        act(() => root.unmount());
        container.remove();
        document.head.innerHTML = originalHeadHtml;
        delete globalThis.IS_REACT_ACT_ENVIRONMENT;
    });

    it("aplica metadados de não indexação e remove canonical em rotas desconhecidas", () => {
        renderRoute("/rota-inexistente/");

        expect(document.title).toBe("Página não encontrada | Kleber Dev");
        expect(document.querySelector('meta[name="robots"]')?.content).toBe("noindex,nofollow");
        expect(document.querySelector('meta[name="description"]')?.content).toContain("endereço solicitado");
        expect(document.querySelector('link[rel="canonical"]')).toBeNull();
        expect(document.querySelector('meta[property="og:url"]')).toBeNull();
        expect(document.getElementById("route-seo-jsonld")).toBeNull();
    });

    it("restaura canonical e indexação ao navegar de uma rota desconhecida para uma rota válida", () => {
        renderRoute("/rota-inexistente");
        renderRoute("/sobre");

        expect(document.title).toBe("Sobre Kleber Gonçalves | Kleber Dev");
        expect(document.querySelector('meta[name="robots"]')?.content).toBe("index,follow");
        expect(document.querySelector('link[rel="canonical"]')?.href).toBe(
            "https://kleber-goncalves-dev.vercel.app/sobre",
        );
        expect(document.querySelector('meta[property="og:url"]')?.content).toBe(
            "https://kleber-goncalves-dev.vercel.app/sobre",
        );
        expect(document.getElementById("route-seo-jsonld")).not.toBeNull();
    });
});
