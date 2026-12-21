import { describe, expect, it } from "vitest";
import {
    cursosComplementares,
    curriculoPdf,
    formacaoBackEnd,
    formacaoFrontEnd,
    projetosPraticos,
} from "../data/curriculoData.js";

describe("dados da página Currículo", () => {
    it("identifica a formação Front-end como concluída e mantém sua carga horária geral", () => {
        expect(formacaoFrontEnd.status).toBe("concluida");
        expect(formacaoFrontEnd.cargaHoraria).toBe(108);
        expect(formacaoFrontEnd.modulos).toHaveLength(6);
        expect(formacaoFrontEnd.arquivo.nomeArquivo).toBe("Certificado-Desenvolvedor-Front-End-108h.pdf");
    });

    it("mantém as duas atividades de Introdução ao Desenvolvimento Web separadas", () => {
        const atividades = formacaoFrontEnd.modulos.filter((modulo) =>
            modulo.titulo.startsWith("Introdução ao Desenvolvimento Web"),
        );

        expect(atividades).toHaveLength(2);
        expect(atividades.map((item) => item.cargaHoraria)).toEqual([10, 13]);
    });

    it("preserva a sequência didática de módulos informada", () => {
        expect(formacaoFrontEnd.modulos.map((modulo) => modulo.id)).toEqual([
            "introducao-web-2024",
            "introducao-web-2025",
            "html-css",
            "javascript",
            "react",
            "react-typescript",
        ]);
    });

    it("mantém a formação Back-end em andamento", () => {
        expect(formacaoBackEnd.status).toBe("em-andamento");
        expect(formacaoBackEnd.modulos.map((modulo) => modulo.id)).toEqual([
            "fundamentos-node",
            "api-express",
        ]);
        expect(formacaoBackEnd.cargaHoraria).toBeUndefined();
    });

    it("separa cursos complementares dos módulos das formações", () => {
        expect(cursosComplementares.map((curso) => curso.id)).toEqual([
            "arquitetura-software",
            "acelerador-carreiras",
        ]);
    });

    it("classifica Salve Vet como projeto prático, não como curso", () => {
        expect(projetosPraticos).toHaveLength(1);
        expect(projetosPraticos[0].id).toBe("salve-vet");
        expect(projetosPraticos[0].cargaHoraria).toBe(62);
        expect(projetosPraticos[0].arquivo.nomeArquivo).toBe("Comprovante-Projeto-Salve-Vet.pdf");
    });

    it("mantém os documentos configuráveis e reconhece o PDF adicionado para teste", () => {
        const certificadoTeste = formacaoFrontEnd.modulos.find(
            (modulo) => modulo.id === "introducao-web-2025",
        );

        const documentosAindaSemPdf = [
            curriculoPdf,
            formacaoFrontEnd.arquivo,
            ...formacaoFrontEnd.modulos.filter((modulo) => modulo.id !== "introducao-web-2025").map((modulo) => modulo.arquivo),
            ...formacaoBackEnd.modulos.map((modulo) => modulo.arquivo),
            ...cursosComplementares,
            ...projetosPraticos,
        ].map((item) => item.arquivo ?? item);

        expect(curriculoPdf.url).toBe("");
        expect(certificadoTeste.arquivo.url).toBe(
            "/documentos/certificados/frontend/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.pdf",
        );
        expect(certificadoTeste.arquivo.previewUrl).toBe(
            "/documentos/certificados/frontend/preview/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.png",
        );
        expect(documentosAindaSemPdf.every((documento) => documento?.url === "")).toBe(true);
        expect(documentosAindaSemPdf.every((documento) => documento?.nomeArquivo?.endsWith(".pdf"))).toBe(true);
    });
});
