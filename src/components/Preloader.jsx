import { useEffect, useState } from "react";
import imageMetadata from "../generated/imageMetadata.json";
import { markHomePerformance } from "../utils/homePerformanceAudit";
import { shouldSkipProjectsPreloaderForAudit } from "../utils/preloaderAudit";
import { markProjectsRuntimeAudit } from "../utils/projectsRuntimeAudit";
import { markSobreRuntimeAudit } from "../utils/sobreRuntimeAudit";

const TOTAL_STEPS = 4;
const MIN_DISPLAY_TIME = 3000;
const MOBILE_MIN_DISPLAY_TIME = 650;
const EXIT_DURATION = 760;
const MOBILE_EXIT_DURATION = 240;

function loadImage(src, srcSet, sizes) {
    return new Promise((resolve) => {
        const image = new Image();

        image.onload = () => resolve(true);
        image.onerror = () => resolve(false);

        if (srcSet) {
            image.srcset = srcSet;
            image.sizes = sizes || "100vw";
        }

        image.fetchPriority = "high";
        image.src = src;

        if (image.complete) {
            resolve(image.naturalWidth > 0);
        }
    });
}

function prefersReducedMotion() {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

function markRouteRuntimeAudit(name, detail) {
    markProjectsRuntimeAudit(name, detail);
    markSobreRuntimeAudit(name, detail);
}

function Preloader({ onComplete }) {
    const skipProjectsPreloaderForAudit = shouldSkipProjectsPreloaderForAudit(
        window.location.pathname,
        window.location.search,
    );
    const isMobileExperience = window.matchMedia?.("(max-width: 767px), (hover: none), (pointer: coarse)")?.matches ?? false;
    const [progress, setProgress] = useState(0);
    const [logoReady, setLogoReady] = useState(false);
    const [currentLabel, setCurrentLabel] = useState("Iniciando carregamento");
    const [phase, setPhase] = useState("visible");
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        // Diagnóstico restrito à rota Projetos: não bloqueia o body nem inicia
        // o carregamento/animação do Preloader nessa variante.
        if (skipProjectsPreloaderForAudit) {
            onComplete?.();
            return undefined;
        }

        let cancelled = false;
        const startedAt = performance.now();
        let visualStartedAt = startedAt;

        markRouteRuntimeAudit("global-preloader:started", {
            mobile: isMobileExperience,
            minimumDisplayTimeMs: isMobileExperience ? MOBILE_MIN_DISPLAY_TIME : MIN_DISPLAY_TIME,
        });

        const completeStep = () => {
            if (cancelled) return;
            setProgress((value) => Math.min(value + 1, TOTAL_STEPS));
        };

        const wait = (duration) =>
            new Promise((resolve) => window.setTimeout(resolve, duration));

        const prepareSite = async () => {
            markHomePerformance("preloader:prepare-start");
            const logoLoadStartedAt = performance.now();
            setCurrentLabel("Carregando sua identidade visual");
            const logoLoaded = await loadImage("/logo-completa-bra.svg");
            markRouteRuntimeAudit("global-preloader:logo-ready", {
                loaded: logoLoaded,
                durationMs: Math.round((performance.now() - logoLoadStartedAt) * 100) / 100,
            });

            if (cancelled) return;

            // A sequência começa após o asset estar pronto, não durante a rede.
            visualStartedAt = performance.now();
            setLogoReady(true);
            completeStep();

            setCurrentLabel("Carregando seu retrato");
            if (!isMobileExperience) {
                const portraitMetadata = imageMetadata["kleber-goncalves.png"];
                await loadImage(
                    portraitMetadata?.src ?? "https://github.com/kleber-goncalves.png",
                    portraitMetadata?.srcSet,
                    portraitMetadata?.sizes,
                );
            }
            completeStep();

            if (cancelled) return;

            setCurrentLabel("Preparando a tipografia");
            if (!isMobileExperience) {
                try {
                    await document.fonts.ready;
                } catch {
                    // A tipografia não deve impedir a saída do preloader.
                }
            }
            completeStep();

            if (cancelled) return;

            setCurrentLabel("Finalizando a interface");
            await new Promise((resolve) => {
                requestAnimationFrame(() => {
                    requestAnimationFrame(resolve);
                });
            });
            completeStep();

            if (cancelled) return;

            setCurrentLabel("Tudo pronto para começar");

            // Mantém a sequência visual completa antes de iniciar a saída.
            // Em movimento reduzido, não força a espera nem a animação de saída.
            const reducedMotion = prefersReducedMotion();
            const minimumTime = reducedMotion
                ? 0
                : isMobileExperience
                    ? MOBILE_MIN_DISPLAY_TIME
                    : MIN_DISPLAY_TIME;
            const elapsed = performance.now() - (reducedMotion ? startedAt : visualStartedAt);
            const remainingTime = Math.max(0, minimumTime - elapsed);

            if (remainingTime > 0) {
                await wait(remainingTime);
            }

            if (cancelled) return;

            if (!reducedMotion) {
                markHomePerformance("preloader:exit-start", {
                    durationMs: isMobileExperience ? MOBILE_EXIT_DURATION : EXIT_DURATION,
                    mobile: isMobileExperience,
                });
                markRouteRuntimeAudit("global-preloader:exit-start", {
                    durationMs: isMobileExperience ? MOBILE_EXIT_DURATION : EXIT_DURATION,
                    totalElapsedMs: Math.round((performance.now() - startedAt) * 100) / 100,
                });
                setPhase("leaving");
                await wait(isMobileExperience ? MOBILE_EXIT_DURATION : EXIT_DURATION);
            }

            if (!cancelled) {
                document.body.style.overflow = previousOverflow;
                markHomePerformance("preloader:hidden");
                markRouteRuntimeAudit("global-preloader:hidden", {
                    totalElapsedMs: Math.round((performance.now() - startedAt) * 100) / 100,
                });
                setVisible(false);
                onComplete?.();
            }
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        prepareSite();

        return () => {
            cancelled = true;
            document.body.style.overflow = previousOverflow;
        };
    }, [isMobileExperience, skipProjectsPreloaderForAudit, onComplete]);

    if (!visible || skipProjectsPreloaderForAudit) return null;

    const percentage = Math.round((progress / TOTAL_STEPS) * 100);

    return (
        <div
            role="status"
            aria-live="polite"
            aria-busy={percentage < 100}
            aria-label={"Carregamento do site: " + percentage + "%"}
            className={
                "site-preloader fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-obsidian px-6 " +
                (phase === "leaving" ? "site-preloader--leaving" : "")
            }
        >
            <div className="site-preloader__content flex w-full max-w-xs flex-col items-center text-center">
                <div
                    className={
                        "site-preloader__brand-stage" +
                        (logoReady ? " site-preloader__brand-stage--animate" : "")
                    }
                >
                    <div className="site-preloader__symbol" aria-hidden="true">
                        <img
                            src="/logo-completa-bra.svg"
                            alt=""
                            width="1024"
                            height="300"
                            fetchPriority="high"
                            className="site-preloader__symbol-image"
                        />
                    </div>

                    <img
                        src="/logo-completa-bra.svg"
                        alt="KLEBER DEV"
                        width="1024"
                        height="300"
                        fetchPriority="high"
                        className="site-preloader__wordmark"
                    />
                </div>

                <p className="site-preloader__name mt-6 font-bebas text-2xl tracking-[0.18em] text-ivory sm:text-3xl">
                    KLEBER GONÇALVES
                </p>

                <p className="site-preloader__role mt-2 text-[10px] uppercase tracking-[0.28em] text-steel">
                    Desenvolvedor Full Stack
                </p>

                <div className="site-preloader__progress mt-12 w-full">
                    <div className="mb-3 flex items-center justify-between gap-4">
                        <span
                            key={currentLabel}
                            className="site-preloader__status min-w-0 text-left text-[11px] text-steel"
                        >
                            {currentLabel}
                        </span>
                        <span className="shrink-0 font-bebas text-sm tracking-wider text-champagne">
                            {percentage}%
                        </span>
                    </div>

                    <div
                        className="site-preloader__track h-[3px] w-full overflow-hidden bg-graphite"
                        role="progressbar"
                        aria-label="Progresso do carregamento"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={percentage}
                    >
                        <div
                            className="site-preloader__bar h-full bg-gradient-to-r from-bronze to-champagne"
                            style={{ width: percentage + "%" }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Preloader;
