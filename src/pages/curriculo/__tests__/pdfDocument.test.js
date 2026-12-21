import { describe, expect, it } from "vitest";
import { getPdfFilename, getPdfPreviewUrl, getPdfUrl } from "../utils/pdfDocument.js";

describe("configuração de documentos PDF", () => {
    it("não cria link quando o endereço está vazio", () => {
        expect(getPdfUrl({ url: "" })).toBe("");
        expect(getPdfUrl({ url: "   " })).toBe("");
        expect(getPdfUrl(null)).toBe("");
    });

    it("aceita caminhos locais a partir da raiz pública e rejeita o prefixo /public", () => {
        expect(getPdfUrl({ url: "/documentos/certificados/frontend/arquivo.pdf" }))
            .toBe("/documentos/certificados/frontend/arquivo.pdf");
        expect(getPdfUrl({ url: "/public/documentos/certificados/frontend/arquivo.pdf" }))
            .toBe("");
        expect(getPdfUrl({ url: "/public" })).toBe("");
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

    it("aceita somente caminhos públicos locais ou URLs HTTPS para a prévia WebP", () => {
        expect(getPdfPreviewUrl({
            previewUrl: "/documentos/certificados/frontend/arquivo.webp",
        })).toBe("/documentos/certificados/frontend/arquivo.webp");
        expect(getPdfPreviewUrl({
            previewUrl: "https://cdn.example.com/arquivo.webp",
        })).toBe("https://cdn.example.com/arquivo.webp");
        expect(getPdfPreviewUrl({
            previewUrl: "/public/documentos/arquivo.webp",
        })).toBe("");
        expect(getPdfPreviewUrl({
            previewUrl: "http://cdn.example.com/arquivo.webp",
        })).toBe("");
        expect(getPdfPreviewUrl({ previewUrl: "" })).toBe("");
    });

    it("usa um nome de arquivo seguro para o atributo download", () => {
        expect(getPdfFilename({ nomeArquivo: "Meu-Curriculo.pdf" })).toBe("Meu-Curriculo.pdf");
        expect(getPdfFilename({ nomeArquivo: "../arquivo.pdf" })).toBe("..-arquivo.pdf");
        expect(getPdfFilename({ nomeArquivo: "" })).toBe("documento.pdf");
    });
});
