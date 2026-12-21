import { describe, expect, it } from "vitest";
import { getPdfFilename, getPdfUrl } from "../utils/pdfDocument.js";

describe("configuração de documentos PDF", () => {
    it("não cria link quando o endereço está vazio", () => {
        expect(getPdfUrl({ url: "" })).toBe("");
        expect(getPdfUrl({ url: "   " })).toBe("");
        expect(getPdfUrl(null)).toBe("");
    });

    it("aceita caminhos locais a partir da raiz pública", () => {
        expect(getPdfUrl({ url: "/documentos/certificados/frontend/arquivo.pdf" }))
            .toBe("/documentos/certificados/frontend/arquivo.pdf");
    });

    it("aceita URLs HTTPS externas", () => {
        expect(getPdfUrl({ url: "https://cdn.example.com/certificado.pdf" }))
            .toBe("https://cdn.example.com/certificado.pdf");
    });

    it("rejeita esquemas inseguros e URLs protocol-relative", () => {
        expect(getPdfUrl({ url: "javascript:alert(1)" })).toBe("");
        expect(getPdfUrl({ url: "http://example.com/certificado.pdf" })).toBe("");
        expect(getPdfUrl({ url: "//example.com/certificado.pdf" })).toBe("");
    });

    it("usa um nome de arquivo seguro para o atributo download", () => {
        expect(getPdfFilename({ nomeArquivo: "Meu-Curriculo.pdf" })).toBe("Meu-Curriculo.pdf");
        expect(getPdfFilename({ nomeArquivo: "../arquivo.pdf" })).toBe("..-arquivo.pdf");
        expect(getPdfFilename({ nomeArquivo: "" })).toBe("documento.pdf");
    });
});
