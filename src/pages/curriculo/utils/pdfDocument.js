export function getPdfUrl(arquivo) {
    const valor = typeof arquivo === "string" ? arquivo : arquivo?.url;

    if (typeof valor !== "string") return "";

    const url = valor.trim();
    if (!url) return "";

    // A pasta public é removida da URL pública do Vite.
    if (url === "/public" || url.startsWith("/public/")) return "";

    // Arquivos locais devem usar caminhos absolutos a partir da raiz pública.
    if (url.startsWith("/") && !url.startsWith("//")) return url;

    // Para URLs externas, aceite somente HTTPS.
    try {
        const urlExterna = new URL(url);
        return urlExterna.protocol === "https:" ? url : "";
    } catch {
        return "";
    }
}

export function getPdfPreviewUrl(arquivo) {
    const valor = typeof arquivo?.previewUrl === "string"
        ? arquivo.previewUrl.trim()
        : "";

    if (!valor || valor === "/public" || valor.startsWith("/public/")) return "";
    if (valor.startsWith("/") && !valor.startsWith("//")) return valor;

    try {
        const urlExterna = new URL(valor);
        return urlExterna.protocol === "https:" ? valor : "";
    } catch {
        return "";
    }
}

export function getPdfFilename(arquivo, fallback = "documento.pdf") {
    const nome = typeof arquivo?.nomeArquivo === "string"
        ? arquivo.nomeArquivo.trim()
        : "";

    const nomeSeguro = nome.replace(/[\\/:*?"<>|]/g, "-").trim();
    return nomeSeguro || fallback;
}
