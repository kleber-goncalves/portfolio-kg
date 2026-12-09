import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { isSobreRuntimeAuditEnabled, markSobreRuntimeAudit, measureSobreRuntimeAudit } from "../utils/sobreRuntimeAudit";

const PREFETCH_MARGIN = "1200px 0px";

function lazySobreSection(section, importer) {
    return lazy(() => {
        if (typeof window === "undefined" || !isSobreRuntimeAuditEnabled(window.location.pathname, window.location.search)) {
            return importer();
        }
        const startedAt = performance.now();
        markSobreRuntimeAudit(`sobre-section:${section}:chunk-import-start`);
        return importer().then((module) => {
            markSobreRuntimeAudit(`sobre-section:${section}:chunk-import-end`, {
                durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
            });
            return module;
        });
    });
}

const SECTION_CONFIG = {
    competencia: {
        id: "competencias",
        title: "// COMPETÊNCIAS",
        minHeight: "min-h-[1300px] b-md:min-h-[1000px]",
        Component: lazySobreSection("competencia", () => import("../pages/sobre/layouts/Competencia")),
    },
    diferenciais: {
        id: "diferenciais",
        title: "// DIFERENCIAIS",
        minHeight: "min-h-[1000px] b-md:min-h-[850px]",
        Component: lazySobreSection("diferenciais", () => import("../pages/sobre/layouts/DiferenciaisTeste")),
    },
    formacao: {
        id: "formacao",
        title: "// FORMAÇÃO",
        minHeight: "min-h-[1800px] b-md:min-h-[1500px]",
        Component: lazySobreSection("formacao", () => import("../pages/sobre/layouts/Formacao")),
    },
    footer: {
        id: "footer",
        title: "// FIM",
        minHeight: "min-h-[520px] b-md:min-h-[560px]",
        Component: lazySobreSection("footer", () => import("../layouts/Footer")),
    },
};

function SectionPlaceholder({ title }) {
    return (
        <div aria-hidden="true" className="w-full">
            <div className="flex w-full flex-row items-center gap-2 p-5 pt-12 b-md:p-10">
                <h2 className="whitespace-nowrap text-sm uppercase text-steel b-md:text-7xl">
                    {title}
                </h2>
                <span className="h-0.5 flex-1 bg-gradientaa b-md:h-1" />
            </div>

            <div className="px-5 pt-10 b-md:px-10 b-md:pt-8">
                <div className="h-32 w-full animate-pulse rounded-2xl bg-neutral-900/50 b-md:h-48" />
            </div>
        </div>
    );
}

// Este componente só confirma prontidão depois que a seção lazy realmente montou.
function LoadedSection({ Component, onReady, section, ...props }) {
    useLayoutEffect(() => {
        markSobreRuntimeAudit("sobre-section:component-committed", { section });
        let cancelled = false;
        let firstFrame = 0;
        let secondFrame = 0;

        firstFrame = window.requestAnimationFrame(() => {
            secondFrame = window.requestAnimationFrame(() => {
                const refreshTriggers = async () => {
                    try {
                        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
                        if (cancelled) return;

                        // Recalcula os gatilhos depois que a seção altera a altura do documento.
                        const sectionElement = document.querySelector(`[data-deferred-section="${section}"]`);
                        const before = ScrollTrigger.getAll();
                        const localBefore = before.filter((trigger) => trigger.trigger && sectionElement?.contains(trigger.trigger)).length;
                        measureSobreRuntimeAudit(
                            `sobre-section:${section}:scrolltrigger-refresh`,
                            () => ScrollTrigger.refresh(true),
                            { localTriggerCountBefore: localBefore, globalTriggerCountBefore: before.length },
                        );
                        const after = ScrollTrigger.getAll();
                        const localAfter = after.filter((trigger) => trigger.trigger && sectionElement?.contains(trigger.trigger)).length;
                        markSobreRuntimeAudit("sobre-section:ready", {
                            section,
                            sectionTriggerCount: localAfter,
                            globalTriggerCount: after.length,
                        });
                    } catch (error) {
                        if (!cancelled) {
                            console.error("Não foi possível atualizar os ScrollTriggers após carregar a seção.", error);
                        }
                    }

                    if (!cancelled) onReady?.();
                };

                void refreshTriggers();
            });
        });

        return () => {
            cancelled = true;
            window.cancelAnimationFrame(firstFrame);
            window.cancelAnimationFrame(secondFrame);
        };
    }, [onReady, section]);

    return <Component {...props} />;
}

function DeferredLayoutSection({ section, experienceMode = "full" }) {
    const containerRef = useRef(null);
    const config = SECTION_CONFIG[section];
    const [shouldLoad, setShouldLoad] = useState(
        () => typeof window === "undefined" || !("IntersectionObserver" in window),
    );
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || shouldLoad) return undefined;

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries.find((item) => item.isIntersecting);
                if (!entry) return;
                markSobreRuntimeAudit("sobre-section:intersection-hit", {
                    section,
                    intersectionRatio: Math.round(entry.intersectionRatio * 1000) / 1000,
                    rootMargin: PREFETCH_MARGIN,
                });
                observer.disconnect();
                setShouldLoad(true);
            },
            {
                rootMargin: PREFETCH_MARGIN,
                threshold: 0,
            },
        );

        observer.observe(container);
        return () => observer.disconnect();
    }, [section, shouldLoad]);

    useEffect(() => {
        if (shouldLoad) markSobreRuntimeAudit("sobre-section:load-enabled", {
            section,
            observerSupported: "IntersectionObserver" in window,
        });
    }, [section, shouldLoad]);

    const handleReady = useCallback(() => {
        setIsReady(true);
    }, []);

    if (!config) {
        throw new Error(`Seção adiada desconhecida: ${section}`);
    }

    const { Component, id, title, minHeight } = config;

    return (
        <div
            id={id}
            ref={containerRef}
            data-deferred-section={section}
            aria-busy={!isReady}
            className={`flow-root w-full bg-obsidian ${minHeight}`}
        >
            {shouldLoad ? (
                <Suspense fallback={<SectionPlaceholder title={title} />}>
                    <LoadedSection
                        Component={Component}
                        onReady={handleReady}
                        section={section}
                        experienceMode={experienceMode}
                    />
                </Suspense>
            ) : (
                <SectionPlaceholder title={title} />
            )}
        </div>
    );
}

export default DeferredLayoutSection;
