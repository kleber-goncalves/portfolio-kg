import { ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

import { getEstudosDeCaso } from "../../projetos/data/estudosDeCaso";

const estudosDeCaso = getEstudosDeCaso();

function CaseStudyLink({ projeto, index }) {
    return (
        <Link
            to={projeto.rotaEstudoDeCaso}
            className="group flex min-h-20 items-center justify-between gap-4 border-b border-graphite/80 py-4 transition-colors duration-300 hover:border-bronze/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
            aria-label={`Abrir estudo de caso: ${projeto.titulo}`}
        >
            <span className="flex min-w-0 items-center gap-4">
                <span className="font-bebas text-xl text-bronze/80 transition-colors group-hover:text-champagne">
                    {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                    <span className="truncate font-space text-sm font-semibold text-ivory transition-transform duration-300 group-hover:translate-x-1">
                        {projeto.titulo}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-steel">
                        {projeto.categoria}
                    </span>
                </span>
            </span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-steel transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-champagne" />
        </Link>
    );
}

function CaseStudiesHighlight() {
    return (
        <section
            aria-labelledby="home-estudos-de-caso-title"
            className="relative isolate overflow-hidden border-t border-graphite bg-carbon/30 px-5 py-16 b-md:px-10 b-md:py-24"
        >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_10%,rgba(168,120,82,0.12),transparent_42%)]" />
            <div className="mx-auto grid w-full max-w-7xl gap-10 b-md:grid-cols-[0.9fr_1.1fr] b-md:items-end b-md:gap-16">
                <div>
                    <p className="mb-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                        <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
                        Projetos documentados · {String(estudosDeCaso.length).padStart(2, "0")}
                    </p>
                    <h2
                        id="home-estudos-de-caso-title"
                        className="max-w-xl font-space text-3xl font-semibold leading-tight tracking-tight text-ivory b-md:text-5xl"
                    >
                        Como cada projeto foi pensado e construído.
                    </h2>
                    <p className="mt-5 max-w-lg text-sm leading-6 text-steel b-md:text-base b-md:leading-7">
                        Além das demonstrações, conheça o contexto, as decisões técnicas e os desafios por trás de quatro projetos selecionados.
                    </p>
                    <Link
                        to="/projetos#estudos-de-caso"
                        className="mt-8 inline-flex min-h-11 items-center gap-3 border border-bronze/70 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne transition-colors duration-300 hover:border-champagne hover:bg-bronze/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                    >
                        Explorar estudos de caso
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {estudosDeCaso.map((projeto, index) => (
                        <CaseStudyLink key={projeto.id} projeto={projeto} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CaseStudiesHighlight;
