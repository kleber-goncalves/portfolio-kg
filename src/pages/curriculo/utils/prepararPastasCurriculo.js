import { getPdfPreviewUrl } from "./pdfDocument";

function formatarData(data) {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR").format(new Date(ano, mes - 1, dia));
}

export function prepararPastasCurriculo(secoes) {
    return secoes.map((secao) => ({
        id: secao.id,
        label: secao.titulo,
        eyebrow: secao.identificacao,
        meta: secao.resumo,
        status: secao.status,
        files: secao.documentos.map((documento) => ({
            id: documento.id,
            name: documento.titulo,
            meta: [
                Number.isFinite(documento.cargaHoraria) ? documento.cargaHoraria + "h" : "",
                formatarData(documento.dataConclusao),
            ].filter(Boolean).join(" · "),
            previewUrl: getPdfPreviewUrl(documento.arquivo),
            documento: {
                ...documento,
                tipoDocumento: documento.tipoDocumento ?? secao.tipoDocumento ?? "documento",
            },
        })),
    }));
}
