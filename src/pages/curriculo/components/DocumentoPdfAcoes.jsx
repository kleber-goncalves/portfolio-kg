import { getPdfFilename, getPdfUrl } from "../utils/pdfDocument";

function DocumentoPdfAcoes({
    arquivo,
    titulo,
    mostrarMensagemQuandoIndisponivel = false,
}) {
    const url = getPdfUrl(arquivo);

    if (!url) {
        if (!mostrarMensagemQuandoIndisponivel) return null;

        return (
            <p role="status" className="text-sm leading-6 text-steel">
                A versão em PDF será disponibilizada nesta seção.
            </p>
        );
    }

    const nomeArquivo = getPdfFilename(arquivo, "documento.pdf");
    const urlExterna = url.startsWith("https://");

    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${titulo} em uma nova aba`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-champagne/50 px-4 py-2 text-sm font-medium text-champagne transition-colors hover:border-champagne hover:bg-champagne/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                >
                    Abrir PDF
                    <span aria-hidden="true">↗</span>
                </a>

                <a
                    href={url}
                    download={nomeArquivo}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-champagne px-4 py-2 text-sm font-semibold text-obsidian transition-colors hover:bg-champagne/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                >
                    Baixar PDF
                    <span aria-hidden="true">↓</span>
                </a>
            </div>

            {urlExterna && (
                <p className="text-xs leading-5 text-steel">
                    Em links externos, o download pode depender das permissões do servidor de origem.
                </p>
            )}
        </div>
    );
}

export default DocumentoPdfAcoes;
