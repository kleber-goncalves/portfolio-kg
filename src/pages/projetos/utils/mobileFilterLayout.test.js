import { describe, expect, it } from "vitest";
import { getMobileFilterLayout } from "./mobileFilterLayout";

const filters = [
    { value: "Todos" },
    { value: "Projetos de estudo" },
    { value: "Front-end" },
    { value: "Back-end" },
    { value: "Mobile" },
];

const itemWidths = {
    "Todos": 66,
    "Projetos de estudo": 78,
    "Front-end": 84,
    "Back-end": 76,
    "Mobile": 64,
};

describe("layout responsivo dos filtros mobile", () => {
    it("exibe todos os filtros quando existe espaço suficiente", () => {
        const result = getMobileFilterLayout({
            filters, availableWidth: 420, itemWidths,
            activeValue: "Todos", overflowButtonWidth: 40, gap: 8,
        });

        expect(result.visibleFilters).toEqual(filters);
        expect(result.overflowFilters).toEqual([]);
    });

    it("reserva espaço para o botão de opções adicionais", () => {
        const result = getMobileFilterLayout({
            filters, availableWidth: 250, itemWidths,
            activeValue: "Todos", overflowButtonWidth: 40, gap: 8,
        });

        expect(result.visibleFilters.map((item) => item.value)).toEqual([
            "Todos", "Projetos de estudo",
        ]);
        expect(result.overflowFilters.map((item) => item.value)).toEqual([
            "Front-end", "Back-end", "Mobile",
        ]);
    });

    it("mantém o filtro ativo visível mesmo quando ele está no fim da lista", () => {
        const result = getMobileFilterLayout({
            filters, availableWidth: 210, itemWidths,
            activeValue: "Back-end", overflowButtonWidth: 40, gap: 8,
        });

        expect(result.visibleFilters.map((item) => item.value)).toEqual([
            "Todos", "Back-end",
        ]);
        expect(result.overflowFilters.map((item) => item.value)).toEqual([
            "Projetos de estudo", "Front-end", "Mobile",
        ]);
    });

    it("prioriza o filtro ativo quando não há espaço para exibir também Todos", () => {
        const narrowFilters = [
            { value: "Todos" },
            { value: "Projetos de estudo" },
            { value: "Front-end" },
        ];

        const result = getMobileFilterLayout({
            filters: narrowFilters,
            availableWidth: 150,
            itemWidths: {
                "Todos": 68,
                "Projetos de estudo": 84,
                "Front-end": 82,
            },
            activeValue: "Front-end",
            overflowButtonWidth: 40,
            gap: 8,
        });

        expect(result.visibleFilters.map((item) => item.value)).toEqual(["Front-end"]);
        expect(result.overflowFilters.map((item) => item.value)).toEqual([
            "Todos", "Projetos de estudo",
        ]);
    });

    it("preserva a ordem original dos filtros na barra", () => {
        const result = getMobileFilterLayout({
            filters, availableWidth: 300, itemWidths,
            activeValue: "Mobile", overflowButtonWidth: 40, gap: 8,
        });

        const visibleValues = result.visibleFilters.map((item) => item.value);
        expect(visibleValues.indexOf("Todos")).toBeLessThan(visibleValues.indexOf("Mobile"));
    });
});
