import { ImagePlus } from "lucide-react";

import OptimizedImage from "../OptimizedImage";

const IMAGE_FIT_CLASSES = {
    contain: "object-contain",
    cover: "object-cover",
};

/**
 * Moldura de imagem reutilizável para páginas de projetos.
 *
 * Quando src está vazio, mantém um espaço reservado com a mesma proporção.
 * Quando src é informado, delega dimensões, srcSet e otimização ao
 * OptimizedImage já utilizado pelo portfólio.
 */
export default function ImageFrame({
    src = null,
    alt = "",
    caption,
    aspectRatio = "16 / 9",
    fit = "contain",
    sizes = "100vw",
    loading = "lazy",
    fetchPriority = "auto",
    width,
    height,
    placeholderLabel = "Imagem ainda não adicionada",
    className = "",
    imageClassName = "",
    onLoad,
    onError,
}) {
    const hasImage = typeof src === "string" && src.trim().length > 0;
    const imageFitClass = IMAGE_FIT_CLASSES[fit] ?? IMAGE_FIT_CLASSES.contain;

    return (
        <figure
            data-slot="image-frame"
            className={["group min-w-0", className].filter(Boolean).join(" ")}
        >
            <div
                data-slot="image-frame-surface"
                className="overflow-hidden rounded-xl border border-graphite bg-carbon shadow-sm"
            >
                {hasImage ? (
                    <OptimizedImage
                        src={src}
                        alt={alt}
                        width={width}
                        height={height}
                        aspectRatio={aspectRatio}
                        sizes={sizes}
                        loading={loading}
                        fetchPriority={fetchPriority}
                        wrapperClassName="bg-carbon"
                        className={[
                            "bg-carbon",
                            imageFitClass,
                            "transition-transform duration-500 motion-reduce:transition-none",
                            imageClassName,
                        ].filter(Boolean).join(" ")}
                        onLoad={onLoad}
                        onError={onError}
                    />
                ) : (
                    <div
                        data-slot="image-frame-placeholder"
                        role="img"
                        aria-label={
                            alt
                                ? "Captura pendente: " + alt
                                : placeholderLabel
                        }
                        style={{ aspectRatio }}
                        className="flex w-full flex-col items-center justify-center gap-3 bg-carbon px-5 py-8 text-center"
                    >
                        <span
                            aria-hidden="true"
                            className="flex size-11 items-center justify-center rounded-lg border border-dashed border-graphite bg-obsidian text-steel"
                        >
                            <ImagePlus className="size-5" strokeWidth={1.6} />
                        </span>
                        <span className="text-xs font-medium tracking-wide text-ivory">
                            {placeholderLabel}
                        </span>
                    </div>
                )}
            </div>

            {caption && (
                <figcaption className="mt-3 text-xs leading-5 text-steel">
                    {caption}
                </figcaption>
            )}
        </figure>
    );
}
