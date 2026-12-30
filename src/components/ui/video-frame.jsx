import { Video } from "lucide-react";

import OptimizedImage from "../OptimizedImage";

/**
 * Moldura de vídeo para demonstrações de projetos.
 *
 * Sem arquivo de vídeo, mantém uma prévia visual explícita como pendente.
 * Quando o MP4 é adicionado, usa o player nativo sem autoplay ou preload.
 */
export default function VideoFrame({
    src = null,
    poster = null,
    alt = "",
    caption,
    aspectRatio = "16 / 9",
    sizes = "100vw",
    posterLoading = "lazy",
    posterFetchPriority = "auto",
    placeholderLabel = "Demonstração em vídeo será adicionada",
    className = "",
}) {
    const hasVideo = typeof src === "string" && src.trim().length > 0;

    return (
        <figure
            data-slot="video-frame"
            className={["group min-w-0", className].filter(Boolean).join(" ")}
        >
            <div className="overflow-hidden rounded-xl border border-graphite bg-carbon shadow-sm">
                {hasVideo ? (
                    <video
                        controls
                        preload="none"
                        loading="lazy"
                        playsInline
                        poster={poster || undefined}
                        aria-label={alt || "Demonstração em vídeo do projeto"}
                        width="1280"
                        height="720"
                        className="aspect-video w-full bg-obsidian object-contain"
                    >
                        <source src={src} type="video/mp4" />
                        Seu navegador não conseguiu reproduzir este vídeo.
                    </video>
                ) : (
                    <div
                        data-slot="video-frame-placeholder"
                        role="group"
                        aria-label={placeholderLabel}
                        style={{ aspectRatio }}
                        className="relative flex w-full items-center justify-center overflow-hidden bg-obsidian"
                    >
                        {poster ? (
                            <OptimizedImage
                                src={poster}
                                alt={alt}
                                width={1280}
                                height={720}
                                aspectRatio={aspectRatio}
                                sizes={sizes}
                                loading={posterLoading}
                                fetchPriority={posterFetchPriority}
                                wrapperClassName="absolute inset-0 h-full w-full"
                                className="h-full w-full object-cover opacity-45"
                            />
                        ) : (
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-carbon via-obsidian to-obsidian"
                            />
                        )}

                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-obsidian/35 px-5 text-center">
                            <span
                                aria-hidden="true"
                                className="flex size-12 items-center justify-center rounded-full border border-bronze/60 bg-obsidian/80 text-champagne"
                            >
                                <Video className="size-5" strokeWidth={1.6} />
                            </span>
                            <span className="max-w-xs text-[10px] font-medium uppercase leading-5 tracking-[0.16em] text-ivory">
                                {placeholderLabel}
                            </span>
                        </div>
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
