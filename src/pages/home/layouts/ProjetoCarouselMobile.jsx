import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveLeft, MoveRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { EffectCoverflow } from "swiper/modules";
import { markHomePerformance } from "../../../utils/homePerformanceAudit";
import { tecnologias } from "../../../data/tecnologias";
import { requestUiSound } from "../../../utils/uiSfxEvents";

import "swiper/css";
import "swiper/css/effect-coverflow";

import ProjetoCard from "../components/ProjetoCard";

gsap.registerPlugin(ScrollTrigger);
markHomePerformance("carousel:module-evaluated");

const DIAGNOSTIC_VARIANTS = new Set([
    "full",
    "fixed-size",
    "swiper-off",
    "cards-lite",
    "static-lite",
    "card-no-observer",
    "card-no-image-tween",
    "card-no-image-load-state",
    "card-effects-off",
    "card-optional-work-off",
    "core-init-next-frame",
]);

const CARD_WIDTH_VIEWPORT_RATIO = 0.89;
const SWIPER_SPACE_BETWEEN = 16;

function getPredictableSlidesPerView() {
    const viewportWidth = typeof window === "undefined" ? 390 : window.innerWidth;
    const targetSlideWidth = viewportWidth * CARD_WIDTH_VIEWPORT_RATIO;

    // O contêiner do Swiper ocupa a largura do viewport. A fórmula faz o
    // dimensionamento numérico gerar a mesma largura de 89vw usada no layout.
    return (viewportWidth + SWIPER_SPACE_BETWEEN) /
        (targetSlideWidth + SWIPER_SPACE_BETWEEN);
}

function getCarouselDiagnosticVariant() {
    // O Swiper Core é o caminho padrão no mobile. O wrapper swiper/react
    // permanece acessível apenas durante auditorias A/B explícitas.
    if (typeof window === "undefined" || !window.__HOME_PERF_AUDIT__) {
        return "core-init-next-frame";
    }

    const requested = new URLSearchParams(window.location.search).get("perfVariant");

    return DIAGNOSTIC_VARIANTS.has(requested) ? requested : "core-init-next-frame";
}

function LightweightDiagnosticCard({ project }) {
    return (
        <article className="flex h-auto min-h-[68vh] w-[89vw] shrink-0 flex-col self-start overflow-hidden rounded-3xl bg-neutral-900">
            <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-neutral-950">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-950">
                    <span className="text-5xl font-light text-white/20">{project.numero}</span>
                </div>
            </div>
            <div className="flex h-auto flex-col p-5">
                <h3 className="mt-2 text-3xl font-bold uppercase text-white">
                    {project.titulo}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white">
                    {project.descricao}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                    {project.tecnologias.map((technology) => (
                        <span
                            key={technology}
                            className="inline-flex rounded-full border border-white/20 px-3 py-1.5 text-xs text-white"
                        >
                            {technology}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
}

function ProjetoCarouselMobile({
    projects = [],
    onReady,
}) {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const lineRef = useRef(null);
    const contadorRef = useRef(null);
    const carouselRef = useRef(null);
    const coreSwiperElementRef = useRef(null);
    const coreSwiperInstanceRef = useRef(null);

    const [slideAtual, setSlideAtual] = useState(0);
    const diagnosticVariant = getCarouselDiagnosticVariant();
    const useFixedSizing = diagnosticVariant === "fixed-size";
    const useSwiper = !["swiper-off", "static-lite"].includes(diagnosticVariant);
    const useCoreDeferredInit = diagnosticVariant === "core-init-next-frame";
    const useLightweightCards = diagnosticVariant === "cards-lite" || diagnosticVariant === "static-lite";
    const enableCardVisibilityObserver = !["card-no-observer", "card-effects-off", "card-optional-work-off"].includes(diagnosticVariant);
    const enableCardImageTween = !["card-no-image-tween", "card-effects-off", "card-optional-work-off"].includes(diagnosticVariant);
    const enableCardImageLoadState = !["card-no-image-load-state", "card-optional-work-off"].includes(diagnosticVariant);
    const predictableSlidesPerView = getPredictableSlidesPerView();

    const renderProjectCard = (project) => useLightweightCards ? (
        <LightweightDiagnosticCard project={project} />
    ) : (
        <ProjetoCard
            numero={project.numero}
            titulo={project.titulo}
            descricao={project.descricao}
            tecnologias={project.tecnologias}
            tecnologiasConfig={tecnologias}
            imagens={project.imagens}
            demo={project.demo}
            github={project.github}
            enableVisibilityObserver={enableCardVisibilityObserver}
            enableImageTween={enableCardImageTween}
            enableImageLoadState={enableCardImageLoadState}
        />
    );

    useLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section) return undefined;

        markHomePerformance("carousel:variant-active", {
            variant: diagnosticVariant,
            useSwiper,
            lightweightCards: useLightweightCards,
            cardVisibilityObserverEnabled: enableCardVisibilityObserver && !useLightweightCards,
            cardImageTweenEnabled: enableCardImageTween && !useLightweightCards,
            cardImageLoadStateEnabled: enableCardImageLoadState && !useLightweightCards,
            initializationMode: useCoreDeferredInit ? "swiper-core-next-frame" : "swiper-react-default",
            sizingMode: useFixedSizing ? "numeric-predictable" : useSwiper ? "auto" : "static",
            slidesPerView: useFixedSizing ? predictableSlidesPerView : "auto",
            targetCardWidth: typeof window === "undefined"
                ? null
                : Number((window.innerWidth * CARD_WIDTH_VIEWPORT_RATIO).toFixed(2)),
        });
        markHomePerformance("carousel:layout-effect-start", {
            projectCount: projects.length,
            variant: diagnosticVariant,
        });

        const handleRefreshInit = () => {
            markHomePerformance("scrolltrigger:refresh-init", {
                triggerCount: ScrollTrigger.getAll().length,
            });
        };
        const handleRefreshComplete = () => {
            markHomePerformance("scrolltrigger:refresh-complete", {
                triggerCount: ScrollTrigger.getAll().length,
            });
        };

        markHomePerformance("carousel:refresh-listeners-attach-start");
        ScrollTrigger.addEventListener("refreshInit", handleRefreshInit);
        ScrollTrigger.addEventListener("refresh", handleRefreshComplete);
        markHomePerformance("carousel:refresh-listeners-attached", {
            triggerCount: ScrollTrigger.getAll().length,
        });

        markHomePerformance("carousel:gsap-context-call-start");
        const ctx = gsap.context(() => {
            markHomePerformance("carousel:gsap-context-callback-start");
            markHomePerformance("carousel:gsap-set-start");
            gsap.set(titleRef.current, {
                opacity: 0,
                x: -35,
            });

            gsap.set(lineRef.current, {
                scaleX: 0,
                transformOrigin: "left center",
            });

            gsap.set(contadorRef.current, {
                opacity: 0,
            });

            gsap.set(carouselRef.current, {
                y: 75,
                opacity: 0,
            });
            markHomePerformance("carousel:gsap-set-complete");

            markHomePerformance("carousel:scrolltrigger-timeline-create-start");
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: "top 90%",
                    end: "top 65%",
                    scrub: 1,
                },
            });
            markHomePerformance("carousel:scrolltrigger-timeline-created", {
                triggerCount: ScrollTrigger.getAll().length,
            });
            markHomePerformance("carousel:gsap-tween-population-start");

            timeline.to(titleRef.current, {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "none",
            });

            timeline.to(
                lineRef.current,
                {
                    scaleX: 1,
                    duration: 1,
                    ease: "none",
                },
                "+=0.5",
            );

            timeline.to(
                contadorRef.current,
                {
                    opacity: 1,
                    duration: 1.5,
                    ease: "none",
                },
                "+=0.5",
            );

            timeline.to(
                carouselRef.current,
                {
                    y: 0,
                    duration: 1.5,
                    ease: "none",
                    opacity: 1,
                },
                "+=0.5",
            );
            markHomePerformance("carousel:gsap-timeline-populated");
            markHomePerformance("carousel:gsap-context-callback-complete");
        }, sectionRef);
        markHomePerformance("carousel:gsap-context-call-complete");


        // Na variante de auditoria, o React monta primeiro o DOM dos slides.
        // O Swiper Core só inicializa após uma oportunidade real de pintura,
        // isolando o custo geométrico do init do commit/layout inicial do React.
        let firstFrame = 0;
        let secondFrame = 0;
        let refreshFrameOne = 0;
        let refreshFrameTwo = 0;
        let disposed = false;
        let coreSwiper = null;

        const refreshAndSignalReady = () => {
            refreshFrameOne = window.requestAnimationFrame(() => {
                if (useCoreDeferredInit) {
                    markHomePerformance("swiper:core-next-frame-after-init", {
                        initialized: coreSwiper?.initialized ?? false,
                        activeIndex: coreSwiper?.activeIndex ?? null,
                    });
                }
                refreshFrameTwo = window.requestAnimationFrame(() => {
                    if (disposed) return;

                    const slides = section.querySelectorAll(".swiper-slide, [data-carousel-slide]");
                    const images = Array.from(section.querySelectorAll("img"));
                    markHomePerformance("carousel:dom-ready", {
                        slideCount: slides.length,
                        imageCount: images.length,
                        loadedImageCount: images.filter((image) => image.complete && image.naturalWidth > 0).length,
                        initializationMode: useCoreDeferredInit ? "swiper-core-next-frame" : "swiper-react-default",
                    });
                    markHomePerformance("scrolltrigger:refresh-requested", {
                        safe: true,
                        triggerCount: ScrollTrigger.getAll().length,
                    });
                    ScrollTrigger.refresh(true);
                    markHomePerformance("scrolltrigger:refresh-call-returned");
                    markHomePerformance("carousel:on-ready");
                    onReady?.();
                });
            });
        };

        if (useCoreDeferredInit) {
            const swiperElement = coreSwiperElementRef.current;

            if (!swiperElement) {
                markHomePerformance("swiper:core-element-missing");
                refreshAndSignalReady();
            } else {
                markHomePerformance("swiper:core-construction-start", {
                    slideCount: swiperElement.querySelectorAll(".swiper-slide").length,
                });

                coreSwiper = new SwiperCore(swiperElement, {
                    init: false,
                    modules: [EffectCoverflow],
                    effect: "coverflow",
                    slidesPerView: "auto",
                    centeredSlides: true,
                    spaceBetween: 16,
                    grabCursor: true,
                    speed: 500,
                    coverflowEffect: {
                        rotate: 0,
                        stretch: 0,
                        depth: 40,
                        modifier: 1,
                        scale: 0.94,
                        slideShadows: false,
                    },
                    on: {
                        beforeInit(swiper) {
                            markHomePerformance("swiper:init-start", {
                                slideCount: swiper.slides?.length || projects.length,
                                initializationMode: "swiper-core-next-frame",
                            });
                        },
                        init(swiper) {
                            markHomePerformance("swiper:initialized", {
                                slideCount: swiper.slides?.length || projects.length,
                                activeIndex: swiper.activeIndex,
                                sizingMode: "auto",
                                slidesPerView: swiper.params.slidesPerView,
                                containerWidth: swiper.width,
                                calculatedSlideWidth: swiper.slidesSizesGrid?.[0] ?? null,
                                initializationMode: "swiper-core-next-frame",
                            });
                        },
                        sliderFirstMove() {
                            requestUiSound("drag-start");
                        },
                        slideChange(swiper) {
                            setSlideAtual(swiper.activeIndex);
                        },
                    },
                });

                coreSwiperInstanceRef.current = coreSwiper;
                markHomePerformance("swiper:core-instance-created", {
                    slideCount: coreSwiper.slides?.length || projects.length,
                    initialized: coreSwiper.initialized,
                });
                markHomePerformance("swiper:core-init-deferred", {
                    strategy: "two-requestAnimationFrame-callbacks",
                    paintOpportunityFrames: 1,
                });

                firstFrame = window.requestAnimationFrame(() => {
                    markHomePerformance("swiper:core-first-frame-after-react-commit");
                    secondFrame = window.requestAnimationFrame(() => {
                        if (disposed || !coreSwiper || coreSwiper.destroyed) return;

                        markHomePerformance("swiper:core-init-start", {
                            slideCount: swiperElement.querySelectorAll(".swiper-slide").length,
                        });
                        coreSwiper.init();
                        markHomePerformance("swiper:core-init-returned", {
                            initialized: coreSwiper.initialized,
                            activeIndex: coreSwiper.activeIndex,
                        });
                        refreshAndSignalReady();
                    });
                });
            }
        } else {
            // O caminho normal permanece com a inicialização do wrapper React.
            firstFrame = window.requestAnimationFrame(() => {
                secondFrame = window.requestAnimationFrame(refreshAndSignalReady);
            });
        }
        return () => {
            disposed = true;
            window.cancelAnimationFrame(firstFrame);
            window.cancelAnimationFrame(secondFrame);
            window.cancelAnimationFrame(refreshFrameOne);
            window.cancelAnimationFrame(refreshFrameTwo);
            if (coreSwiper && !coreSwiper.destroyed) {
                coreSwiper.destroy(true, true);
            }
            if (coreSwiperInstanceRef.current === coreSwiper) {
                coreSwiperInstanceRef.current = null;
            }
            ScrollTrigger.removeEventListener("refreshInit", handleRefreshInit);
            ScrollTrigger.removeEventListener("refresh", handleRefreshComplete);
            ctx.revert();
        };
    }, [
        onReady,
        diagnosticVariant,
        projects.length,
        useLightweightCards,
        useSwiper,
        useFixedSizing,
        predictableSlidesPerView,
        enableCardVisibilityObserver,
        enableCardImageTween,
        enableCardImageLoadState,
        useCoreDeferredInit,
    ]);

    return (
        <div
            ref={sectionRef}
            className="
                relative
                flex
                min-h-screen
                w-full
                items-center
                overflow-hidden
                px-0
                pb-12
                pt-24
            "
        >
            <div
                className="
                    absolute
                    left-0
                    top-0
                    z-20
                    flex
                    w-full
                    flex-row
                    items-center
                    gap-2
                    p-5
                    pt-12
                "
            >
                <h2
                    ref={titleRef}
                    className="
                        whitespace-nowrap
                        text-sm
                        uppercase
                        text-steel
                    "
                >
                    // Projetos
                </h2>

                <span
                    ref={lineRef}
                    className="h-0.5 flex-1 bg-gradientaa"
                />

                <div
                    ref={contadorRef}
                    className="flex items-center gap-1"
                >
                    <span className="text-sm font-medium text-champagne">
                        {String(slideAtual + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] text-white/20">/</span>
                    <span className="text-sm text-champagne/30">
                        {String(projects.length).padStart(2, "0")}
                    </span>
                </div>
            </div>

            <div ref={carouselRef} className="w-full" data-carousel-variant={diagnosticVariant}>
                {useSwiper ? (
                    useCoreDeferredInit ? (
                        <div
                            ref={coreSwiperElementRef}
                            className="swiper !w-full"
                            data-swiper-core-audit
                        >
                            <div className="swiper-wrapper">
                                {projects.map((project) => (
                                    <div
                                        key={project.numero}
                                        className="swiper-slide !w-[89vw]"
                                    >
                                        {renderProjectCard(project)}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                    <Swiper
                    modules={[EffectCoverflow]}
                    onBeforeInit={(swiper) => {
                        markHomePerformance("swiper:init-start", {
                            slideCount: swiper.slides?.length || projects.length,
                        });
                    }}
                    onSwiper={(swiper) => {
                        markHomePerformance("swiper:initialized", {
                            slideCount: swiper.slides?.length || projects.length,
                            activeIndex: swiper.activeIndex,
                            sizingMode: useFixedSizing ? "numeric-predictable" : "auto",
                            slidesPerView: swiper.params.slidesPerView,
                            containerWidth: swiper.width,
                            calculatedSlideWidth: swiper.slidesSizesGrid?.[0] ?? null,
                        });
                    }}
                    effect="coverflow"
                    slidesPerView={useFixedSizing ? predictableSlidesPerView : "auto"}
                    centeredSlides={true}
                    spaceBetween={16}
                    grabCursor={true}
                    speed={500}
                    onSliderFirstMove={() => requestUiSound("drag-start")}
                    onSlideChange={(swiper) => {
                        setSlideAtual(swiper.activeIndex);
                    }}
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 0,
                        depth: 40,
                        modifier: 1,
                        scale: 0.94,
                        slideShadows: false,
                    }}
                    className="!w-full"
                >
                    {projects.map((project) => (
                        <SwiperSlide
                            key={project.numero}
                            className={useFixedSizing ? "" : "!w-[89vw]"}
                        >
                            {renderProjectCard(project)}
                        </SwiperSlide>
                    ))}
                    </Swiper>
                    )
                ) : (
                    <div
                        className="flex w-full items-start justify-center gap-4 overflow-hidden"
                        data-carousel-static-track
                    >
                        {projects.map((project) => (
                            <div
                                key={project.numero}
                                className="w-[89vw] shrink-0"
                                data-carousel-slide
                            >
                                {renderProjectCard(project)}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div
                className="
                    pointer-events-none
                    absolute
                    bottom-9
                    left-1/2
                    z-30
                    flex
                    -translate-x-1/2
                    flex-col
                    items-center
                    gap-2
                "
            >
                <span
                    className="
                        whitespace-nowrap
                        text-[10px]
                        uppercase
                        tracking-[0.3em]
                        text-steel
                    "
                >
                    Arraste para o lado
                </span>

                <div className="flex items-center gap-4 text-sm text-steel">
                    <MoveLeft
                        size={24}
                        strokeWidth={1.5}
                        className="indicator-arrow-left"
                    />
                    <span className="h-3 w-8 rounded-full bg-white/50" />
                    <MoveRight
                        size={24}
                        strokeWidth={1.5}
                        className="indicator-arrow-right"
                    />
                </div>
            </div>
        </div>
    );
}

export default ProjetoCarouselMobile;
