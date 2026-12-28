import { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

import { getEstudosDeCaso } from "../data/estudosDeCaso";
import { hauyConectaCaseStudy } from "../data/hauyConectaCase";
import { agipertoCaseStudy } from "../data/agipertoCase";
import { mySalesCaseStudy } from "../data/mySalesCase";
import { gtaViCaseStudy } from "../data/gtaViCase";
import { agipertoVisuals } from "../data/agipertoVisuals";
import { gtaViVisuals } from "../data/gtaViVisuals";
import { hauyConectaVisuals } from "../data/hauyConectaVisuals";
import mySalesArchitectureVisual from "../assets/my-sales-architecture.svg";

const estudosDeCaso = getEstudosDeCaso();

const visuaisPorProjeto = {
    "hauy-conecta": {
        src: hauyConectaVisuals.cover.src ?? hauyConectaCaseStudy.coverUrl,
        alt: "Imagem de apresentação da central de ajuda digital Hauy Conecta.",
    },
    agiperto: {
        src: agipertoVisuals.cover.src ?? agipertoCaseStudy.previewUrl,
        alt: "Imagem de apresentação do diretório regional de serviços AgiPerto.",
    },
    "my-sales": {
        src: mySalesArchitectureVisual,
        alt: "Diagrama da arquitetura documentada da API My Sales, da camada HTTP e controllers até serviços, repositórios, PostgreSQL e Redis.",
    },
    "gta-vi": {
        src: gtaViVisuals.cover.src,
        alt: gtaViVisuals.cover.alt,
    },
};

function StudyVisual({ projeto, visual }) {
    const [imageFailed, setImageFailed] = useState(false);
    const showImage = Boolean(visual?.src) && !imageFailed;

    return (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-graphite bg-[#101010]">
            {showImage ? (
                <img
                    src={visual.src}
                    alt={visual.alt}
                    width="1600"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    onError={() => setImageFailed(true)}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
            ) : (
                <div className="absolute inset-0 flex flex-col justify-between bg-[radial-gradient(ellipse_at_80%_20%,rgba(168,120,82,0.18),transparent_45%),linear-gradient(135deg,#1b1b1b,#090909)] p-5">
                    <span className="font-bebas text-4xl text-bronze/80">{projeto.numero}</span>
                    <span className="max-w-[14rem] font-space text-xl font-semibold text-ivory/80">
                        {projeto.titulo}
                    </span>
                </div>
            )}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 b-md:p-5">
                <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/80">
                    Estudo de caso
                </span>
                <span className="font-bebas text-xl tracking-[0.12em] text-white/90">
                    #{projeto.numero}
                </span>
            </div>
        </div>
    );
}

function EstudoDeCasoCard({ projeto, visual }) {
    return (
        <Link
            to={projeto.rotaEstudoDeCaso}
            aria-label={`Abrir estudo de caso: ${projeto.titulo}`}
            className="group flex h-full flex-col overflow-hidden border border-graphite bg-carbon/40 transition-colors duration-300 hover:border-bronze/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
        >
            <StudyVisual projeto={projeto} visual={visual} />
            <div className="flex flex-1 flex-col p-5 b-md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-space text-lg font-semibold leading-tight text-ivory transition-colors duration-300 group-hover:text-champagne b-md:text-xl">
                        {projeto.titulo}
                    </h3>
                    <span className="text-[9px] uppercase tracking-[0.16em] text-steel">
                        {projeto.categoria}
                    </span>
                </div>
                <p className="mt-3 line-clamp-3 text-xs leading-6 text-steel b-md:text-sm">
                    {projeto.descricao}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-graphite pt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne">
                    Ler estudo de caso
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
            </div>
        </Link>
    );
}

function EstudosDeCaso() {
    return (
        <section
            id="estudos-de-caso"
            aria-labelledby="estudos-de-caso-title"
            className="mb-16 scroll-mt-8 b-md:mb-24"
        >
            <div className="mb-7 flex flex-col justify-between gap-4 border-b border-graphite pb-6 b-md:mb-9 b-md:flex-row b-md:items-end">
                <div className="max-w-2xl">
                    <p className="mb-3 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                        <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
                        Curadoria · projetos aprofundados
                    </p>
                    <h2 id="estudos-de-caso-title" className="font-space text-2xl font-semibold tracking-tight text-ivory b-md:text-4xl">
                        Estudos de caso
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-steel">
                        Quatro projetos apresentados além do resultado visual, com contexto, decisões e detalhes da implementação.
                    </p>
                </div>
                <span className="inline-flex w-fit items-center gap-2 border border-bronze/40 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-champagne">
                    {String(estudosDeCaso.length).padStart(2, "0")} estudos publicados
                </span>
            </div>

            <div className="grid grid-cols-1 gap-4 b-md:grid-cols-2 b-md:gap-6">
                {estudosDeCaso.map((projeto) => (
                    <EstudoDeCasoCard
                        key={projeto.id}
                        projeto={projeto}
                        visual={visuaisPorProjeto[projeto.id]}
                    />
                ))}
            </div>
        </section>
    );
}

export default EstudosDeCaso;
