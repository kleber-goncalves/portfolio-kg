import { useId, useState } from "react";
import { getPdfFilename, getPdfUrl } from "../utils/pdfDocument";

function DocumentoPdfAcoes({
    arquivo,
    titulo,
    mostrarMensagemQuandoIndisponivel = false,
}) {
    const [previsualizacaoAberta, setPrevisualizacaoAberta] = useState(false);
    const idPrevisualizacao = useId();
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
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-champagne/50 px-4 py-2 text-sm font-medium text-champagne transition-colors hover:border-champagne hover:bg-champagne/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                >
                    Abrir em nova aba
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

                <button
                    type="button"
                    aria-expanded={previsualizacaoAberta}
                    aria-controls={idPrevisualizacao}
                    onClick={() => setPrevisualizacaoAberta((aberta) => !aberta)}
                    className="inline-flex min-h-11 items-center rounded-full border border-graphite px-4 py-2 text-sm font-medium text-ivory transition-colors hover:border-champagne/70 hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                >
                    {previsualizacaoAberta ? "Ocultar prévia" : "Pré-visualizar"}
                </button>
            </div>

            {urlExterna && (
                <p className="text-xs leading-5 text-steel">
                    Em links externos, o download pode depender das permissões do servidor de origem.
                </p>
            )}

            <div
                id={idPrevisualizacao}
                hidden={!previsualizacaoAberta}
                className={previsualizacaoAberta ? "overflow-hidden rounded-xl border border-graphite bg-obsidian p-2 sm:p-3" : undefined}
            >
                {previsualizacaoAberta && (
                    <>
                        <p className="mb-2 px-1 text-xs font-medium text-steel">
                            Prévia: {titulo}
                        </p>
                        <iframe
                            src={url}
                            title={`Prévia do PDF: ${titulo}`}
                            loading="lazy"
                            className="h-[min(70vh,44rem)] min-h-[24rem] w-full rounded-lg bg-white"
                        />
                        <p className="mt-2 px-1 text-xs leading-5 text-steel">
                            Se a prévia não carregar, abra o PDF em uma nova aba.
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}

export default DocumentoPdfAcoes;
