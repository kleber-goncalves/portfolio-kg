import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveLeft, MoveRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import { markHomePerformance } from "../../../utils/homePerformanceAudit";
import { tecnologias } from "../../../data/tecnologias";
import { requestUiSound } from "../../../utils/uiSfxEvents";

import "swiper/css";
import "swiper/css/effect-coverflow";

import ProjetoCard from "../components/ProjetoCard";

gsap.registerPlugin(ScrollTrigger);
markHomePerformance("carousel:module-evaluated");

function ProjetoCarouselMobile({
    projects = [],
    onReady,
}) {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const lineRef = useRef(null);
    const contadorRef = useRef(null);
    const carouselRef = useRef(null);

    const [slideAtual, setSlideAtual] = useState(0);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section) return undefined;

        markHomePerformance("carousel:layout-effect-start", {
            projectCount: projects.length,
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

        ScrollTrigger.addEventListener("refreshInit", handleRefreshInit);
        ScrollTrigger.addEventListener("refresh", handleRefreshComplete);

        const ctx = gsap.context(() => {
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

            markHomePerformance("carousel:gsap-initialization-start");

            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: "top 90%",
                    end: "top 65%",
                    scrub: 1,
                },
            });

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

            markHomePerformance("carousel:gsap-timeline-created");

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
        }, sectionRef);

        // O chunk mobile chega depois do chunk da seção; atualize as medidas
        // após React montar o carrossel e seus ScrollTriggers.
        let firstFrame = 0;
        let secondFrame = 0;

        firstFrame = window.requestAnimationFrame(() => {
            secondFrame = window.requestAnimationFrame(() => {
                const slides = section.querySelectorAll(".swiper-slide");
                const images = Array.from(section.querySelectorAll("img"));
                markHomePerformance("carousel:dom-ready", {
                    slideCount: slides.length,
                    imageCount: images.length,
                    loadedImageCount: images.filter((image) => image.complete && image.naturalWidth > 0).length,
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

        return () => {
            window.cancelAnimationFrame(firstFrame);
            window.cancelAnimationFrame(secondFrame);
            ScrollTrigger.removeEventListener("refreshInit", handleRefreshInit);
            ScrollTrigger.removeEventListener("refresh", handleRefreshComplete);
            ctx.revert();
        };
    }, [onReady]);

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

            <div ref={carouselRef} className="w-full">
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
                        });
                    }}
                    effect="coverflow"
                    slidesPerView="auto"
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
                    {projects.map((projeto) => (
                        <SwiperSlide
                            key={projeto.numero}
                            className="!w-[89vw]"
                        >
                            <ProjetoCard
                                numero={projeto.numero}
                                titulo={projeto.titulo}
                                descricao={projeto.descricao}
                                tecnologias={projeto.tecnologias}
                                tecnologiasConfig={tecnologias}
                                imagens={projeto.imagens}
                                demo={projeto.demo}
                                github={projeto.github}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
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
