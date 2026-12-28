import { useEffect, useRef, useState } from "react";
import { startSmoothScroll, stopSmoothScroll } from "../utils/lenisControl";
import { markProjectsRuntimeAudit } from "../utils/projectsRuntimeAudit";
import { markSobreRuntimeAudit } from "../utils/sobreRuntimeAudit";

// Um pouco mais de tempo para perceber a transição sem impor uma espera longa.
const MIN_VISIBLE_TIME = 600;
const EXIT_DURATION = 320;

const PAGE_COPY = {
    "/": {
        title: "Início",
        status: "Preparando a página inicial",
    },
    "/projetos": {
        title: "Projetos",
        status: "Preparando o catálogo",
    },
    "/projetos/hauy-conecta": {
        title: "Hauy Conecta",
        status: "Preparando estudo de caso",
    },
    "/projetos/agiperto": {
        title: "AgiPerto",
        status: "Preparando estudo de caso",
    },
    "/projetos/my-sales": {
        title: "My Sales",
        status: "Preparando estudo de caso",
    },
    "/projetos/gta-vi": {
        title: "GTA VI",
        status: "Preparando estudo de caso",
    },
    "/sobre": {
        title: "Sobre",
        status: "Preparando minha trajetória",
    },
    "/contato": {
        title: "Contato",
        status: "Preparando os canais de contato",
    },
    "/curriculo": {
        title: "Currículo",
        status: "Preparando documentos e certificações",
    },
    "*": {
        title: "404",
        status: "Preparando uma orientação de navegação",
    },
};

function prefersReducedMotion() {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function markRouteRuntimeAudit(name, detail) {
    markProjectsRuntimeAudit(name, detail);
    markSobreRuntimeAudit(name, detail);
}

function RouteTransitionPreloader({ transition, onExitStart, onComplete }) {
    const [phase, setPhase] = useState("visible");
    const startedAtRef = useRef(0);
    const transitionId = transition?.id;
    const transitionPathname = transition?.pathname;
    const transitionReady = transition?.ready;

    useEffect(() => {
        if (!transitionId) return undefined;

        startedAtRef.current = performance.now();
        markRouteRuntimeAudit("route-transition:overlay-mounted", {
            transitionId,
            pathname: transitionPathname,
        });
        const html = document.documentElement;
        const body = document.body;
        const previousHtmlOverflow = html.style.overflow;
        const previousBodyOverflow = body.style.overflow;

        stopSmoothScroll();
        html.style.overflow = "hidden";
        body.style.overflow = "hidden";

        return () => {
            html.style.overflow = previousHtmlOverflow;
            body.style.overflow = previousBodyOverflow;
            startSmoothScroll();
        };
    }, [transitionId, transitionPathname]);

    useEffect(() => {
        if (!transitionReady) return undefined;

        markRouteRuntimeAudit("route-transition:route-ready", {
            transitionId,
            pathname: transitionPathname,
            elapsedSinceOverlayMs: Math.round((performance.now() - startedAtRef.current) * 100) / 100,
        });

        const minimumTime = prefersReducedMotion() ? 80 : MIN_VISIBLE_TIME;
        const elapsed = performance.now() - startedAtRef.current;
        const timeoutId = window.setTimeout(() => {
            markRouteRuntimeAudit("route-transition:exit-start", {
                transitionId,
                pathname: transitionPathname,
                elapsedSinceOverlayMs: Math.round((performance.now() - startedAtRef.current) * 100) / 100,
            });
            onExitStart?.(transitionId);
            setPhase("leaving");
        }, Math.max(0, minimumTime - elapsed));

        return () => window.clearTimeout(timeoutId);
    }, [transitionId, transitionPathname, transitionReady, onExitStart]);

    useEffect(() => {
        if (!transitionId || phase !== "leaving") return undefined;

        const timeoutId = window.setTimeout(() => {
            markRouteRuntimeAudit("route-transition:complete", {
                transitionId,
                pathname: transitionPathname,
                elapsedSinceOverlayMs: Math.round((performance.now() - startedAtRef.current) * 100) / 100,
            });
            onComplete(transitionId);
        }, prefersReducedMotion() ? 0 : EXIT_DURATION);

        return () => window.clearTimeout(timeoutId);
    }, [transitionId, transitionPathname, phase, onComplete]);

    if (!transition) return null;

    const page = PAGE_COPY[transitionPathname] ?? PAGE_COPY["*"];

    return (
        <div
            key={transitionId}
            role="status"
            aria-live="polite"
            aria-busy={!transitionReady}
            aria-label={`Carregando página: ${page.title}`}
            className={`
                fixed
                inset-0
                z-[10001]
                flex
                min-h-screen
                items-center
                justify-center
                bg-obsidian
                px-6
                route-preloader
                motion-reduce:transition-none
                ${phase === "leaving" ? "route-preloader--leaving" : ""}
            `}
        >
            <div
                className={`
                    flex
                    w-full
                    max-w-md
                    flex-col
                    items-center
                    text-center
                    route-preloader__content
                    motion-reduce:transition-none
                    ${phase === "leaving" ? "route-preloader__content--leaving" : ""}
                `}
            >

                <h2 className="route-preloader__title mt-4 font-bebas text-6xl tracking-[0.06em] text-ivory sm:text-7xl md:text-8xl">
                    {page.title}
                </h2>

                <p className="route-preloader__status mt-3 max-w-sm text-[11px] uppercase tracking-[0.22em] text-steel sm:text-xs">
                    {page.status}
                </p>

                <div
                    aria-hidden="true"
                    className="route-preloader__indicator-track mt-9 h-[2px] w-32 overflow-hidden bg-graphite"
                >
                    <span
                        className={
                            "route-preloader__indicator" +
                            (transitionReady ? " route-preloader__indicator--ready" : "")
                        }
                    />
                </div>
            </div>
        </div>
    );
}

export default RouteTransitionPreloader;
