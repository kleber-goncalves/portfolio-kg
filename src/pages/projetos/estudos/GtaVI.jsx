import { useEffect } from "react";
import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Clapperboard,
    Code2,
    Film,
    Layers3,
    Monitor,
    MoveVertical,
    Smartphone,
    Workflow,
    Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

import InteriorPageLayout from "../../../layouts/InteriorPageLayout";
import ImageFrame from "../../../components/ui/image-frame";
import { gtaViCaseStudy as study } from "../data/gtaViCase";
import { gtaViVisuals } from "../data/gtaViVisuals";

const MOTION_ICONS = {
    "scroll-trigger": MoveVertical,
    timeline: Workflow,
    parallax: Layers3,
    video: Film,
};

function CaseExternalLink({ href, children, primary = false }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={[
                "inline-flex min-h-11 items-center justify-center gap-2 border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] transition-colors duration-300",
                primary
                    ? "border-bronze bg-bronze text-obsidian hover:border-champagne hover:bg-champagne"
                    : "border-graphite text-ivory hover:border-bronze hover:text-champagne",
            ].join(" ")}
        >
            {children}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
    );
}

function SectionEyebrow({ children }) {
    return (
        <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-bronze">
            {children}
        </p>
    );
}

function StoryCard({ number, title, description }) {
    return (
        <article className="flex h-full flex-col border border-graphite bg-carbon/35 p-5 b-md:p-6">
            <span className="font-bebas text-3xl text-bronze">{number}</span>
            <h3 className="mt-5 font-space text-base font-semibold text-ivory">{title}</h3>
            <p className="mt-2 text-xs leading-6 text-steel">{description}</p>
        </article>
    );
}

function MotionCard({ icon, title, description }) {
    const Icon = MOTION_ICONS[icon] ?? Zap;

    return (
        <article className="border border-graphite bg-carbon/30 p-5">
            <div className="flex items-center justify-between">
                <Icon aria-hidden="true" className="h-5 w-5 text-bronze" />
                <span aria-hidden="true" className="h-px w-12 bg-graphite" />
            </div>
            <h3 className="mt-5 font-space text-sm font-semibold text-ivory">{title}</h3>
            <p className="mt-2 text-xs leading-6 text-steel">{description}</p>
        </article>
    );
}

function PlatformCard({ icon: Icon, number, title, description, note, tags }) {
    return (
        <article className="flex h-full flex-col border border-graphite bg-carbon/30 p-5 b-md:p-7">
            <div className="flex items-center justify-between">
                <span className="font-bebas text-2xl text-bronze">{number}</span>
                <Icon aria-hidden="true" className="h-6 w-6 text-steel" />
            </div>
            <h3 className="mt-5 font-space text-xl font-semibold text-ivory">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-steel">{description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                    <span key={tag} className="border border-graphite px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-steel">
                        {tag}
                    </span>
                ))}
            </div>
            <p className="mt-auto border-t border-graphite pt-4 text-xs leading-6 text-ivory/75">
                {note}
            </p>
        </article>
    );
}

function ArchitectureNode({ number, title, detail, icon: Icon }) {
    return (
        <div className="flex min-w-0 flex-1 flex-col border border-graphite bg-obsidian p-4 b-md:p-5">
            <div className="flex items-center justify-between">
                <span className="font-bebas text-xl text-bronze">{number}</span>
                <Icon aria-hidden="true" className="h-5 w-5 text-steel" />
            </div>
            <h3 className="mt-4 font-space text-sm font-semibold text-ivory">{title}</h3>
            <p className="mt-2 text-xs leading-5 text-steel">{detail}</p>
        </div>
    );
}

function EvolutionCard({ number, title, description }) {
    return (
        <article className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 border-t border-graphite py-4">
            <span className="font-bebas text-xl text-bronze">{number}</span>
            <div>
                <h3 className="font-space text-sm font-semibold text-ivory">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-steel">{description}</p>
            </div>
        </article>
    );
}

function GtaViCaseStudy({
    entranceKey = 0,
    isRouteTransitioning = false,
    onRouteReady,
    onRouteNavigationElementChange,
}) {
    useEffect(() => {
        onRouteReady?.("/projetos/gta-vi");
    }, [onRouteReady]);

    return (
        <InteriorPageLayout
            title={study.title}
            description={study.subtitle}
            entranceKey={entranceKey}
            isRouteTransitioning={isRouteTransitioning}
            onRouteNavigationElementChange={onRouteNavigationElementChange}
            heroContent={
                <header className="mx-auto w-full page-container px-5 pb-12 pt-8 b-md:px-10 b-md:pb-16 b-md:pt-4">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-bronze">
                            Estudo de caso · Front-end
                        </span>
                        <span aria-hidden="true" className="h-px w-10 bg-graphite" />
                        <span className="text-[10px] uppercase tracking-[0.16em] text-steel">
                            Motion design · Estudo pessoal
                        </span>
                    </div>

                    <div className="grid items-end gap-6 b-md:grid-cols-[minmax(0,1fr)_auto] b-md:gap-10">
                        <div data-route-entrance="title" className="max-w-5xl">
                            <h1 className="font-bebas text-7xl leading-[0.84] tracking-wide text-ivory b-md:text-9xl">
                                GTA <span className="text-bronze">VI</span>
                            </h1>
                            <p
                                data-route-entrance="description"
                                className="mt-5 max-w-2xl font-space text-base leading-7 text-ivory/80 b-md:text-xl"
                            >
                                Uma landing page cinematográfica em que a rolagem conduz a narrativa e controla o movimento.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 b-md:justify-end">
                            <CaseExternalLink href={study.demoUrl} primary>
                                Experimentar projeto
                            </CaseExternalLink>
                            <CaseExternalLink href={study.repositoryUrl}>
                                Ver repositório
                            </CaseExternalLink>
                            <Link
                                to="/projetos"
                                className="inline-flex min-h-11 items-center gap-2 border border-graphite px-4 py-2.5 text-xs uppercase tracking-[0.1em] text-ivory transition-colors hover:border-bronze hover:text-champagne"
                            >
                                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                                Projetos
                            </Link>
                        </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-graphite py-3 text-[10px] uppercase tracking-[0.14em] text-steel">
                        {study.technologies.map((technology, index) => (
                            <span key={technology} className="inline-flex items-center gap-5">
                                {index > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-bronze" />}
                                {technology}
                            </span>
                        ))}
                    </div>

                    <div className="mt-7">
                        <ImageFrame
                            src={gtaViVisuals.cover.src}
                            alt={gtaViVisuals.cover.alt}
                            caption={gtaViVisuals.cover.caption}
                            aspectRatio="16 / 8.5"
                            sizes="(max-width: 768px) 100vw, 88vw"
                            loading="eager"
                            fetchPriority="high"
                            fit="cover"
                            placeholderLabel="Frame de apresentação do GTA VI"
                        />
                    </div>

                    <p className="mt-5 max-w-4xl border-l border-bronze/60 pl-4 text-xs leading-6 text-steel">
                        Recriação independente para estudo de front-end, inspirada na linguagem visual da campanha promocional de GTA VI. Não é um projeto oficial nem possui vínculo ou endosso da Rockstar Games.
                    </p>
                </header>
            }
        >
            <article className="mx-auto w-full page-container px-5 pb-16 b-md:px-10 b-md:pb-24">
                <section className="grid items-start gap-8 border-b border-graphite py-12 b-md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] b-md:gap-14 b-md:py-20">
                    <div>
                        <SectionEyebrow>01 / A experiência</SectionEyebrow>
                        <h2 className="max-w-xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            Uma história apresentada em etapas.
                        </h2>
                    </div>
                    <div>
                        <p className="text-sm leading-7 text-steel b-md:text-base">
                            O visitante percorre uma sequência de cenas: abertura, apresentação dos personagens, ambientação em Leonida e encerramento. Em vez de tratar cada bloco como uma página independente, o projeto conecta as seções em uma jornada contínua.
                        </p>
                        <p className="mt-4 text-sm leading-7 text-steel b-md:text-base">
                            O objetivo do estudo foi praticar storytelling visual, composição de imagens e controle de movimento com JavaScript e GSAP.
                        </p>
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="max-w-3xl">
                        <SectionEyebrow>02 / Sequência narrativa</SectionEyebrow>
                        <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            Cada trecho revela uma parte do universo.
                        </h2>
                        <p className="mt-5 max-w-2xl text-sm leading-7 text-steel">
                            O menu permite saltar entre os momentos principais, enquanto o destaque da navegação acompanha a posição atual da timeline.
                        </p>
                    </div>

                    <div className="mt-8 grid gap-3 sm:grid-cols-2 b-md:grid-cols-4">
                        {study.storyBeats.map((step) => (
                            <StoryCard key={step.number} {...step} />
                        ))}
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="grid items-start gap-8 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-14">
                        <div>
                            <SectionEyebrow>03 / Motion design</SectionEyebrow>
                            <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                                O scroll também é um controle.
                            </h2>
                            <p className="mt-5 text-sm leading-7 text-steel">
                                Uma timeline do GSAP organiza as transições. O ScrollTrigger fixa a área principal durante a sequência, e o progresso da rolagem conduz as animações em vez de depender apenas de temporizadores.
                            </p>
                            <div className="mt-6 border-l border-bronze/60 pl-4">
                                <p className="text-[10px] uppercase tracking-[0.16em] text-bronze">Modelo de interação</p>
                                <p className="mt-2 font-mono text-xs leading-6 text-ivory/85">
                                    Scroll → ScrollTrigger → Timeline → Cena
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {study.motionTechniques.map((item) => (
                                <MotionCard key={item.title} {...item} />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="max-w-3xl">
                        <SectionEyebrow>04 / Responsividade</SectionEyebrow>
                        <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            Duas estratégias para a mesma narrativa.
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-steel">
                            O projeto não tenta executar exatamente o mesmo recurso de mídia em todas as telas. A implementação escolhe uma estratégia diferente para reduzir a dependência de vídeo no celular.
                        </p>
                    </div>

                    <div className="mt-8 grid gap-3 b-md:grid-cols-2">
                        <PlatformCard
                            icon={Monitor}
                            number="01"
                            title="Desktop e tablet"
                            description={study.platformStrategies.desktop.description}
                            note={study.platformStrategies.desktop.note}
                            tags={study.platformStrategies.desktop.tags}
                        />
                        <PlatformCard
                            icon={Smartphone}
                            number="02"
                            title="Mobile"
                            description={study.platformStrategies.mobile.description}
                            note={study.platformStrategies.mobile.note}
                            tags={study.platformStrategies.mobile.tags}
                        />
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                        <div className="border border-graphite bg-obsidian p-4">
                            <span className="font-bebas text-3xl text-bronze">{study.mobileAssets.frameCount}</span>
                            <p className="mt-1 text-xs leading-5 text-steel">frames WebP nas quatro sequências mobile</p>
                        </div>
                        <div className="border border-graphite bg-obsidian p-4">
                            <span className="font-bebas text-3xl text-bronze">{study.mobileAssets.frameSizeMiB} MiB</span>
                            <p className="mt-1 text-xs leading-5 text-steel">tamanho somado dos frames no repositório</p>
                        </div>
                        <div className="border border-graphite bg-obsidian p-4">
                            <span className="font-bebas text-3xl text-bronze">~{study.mobileAssets.estimatedInitialMiB} MiB</span>
                            <p className="mt-1 text-xs leading-5 text-steel">frames e imagens estáticas carregados no início, por tamanho dos arquivos</p>
                        </div>
                    </div>
                    <p className="mt-4 text-[11px] leading-5 text-steel">
                        Estimativa calculada a partir dos arquivos versionados; não representa uma medição de tráfego em dispositivo, cache ou rede real.
                    </p>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="max-w-3xl">
                        <SectionEyebrow>05 / Estrutura técnica</SectionEyebrow>
                        <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            Uma experiência estática, conduzida no navegador.
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-steel">
                            O HTML organiza as cenas, o CSS define a composição responsiva e o JavaScript coordena os assets, a navegação e as timelines. GSAP e ScrollTrigger são carregados por CDN. O repositório não apresenta backend ou persistência de dados.
                        </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-2 b-md:flex-row b-md:items-stretch">
                        <ArchitectureNode number="01" title="HTML" detail="Estrutura das seções, navegação e conteúdo." icon={Code2} />
                        <div className="flex items-center justify-center py-1 text-bronze b-md:px-1">
                            <ArrowRight aria-hidden="true" className="hidden h-4 w-4 b-md:block" />
                            <ArrowDown aria-hidden="true" className="h-4 w-4 b-md:hidden" />
                        </div>
                        <ArchitectureNode number="02" title="CSS" detail="Layout, tipografia, camadas e breakpoints." icon={Layers3} />
                        <div className="flex items-center justify-center py-1 text-bronze b-md:px-1">
                            <ArrowRight aria-hidden="true" className="hidden h-4 w-4 b-md:block" />
                            <ArrowDown aria-hidden="true" className="h-4 w-4 b-md:hidden" />
                        </div>
                        <ArchitectureNode number="03" title="JavaScript" detail="Preload, navegação e seleção da estratégia de mídia." icon={Workflow} />
                        <div className="flex items-center justify-center py-1 text-bronze b-md:px-1">
                            <ArrowRight aria-hidden="true" className="hidden h-4 w-4 b-md:block" />
                            <ArrowDown aria-hidden="true" className="h-4 w-4 b-md:hidden" />
                        </div>
                        <ArchitectureNode number="04" title="GSAP + ScrollTrigger" detail="Timeline, scrub, pin e animações coordenadas pelo scroll." icon={Clapperboard} />
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                        {study.assetGroups.map((asset) => (
                            <span key={asset} className="border border-graphite px-3 py-2 text-[10px] uppercase tracking-[0.12em] text-steel">
                                {asset}
                            </span>
                        ))}
                    </div>
                </section>

                <section className="grid items-start gap-8 py-12 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-14 b-md:py-20">
                    <div>
                        <SectionEyebrow>06 / Pontos de evolução</SectionEyebrow>
                        <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            O que o estudo também revelou.
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-steel">
                            A experiência demonstra controle visual, mas ainda há decisões de carregamento e acessibilidade que merecem uma próxima revisão. Os pontos abaixo vêm da leitura do código-fonte; não são resultados de uma auditoria em aparelho.
                        </p>
                    </div>

                    <div>
                        {study.evolutionPoints.map((item) => (
                            <EvolutionCard key={item.number} {...item} />
                        ))}
                    </div>
                </section>

                <section className="border-y border-bronze/40 bg-carbon/35 px-5 py-8 b-md:px-10 b-md:py-10">
                    <div className="flex flex-col gap-5 b-md:flex-row b-md:items-center b-md:justify-between">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-bronze">Projeto de estudo pessoal</p>
                            <h2 className="mt-2 font-space text-2xl font-semibold text-ivory b-md:text-3xl">
                                Explore a experiência original.
                            </h2>
                            <p className="mt-3 max-w-2xl text-xs leading-6 text-steel">
                                {study.scope}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <CaseExternalLink href={study.demoUrl} primary>
                                Abrir demonstração
                            </CaseExternalLink>
                            <CaseExternalLink href={study.repositoryUrl}>
                                Código-fonte
                            </CaseExternalLink>
                        </div>
                    </div>
                </section>
            </article>
        </InteriorPageLayout>
    );
}

export default GtaViCaseStudy;
