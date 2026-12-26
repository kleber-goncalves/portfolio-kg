import { describe, expect, it } from "vitest";
import { secoesCurriculo } from "../data/curriculoSecoes.js";

describe("organização das pastas da página Currículo", () => {
    it("mantém as quatro áreas e a quantidade integral de documentos", () => {
        expect(secoesCurriculo.map((secao) => [secao.id, secao.documentos.length])).toEqual([
            ["frontend", 7],
            ["backend", 2],
            ["projetos", 1],
            ["complementares", 5],
        ]);
    });

    it("classifica cada categoria para apresentar as ações corretas do PDF", () => {
        expect(secoesCurriculo.map(({ id, tipoDocumento }) => [id, tipoDocumento])).toEqual([
            ["frontend", "certificado"],
            ["backend", "certificado"],
            ["projetos", "comprovante"],
            ["complementares", "certificado"],
        ]);
    });

    it("inclui o certificado geral junto aos seis documentos de Front-end", () => {
        const frontEnd = secoesCurriculo.find((secao) => secao.id === "frontend");

        expect(frontEnd.documentos.map((documento) => documento.id)).toContain("certificado-geral-frontend");
        expect(frontEnd.documentos.map((documento) => documento.id)).toContain("react-typescript");
        expect(frontEnd.documentos).toHaveLength(7);
    });

    it("mantém o projeto Salve Vet separado dos cursos", () => {
        const projetos = secoesCurriculo.find((secao) => secao.id === "projetos");
        const complementares = secoesCurriculo.find((secao) => secao.id === "complementares");

        expect(projetos.documentos.map((documento) => documento.id)).toEqual(["salve-vet"]);
        expect(complementares.documentos.map((documento) => documento.id)).toEqual([
            "introducao-nodejs",
            "arquitetura-software",
            "jornada-orientacao-carreira",
            "preparatorio-para-mercado",
            "acelerador-carreiras",
        ]);
    });

    it("não repete identificadores de documentos entre as pastas", () => {
        const identificadores = secoesCurriculo.flatMap((secao) =>
            secao.documentos.map((documento) => documento.id),
        );

        expect(new Set(identificadores).size).toBe(identificadores.length);
        expect(identificadores).toHaveLength(15);
    });
});
