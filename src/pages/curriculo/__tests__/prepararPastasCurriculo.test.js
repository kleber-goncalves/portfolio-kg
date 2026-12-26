import { describe, expect, it } from "vitest";
import { secoesCurriculo } from "../data/curriculoSecoes";
import { prepararPastasCurriculo } from "../utils/prepararPastasCurriculo";

describe("preparar documentos visuais das pastas", () => {
    const pastas = prepararPastasCurriculo(secoesCurriculo);

    it("mantém todos os arquivos disponíveis para a animação da pasta", () => {
        expect(pastas.map((pasta) => [pasta.id, pasta.files.length])).toEqual([
            ["frontend", 7],
            ["backend", 2],
            ["projetos", 1],
            ["complementares", 5],
        ]);
        expect(pastas.reduce((total, pasta) => total + pasta.files.length, 0)).toBe(15);
    });

    it("associa cada folha ao documento original e à prévia configurada", () => {
        const frontend = pastas.find((pasta) => pasta.id === "frontend");
        const folhaTeste = frontend.files.find((arquivo) => arquivo.id === "introducao-web-2025");
        const folhaComPrevia = frontend.files.find((arquivo) => arquivo.id === "html-css");

        expect(folhaTeste.documento.id).toBe("introducao-web-2025");
        expect(folhaTeste.documento.tipoDocumento).toBe("certificado");
        expect(folhaTeste.previewUrl).toBe(
            "/documentos/certificados/frontend/preview/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.png",
        );
        expect(folhaComPrevia.previewUrl).toBe(
            "/documentos/certificados/frontend/preview/Certificado-HTML&CSS-CERT-MMKZ4B8N-13488.png",
        );
    });

    it("mantém a folha sem prévia quando o documento ainda não possui uma imagem configurada", () => {
        const secaoSemPrevia = [
            {
                id: "teste",
                titulo: "Documentos de teste",
                documentos: [
                    {
                        id: "sem-previa",
                        titulo: "Documento sem prévia",
                        arquivo: { url: "/documentos/teste.pdf" },
                    },
                ],
            },
        ];

        const pastasSemPrevia = prepararPastasCurriculo(secaoSemPrevia);

        expect(pastasSemPrevia[0].files[0].previewUrl).toBe("");
    });

    it("não altera nem remove informações originais dos documentos", () => {
        const projeto = pastas.find((pasta) => pasta.id === "projetos").files[0].documento;

        expect(projeto.id).toBe("salve-vet");
        expect(projeto.tipoDocumento).toBe("comprovante");
        expect(projeto.organizacao).toBe("Parceria com a empresa Salve Vet");
        expect(projeto.observacao).toContain("não representa");
    });
});
