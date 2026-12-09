import { useEffect } from "react";

import { setLenisInstance, clearLenisInstance } from "../utils/lenisControl";

import { isReducedMotion } from "../utils/experienceMode";
import { markProjectsRuntimeAudit } from "../utils/projectsRuntimeAudit";


function SmoothScroll({ children }) {
    useEffect(() => {
        // Respeita a experiência reduzida sem baixar o motor de animação.
        if (isReducedMotion()) {
            markProjectsRuntimeAudit("smooth-scroll:skipped-reduced-motion");
            return;
        }

        let cancelled = false;
        let lenis = null;
        let gsap = null;
        let scrollTrigger = null;
        let update = null;
        let handleScroll = null;

        const initializeSmoothScroll = async () => {
            try {
                const importStartedAt = performance.now();
                markProjectsRuntimeAudit("smooth-scroll:imports-start");

                const [lenisModule, gsapModule, scrollTriggerModule] = await Promise.all([
                    import("lenis"),
                    import("gsap"),
                    import("gsap/ScrollTrigger"),
                ]);

                markProjectsRuntimeAudit("smooth-scroll:imports-end", {
                    durationMs: Math.round((performance.now() - importStartedAt) * 100) / 100,
                });

                if (cancelled) return;

                const Lenis = lenisModule.default;
                gsap = gsapModule.default ?? gsapModule.gsap;
                scrollTrigger = scrollTriggerModule.ScrollTrigger;

                gsap.registerPlugin(scrollTrigger);

                lenis = new Lenis({
                    duration: 1,
                    smoothWheel: true,
                    wheelMultiplier: 1,
                    touchMultiplier: 1,
                    syncTouch: false,
                });

                markProjectsRuntimeAudit("smooth-scroll:lenis-initialized", {
                    touchDevice: window.matchMedia?.("(hover: none), (pointer: coarse)")?.matches ?? false,
                    syncTouch: false,
                });
                setLenisInstance(lenis);

                handleScroll = () => scrollTrigger.update();
                lenis.on("scroll", handleScroll);

                update = (time) => {
                    lenis.raf(time * 1000);
                };

                gsap.ticker.add(update);
                gsap.ticker.lagSmoothing(0);
                markProjectsRuntimeAudit("smooth-scroll:ready", {
                    gsapTickerActive: true,
                });
            } catch (error) {
                if (!cancelled) {
                    console.error("Não foi possível inicializar a rolagem suave.", error);
                }
            }
        };

        void initializeSmoothScroll();

        return () => {
            cancelled = true;

            if (lenis && gsap && update) {
                gsap.ticker.remove(update);
                if (handleScroll) lenis.off("scroll", handleScroll);
                lenis.destroy();
                clearLenisInstance(lenis);
            }
        };
    }, []);

    return <>{children}</>;
}

export default SmoothScroll;
