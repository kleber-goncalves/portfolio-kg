import { lazy, Suspense, useLayoutEffect } from "react";

import useResponsive from "../../../hooks/useResponsive";
import { markHomePerformance } from "../../../utils/homePerformanceAudit";
import { projetosPorId } from "../../../data/projetos";

// ============================================================
// IMAGENS — UMA OU MAIS POR PROJETO
// ============================================================

import projeto01 from "../assets/projetos/projeto01/autono.png";
import projeto02 from "../assets/projetos/projeto02/GTA.png";
import projeto03 from "../assets/projetos/projeto03/iphone17.png";
import projeto04 from "../assets/projetos/projeto04/dnc-arq.png";
import projeto05 from "../assets/projetos/projeto05/dashboard-de-vendas.png";
import projeto06 from "../assets/projetos/projeto06/cafena.png";

import { hauyConectaCaseStudy } from "../../projetos/data/hauyConectaCase";
import { hauyConectaVisuals } from "../../projetos/data/hauyConectaVisuals";
import { agipertoVisuals } from "../../projetos/data/agipertoVisuals";
import mySalesArchitectureVisual from "../../projetos/assets/my-sales-architecture.svg";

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

    // A Home mantém apenas a curadoria visual e as imagens dos destaques.
    // Título, descrição, tecnologias e links vêm da fonte compartilhada.
    const destaquesVisuais = [
        { id: "autono", numeroHome: "01", imagem: projeto01 },
        { id: "gta-vi", numeroHome: "02", imagem: projeto02 },
        { id: "iphone-17-pro", numeroHome: "03", imagem: projeto03 },
        { id: "dnc-arquitetura", numeroHome: "04", imagem: projeto04 },
        { id: "dashboard-vendas", numeroHome: "05", imagem: projeto05 },
        { id: "cafena", numeroHome: "06", imagem: projeto06 },
        { id: "hauy-conecta", numeroHome: "07", imagem: hauyConectaVisuals.cover.src ?? hauyConectaCaseStudy.coverUrl },
        { id: "agiperto", numeroHome: "08", imagem: agipertoVisuals.cover.src },
        { id: "my-sales", numeroHome: "09", imagem: mySalesArchitectureVisual },
    ];

    const projetos = destaquesVisuais.map(({ id, numeroHome, imagem }) => {
        const projeto = projetosPorId[id];

        if (!projeto) {
            throw new Error(`Projeto destacado não encontrado no catálogo: ${id}`);
        }

        return {
            ...projeto,
            numero: numeroHome,
            titulo: projeto.tituloHome ?? projeto.titulo,
            descricao: projeto.descricaoHome ?? projeto.descricao,
            preview: imagem,
            imagens: [imagem],
        };
    });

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
