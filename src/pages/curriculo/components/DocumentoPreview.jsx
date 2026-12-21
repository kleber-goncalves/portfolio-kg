import { useEffect, useState } from "react";
import { getPdfPreviewUrl, getPdfUrl } from "../utils/pdfDocument";

function DocumentoPreview({ arquivo, titulo, className = "" }) {
    const pdfUrl = getPdfUrl(arquivo);
    const previewUrl = getPdfPreviewUrl(arquivo);
    const [imagemIndisponivel, setImagemIndisponivel] = useState(false);

    useEffect(() => {
        setImagemIndisponivel(false);
    }, [previewUrl]);

    if (!pdfUrl) return null;

    const mostrarImagem = Boolean(previewUrl) && !imagemIndisponivel;

    return (
        <figure
            className={`w-full overflow-hidden rounded-xl border border-graphite bg-obsidian ${className}`}
        >
            <div
                className="flex w-full items-center justify-center overflow-hidden bg-white"
                style={{ aspectRatio: "1.414 / 1" }}
            >
                {mostrarImagem ? (
                    <img
                        src={previewUrl}
                        alt={`Prévia do documento: ${titulo}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                        onError={() => setImagemIndisponivel(true)}
                    />
                ) : (
                    <div
                        role="img"
                        aria-label={`Prévia visual de ${titulo} ainda não disponível`}
                        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-carbon px-4 text-center"
                    >
                        <span aria-hidden="true" className="font-space text-3xl font-semibold text-champagne/80">
                            PDF
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ivory">
                            Prévia do documento
                        </span>
                        <span className="max-w-sm text-xs leading-5 text-steel">
                            A imagem WebP será exibida aqui quando for adicionada.
                        </span>
                    </div>
                )}
            </div>
            <figcaption className="px-3 py-2 text-[11px] text-steel">
                {mostrarImagem ? "Prévia em imagem · documento completo em PDF" : "Documento original disponível em PDF"}
            </figcaption>
        </figure>
    );
}

export default DocumentoPreview;
