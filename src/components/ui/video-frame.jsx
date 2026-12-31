import { useEffect, useRef } from "react";
import { Video } from "lucide-react";

import OptimizedImage from "../OptimizedImage";

/**
 * Moldura de vídeo para demonstrações de projetos.
 *
 * Por padrão, começa silenciosamente quando pelo menos 50% fica visível
 * e pausa ao sair dessa área. Com isActive, segue o controle de sequência do pai.
 * Não exibe controles nativos; sem arquivo, mantém uma prévia explícita como pendente.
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
    deviceFrame = null,
    deviceFrameVariant = "tablet",
    isActive,
    onEnded,
    playbackRequest = 0,
}) {
    const videoRef = useRef(null);
    const previousPlaybackRequestRef = useRef(playbackRequest);
    const hasVideo = typeof src === "string" && src.trim().length > 0;
    const hasDeviceFrame = typeof deviceFrame === "string" && deviceFrame.trim().length > 0;

    useEffect(() => {
        const video = videoRef.current;
        const playbackRequestChanged =
            previousPlaybackRequestRef.current !== playbackRequest;

        previousPlaybackRequestRef.current = playbackRequest;

        if (!hasVideo || !video) {
            return undefined;
        }

        const motionPreference = window.matchMedia?.(
            "(prefers-reduced-motion: reduce)",
        );

        // A reprodução controlada permite que o pai escolha o vídeo ativo.
        // Os demais usos preservam o autoplay condicionado à visibilidade.
        if (typeof isActive === "boolean") {
            video.muted = true;

            if (!isActive) {
                video.pause();
                return undefined;
            }

            const playWhenAllowed = () => {
                if (document.hidden || motionPreference?.matches) {
                    video.pause();
                    return;
                }

                // Só uma nova escolha manual reinicia o vídeo.
                // Se ele já terminou, voltar à seção não inicia outro ciclo sozinho.
                if (video.ended && !playbackRequestChanged) {
                    return;
                }

                if (playbackRequestChanged) {
                    video.currentTime = 0;
                }

                if (!video.paused) {
                    return;
                }

                video.muted = true;
                const playAttempt = video.play();

                // Mantém o poster se o navegador bloquear o autoplay.
                if (playAttempt && typeof playAttempt.catch === "function") {
                    playAttempt.catch(() => video.pause());
                }
            };

            const handleVisibilityChange = () => {
                if (document.hidden) {
                    video.pause();
                } else {
                    playWhenAllowed();
                }
            };

            const handleMotionPreferenceChange = (event) => {
                if (event.matches) {
                    video.pause();
                } else {
                    playWhenAllowed();
                }
            };

            playWhenAllowed();
            document.addEventListener(
                "visibilitychange",
                handleVisibilityChange,
            );

            if (motionPreference?.addEventListener) {
                motionPreference.addEventListener(
                    "change",
                    handleMotionPreferenceChange,
                );
            } else {
                motionPreference?.addListener?.(handleMotionPreferenceChange);
            }

            return () => {
                document.removeEventListener(
                    "visibilitychange",
                    handleVisibilityChange,
                );

                if (motionPreference?.removeEventListener) {
                    motionPreference.removeEventListener(
                        "change",
                        handleMotionPreferenceChange,
                    );
                } else {
                    motionPreference?.removeListener?.(
                        handleMotionPreferenceChange,
                    );
                }

                video.pause();
            };
        }

        if (typeof IntersectionObserver === "undefined") {
            return undefined;
        }

        let isVisible = false;

        // O autoplay padrão só acontece sem áudio e após o vídeo entrar na tela.
        video.muted = true;

        const playWhenAllowed = () => {
            if (
                !isVisible ||
                document.hidden ||
                motionPreference?.matches ||
                !video.paused
            ) {
                return;
            }

            video.muted = true;

            const playAttempt = video.play();

            // Alguns navegadores ou modos de economia podem bloquear o autoplay.
            // Nesse caso, o poster permanece visível e nenhum erro fica sem tratamento.
            if (playAttempt && typeof playAttempt.catch === "function") {
                playAttempt.catch(() => video.pause());
            }
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisible =
                    entry.isIntersecting && entry.intersectionRatio >= 0.5;

                if (isVisible) {
                    playWhenAllowed();
                } else {
                    video.pause();
                }
            },
            { threshold: [0, 0.5] },
        );

        const handleVisibilityChange = () => {
            if (document.hidden) {
                video.pause();
            } else {
                playWhenAllowed();
            }
        };

        const handleMotionPreferenceChange = (event) => {
            if (event.matches) {
                video.pause();
            } else {
                playWhenAllowed();
            }
        };

        observer.observe(video);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        if (motionPreference?.addEventListener) {
            motionPreference.addEventListener(
                "change",
                handleMotionPreferenceChange,
            );
        } else {
            motionPreference?.addListener?.(handleMotionPreferenceChange);
        }

        return () => {
            observer.disconnect();
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange,
            );

            if (motionPreference?.removeEventListener) {
                motionPreference.removeEventListener(
                    "change",
                    handleMotionPreferenceChange,
                );
            } else {
                motionPreference?.removeListener?.(
                    handleMotionPreferenceChange,
                );
            }

            video.pause();
        };
    }, [hasVideo, src, isActive, playbackRequest]);

    return (
        <figure
            data-slot="video-frame"
            className={["group min-w-0", className].filter(Boolean).join(" ")}
        >
            <div className={hasDeviceFrame
                ? deviceFrameVariant === "notebook"
                    ? "relative aspect-video w-full overflow-hidden rounded-xl border border-graphite bg-carbon shadow-sm b-md:aspect-[2597/1304] b-md:rounded-none b-md:border-0 b-md:bg-transparent b-md:shadow-none"
                    : "relative aspect-[1056/776] w-full overflow-hidden rounded-xl border border-graphite bg-carbon shadow-sm b-md:rounded-none b-md:border-0 b-md:bg-transparent b-md:shadow-none"
                : "overflow-hidden rounded-xl border border-graphite bg-carbon shadow-sm"}>
                {hasVideo ? (
                    <video
                        ref={videoRef}
                        muted
                        playsInline
                        preload="none"
                        poster={poster || undefined}
                        aria-label={alt || "Demonstração em vídeo do projeto"}
                        width="1280"
                        height="720"
                        onEnded={onEnded}
                        className={hasDeviceFrame
                            ? deviceFrameVariant === "notebook"
                                ? "aspect-video w-full bg-obsidian object-contain b-md:absolute b-md:left-[12.94%] b-md:top-[1.23%] b-md:aspect-auto b-md:h-[92.33%] b-md:w-[73.93%] b-md:object-cover b-md:object-center"
                                : "aspect-video w-full bg-obsidian object-contain b-md:absolute b-md:left-[4.55%] b-md:top-[6.19%] b-md:aspect-auto b-md:h-[87.63%] b-md:w-[90.91%] b-md:object-cover b-md:object-center"
                            : "aspect-video w-full bg-obsidian object-contain"}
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
                {hasDeviceFrame ? (
                    <img
                        src={deviceFrame}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full object-contain b-md:block"
                    />
                ) : null}
            </div>

            {caption && (
                <figcaption className="mt-3 text-xs leading-5 text-steel">
                    {caption}
                </figcaption>
            )}
        </figure>
    );
}
