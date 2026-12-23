import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import { getPdfPreviewUrl, getPdfUrl } from "../utils/pdfDocument";

function DocumentoPreview({
    arquivo,
    titulo,
    className = "",
    previewClassName = "",
    mostrarQuandoIndisponivel = false,
    onExpand,
    aspectRatio = "1.414 / 1",
    legendaPersonalizada = "",
    loading = "lazy",
    fetchPriority = "auto",
    onReady,
}) {
    const pdfUrl = getPdfUrl(arquivo);
    const previewUrl = getPdfPreviewUrl(arquivo);
    const [urlComErro, setUrlComErro] = useState("");
    const previewImageRef = useRef(null);
    const readyNotifiedRef = useRef(false);
    const mostrarImagem = Boolean(previewUrl) && urlComErro !== previewUrl;
    const legenda = mostrarImagem
        ? (pdfUrl ? "Prévia em imagem · documento completo em PDF" : "Prévia do documento · PDF ainda não cadastrado")
        : (pdfUrl ? "Documento original disponível em PDF" : "Prévia do documento ainda não disponível");

    const notifyReady = useCallback(() => {
        if (readyNotifiedRef.current) return;

        readyNotifiedRef.current = true;
        onReady?.();
    }, [onReady]);

    useEffect(() => {
        if (!onReady) return;

        // Assim como na página Sobre, imagens em cache podem estar prontas
        // antes do efeito; complete também cobre esse cenário.
        if (!mostrarImagem || previewImageRef.current?.complete) {
            notifyReady();
        }
    }, [mostrarImagem, onReady, notifyReady, previewUrl]);

    if (!pdfUrl && !previewUrl && !mostrarQuandoIndisponivel) return null;

    return (
        <figure
            className={"w-full overflow-hidden rounded-xl border border-graphite bg-obsidian " + className}
        >
            <div
                className={"relative flex w-full items-center justify-center overflow-hidden bg-white " + previewClassName}
                style={{ aspectRatio }}
            >
                {mostrarImagem ? (
                    <img
                        ref={previewImageRef}
                        src={previewUrl}
                        alt={"Prévia do documento: " + titulo}
                        loading={loading}
                        fetchPriority={fetchPriority}
                        decoding="async"
                        className="h-full w-full object-contain"
                        onLoad={notifyReady}
                        onError={() => {
                            setUrlComErro(previewUrl);
                            notifyReady();
                        }}
                    />
                ) : (
                    <div
                        role="img"
                        aria-label={"Prévia visual de " + titulo + " ainda não disponível"}
                        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-carbon px-4 text-center"
                    >
                        <span aria-hidden="true" className="font-space text-3xl font-semibold text-champagne/80">
                            PDF
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ivory">
                            Prévia do documento
                        </span>
                        <span className="max-w-sm text-xs leading-5 text-steel">
                            Adicione a imagem em previewUrl para exibir a prévia deste documento.
                        </span>
                    </div>
                )}

                {mostrarImagem && onExpand && (
                    <button
                        type="button"
                        className="cursor-pointer absolute right-2 top-2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-black/75 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                        aria-label={"Ampliar prévia de " + titulo}
                        title={"Ampliar prévia de " + titulo}
                        aria-haspopup="dialog"
                        onClick={() => onExpand(previewUrl)}
                    >
                        <Maximize2 size={18} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                )}
            </div>
            <figcaption className="px-3 py-2 text-[11px] text-steel">
                {legendaPersonalizada || legenda}
            </figcaption>
        </figure>
    );
}

export default DocumentoPreview;
