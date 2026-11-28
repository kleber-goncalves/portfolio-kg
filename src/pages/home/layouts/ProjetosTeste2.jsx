import { lazy, Suspense, useLayoutEffect } from "react";

import useResponsive from "../../../hooks/useResponsive";
import { markHomePerformance } from "../../../utils/homePerformanceAudit";

// ============================================================
// IMAGENS — UMA OU MAIS POR PROJETO
// ============================================================

import projeto01 from "../assets/projetos/projeto01/autono.png";
import projeto02 from "../assets/projetos/projeto02/GTA.png";
import projeto03 from "../assets/projetos/projeto03/iphone17.png";
import projeto04 from "../assets/projetos/projeto04/dnc-arq.png";
import projeto05 from "../assets/projetos/projeto05/dashboard-de-vendas.png";
import projeto06 from "../assets/projetos/projeto06/cafena.png";

const ProjetoDesktop = lazy(() => {
    markHomePerformance("projects:desktop-chunk-requested");
    return import("./ProjetoDesktop").then((module) => {
        markHomePerformance("projects:desktop-chunk-loaded");
        return module;
    });
});

const ProjetoCarouselMobile = lazy(() => {
    markHomePerformance("carousel:chunk-requested");
    return import("./ProjetoCarouselMobile").then((module) => {
        markHomePerformance("carousel:chunk-loaded");
        return module;
    });
});

function MobileCarouselPlaceholder({ projectCount }) {
    return (
        <div className="relative flex min-h-screen w-full items-center overflow-hidden px-0 pb-12 pt-24">
            <div className="absolute left-0 top-0 z-20 flex w-full flex-row items-center gap-2 p-5 pt-12">
                <h2 className="whitespace-nowrap text-sm uppercase text-steel">
                    // Projetos
                </h2>
                <span className="h-0.5 flex-1 bg-gradientaa" />
                <span className="flex items-center gap-1 text-sm text-champagne">
                    01 <span className="text-white/20">/</span>
                    <span className="text-champagne/50">
                        {String(projectCount).padStart(2, "0")}
                    </span>
                </span>
            </div>
            <div className="w-full px-5" aria-hidden="true">
                <div className="mx-auto h-[52vh] w-[89vw] animate-pulse rounded-3xl bg-neutral-900/60" />
            </div>
        </div>
    );
}

function Projetos({ experienceMode = "full", onReady }) {
    const { isMobileLayout } = useResponsive();

    useLayoutEffect(() => {
        markHomePerformance("projects:layout-mounted", {
            layout: isMobileLayout ? "mobile" : "desktop",
        });
    }, [isMobileLayout]);

    const projetos = [
        {
            numero: "01",
            titulo: "Autono",
            descricao:
                "O Autono é um projeto fictício desenvolvido para fins de estudo e demonstração de boas práticas em desenvolvimento web moderno.",
            tecnologias: ["React", "Node.js", "Tailwind", "GSAP", "Supabase"],
            preview: projeto01,
            imagens: [projeto01],
            demo: "https://autono-kg.vercel.app/",
            github: "https://github.com/kleber-goncalves/autono",
        },
        {
            numero: "02",
            titulo: "GTA VI",
            descricao:
                "Uma landing page moderna e cinematográfica inspirada na estética visual do site promocional de Grand Theft Auto VI - Rockstar Games, desenvolvida como estudo pessoal de front-end, interação, storytelling visual e motion design com o GSAP.",
            tecnologias: ["HTML", "CSS", "Node.js", "GSAP"],
            preview: projeto02,
            imagens: [projeto02],
            demo: "https://gtavi-kg.vercel.app/",
            github: "https://github.com/kleber-goncalves/GTA-VI",
        },
        {
            numero: "03",
            titulo: "Clone do site do iPhone 17 Pro",
            descricao:
                "Este é um projeto inspirado no design e na estrutura do site oficial do iPhone 17 Pro da Apple.",
            tecnologias: ["React", "Node.js", "Tailwind"],
            preview: projeto03,
            imagens: [projeto03],
            demo: "https://iphone-17-pro-kg.vercel.app/",
            github: "https://github.com/kleber-goncalves/iphone-17-PRO-MAX",
        },
        {
            numero: "04",
            titulo: "Portfólio de Arquitetura (DNC)",
            descricao:
                "Este projeto é um site de arquitetura da DNC focado em React e APIs.",
            tecnologias: ["React", "Node.js", "API"],
            preview: projeto04,
            imagens: [projeto04],
            demo: "https://dnc-arq-kleber.vercel.app/",
            github: "https://github.com/kleber-goncalves/dnc-arq-kleber",
        },
        {
            numero: "05",
            titulo: "Dashboard de Vendas (DNC)",
            descricao:
                "Dashboard de Vendas desenvolvido como projeto didático para a escola DNC. A aplicação demonstra conceitos de visualização de métricas, organização de componentes React em TypeScript e fluxo básico de páginas e testes.",
            tecnologias: ["React", "Node.js", "TypeScript"],
            preview: projeto05,
            imagens: [projeto05],
            demo: "https://dashboard-de-vendas-psi.vercel.app/",
            github: "https://dashboard-de-vendas-psi.vercel.app/",
        },
        {
            numero: "06",
            titulo: "CAFENA - Café da Região (DNC)",
            descricao:
                "Este é um Minimum Viable Product (MVP) desenvolvido para a CAFENA, uma cafeteria fictícia focada em promover o café da região.",
            tecnologias: ["HTML", "CSS"],
            preview: projeto06,
            imagens: [projeto06],
            demo: "https://coffe-page-kl.vercel.app/",
            github: "https://github.com/kleber-goncalves/coffe-page",
        },
    ];

    return (
        <section className="w-full bg-obsidian">
            {!isMobileLayout && (
                <Suspense
                    fallback={
                        <div
                            aria-hidden="true"
                            className="min-h-screen w-full bg-obsidian"
                        />
                    }
                >
                    <ProjetoDesktop
                        projetos={projetos}
                        experienceMode={experienceMode}
                        onReady={onReady}
                    />
                </Suspense>
            )}

            {isMobileLayout && (
                <Suspense
                    fallback={
                        <MobileCarouselPlaceholder
                            projectCount={projetos.length}
                        />
                    }
                >
                    <ProjetoCarouselMobile
                        projects={projetos}
                        onReady={onReady}
                    />
                </Suspense>
            )}
        </section>
    );
}

export default Projetos;
