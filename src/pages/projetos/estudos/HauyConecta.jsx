import { useEffect } from "react";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    CloudDownload,
    ShieldCheck,
    Users,
    Wifi,
} from "lucide-react";
import { Link } from "react-router-dom";

import InteriorPageLayout from "../../../layouts/InteriorPageLayout";
import ImageFrame from "../../../components/ui/image-frame";
import ImageGallery from "../../../components/ui/image-gallery";
import { hauyConectaCaseStudy as study } from "../data/hauyConectaCase";
import { hauyConectaVisuals } from "../data/hauyConectaVisuals";

const ASSISTANT_FLOW_LABELS = [
    "Pergunta",
    "Busca local",
    "Até 3 tutoriais",
    "Gemini",
    "Resposta",
];

const ACCESSIBILITY_LABELS = [
    "Escala de fonte",
    "Alto contraste",
    "Movimento reduzido",
    "Alvos de toque adaptáveis",
];

function SectionHeading({ eyebrow, title, description }) {
    return (
        <header className="mb-7 max-w-3xl">
            <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-bronze">
                {eyebrow}
            </p>
            <h2 className="font-space text-2xl font-semibold leading-tight tracking-tight text-ivory b-md:text-3xl">
                {title}
            </h2>
            {description && (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-steel">
                    {description}
                </p>
            )}
        </header>
    );
}

function CasePill({ children }) {
    return (
        <span className="inline-flex items-center rounded-full border border-graphite px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-steel">
            {children}
        </span>
    );
}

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

function CaseMetric({ value, label }) {
    return (
        <div className="min-w-0 border-l border-graphite pl-4 b-md:pl-6">
            <p className="font-bebas text-4xl leading-none tracking-wide text-champagne b-md:text-5xl">
                {value}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase leading-5 tracking-[0.1em] text-ivory">
                {label}
            </p>
        </div>
    );
}

function TechnicalDisclosure({ title, children }) {
    return (
        <details className="group border border-graphite bg-carbon/30">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 px-4 py-4 text-sm font-medium text-ivory marker:content-none transition-colors hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-inset b-md:px-6">
                <span>{title}</span>
                <span aria-hidden="true" className="ml-auto text-lg text-bronze">
                    +
                </span>
            </summary>
            <div className="border-t border-graphite px-4 py-5 b-md:px-6">
                {children}
            </div>
        </details>
    );
}

function HauyConectaCaseStudy({
    entranceKey = 0,
    isRouteTransitioning = false,
    onRouteReady,
    onRouteNavigationElementChange,
}) {
    useEffect(() => {
        onRouteReady?.("/projetos/hauy-conecta");
    }, [onRouteReady]);

    return (
        <InteriorPageLayout
            title={study.title}
            description={study.introduction}
            entranceKey={entranceKey}
            isRouteTransitioning={isRouteTransitioning}
            onRouteNavigationElementChange={onRouteNavigationElementChange}
            heroContent={
                <header className="mx-auto w-full page-container px-5 pb-10 pt-8 b-md:px-10 b-md:pb-14 b-md:pt-4">
                    <div data-route-entrance="title" className="max-w-5xl">
                        <div className="mb-4 flex flex-wrap items-center gap-3">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-bronze">
                                Estudo de caso 01 · Educação
                            </span>
                            <span aria-hidden="true" className="h-px w-10 bg-graphite" />
                            <span className="text-[10px] uppercase tracking-[0.16em] text-steel">
                                Projeto em equipe
                            </span>
                        </div>

                        <h1 className="font-bebas text-6xl leading-[0.9] tracking-wide text-ivory b-md:text-8xl c-lg:text-9xl">
                            HAUY <span className="text-bronze">CONECTA</span>
                        </h1>

                        <p data-route-entrance="description" className="mt-4 max-w-2xl font-space text-lg leading-7 text-ivory/80 b-md:text-xl">
                            Central de ajuda digital para a comunidade escolar.
                        </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                        <CasePill>Full-stack</CasePill>
                        <CasePill>PWA</CasePill>
                        <CasePill>IA contextual</CasePill>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <CaseExternalLink href={study.demoUrl} primary>
                            Abrir projeto
                        </CaseExternalLink>
                        <CaseExternalLink href={study.repositoryUrl}>
                            Ver repositório
                        </CaseExternalLink>
                        <Link
                            to="/projetos"
                            className="inline-flex min-h-11 items-center gap-2 px-2 py-2 text-xs uppercase tracking-[0.1em] text-steel transition-colors hover:text-champagne"
                        >
                            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                            Voltar ao catálogo
                        </Link>
                    </div>

                    <div className="mt-8 max-w-5xl">
                        <ImageFrame
                            src={hauyConectaVisuals.cover.src ?? study.coverUrl}
                            alt={hauyConectaVisuals.cover.alt}
                            caption="Página inicial"
                            aspectRatio="16 / 9"
                            sizes="(max-width: 768px) 100vw, (max-width: 1500px) 88vw, 1280px"
                            loading="eager"
                            fetchPriority="high"
                        />
                    </div>
                </header>
            }
        >
            <article className="mx-auto w-full page-container px-5 pb-16 b-md:px-10 b-md:pb-24">
                <section
                    aria-label="Números do projeto"
                    className="border-y border-graphite py-7"
                >
                    <div className="grid grid-cols-3 gap-4 b-md:gap-6">
                        <CaseMetric value={study.research.value} label="Respostas na pesquisa" />
                        <CaseMetric value={study.tutorialCount.value} label="Tutoriais" />
                        <CaseMetric value={study.offlineStrategyCount.value} label="Camadas offline" />
                    </div>
                </section>

                <section className="py-10 b-md:py-14" aria-label="Capturas da experiência do Hauy Conecta">
                    <SectionHeading
                        eyebrow="Demonstração"
                        title="O projeto em uso."
                    />
                    <ImageGallery label="Capturas da experiência do Hauy Conecta" columns={2} className="mt-7">
                        {hauyConectaVisuals.gallery.map((image) => (
                            <ImageFrame
                                key={image.id}
                                src={image.src}
                                alt={image.alt}
                                caption={image.id === "categorias"
                                    ? "Categorias"
                                    : image.id === "tutoriais"
                                        ? "Biblioteca de tutoriais"
                                        : image.id === "tutorial-detalhe"
                                            ? "Tutorial passo a passo"
                                            : image.id === "assistente"
                                                ? "Assistente Hauy"
                                                : "Salvamento offline"}
                                aspectRatio="16 / 10"
                                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 720px"
                                placeholderLabel="Captura aguardando inclusão"
                                className={image.id === "categorias" ? "sm:col-span-2" : ""}
                            />
                        ))}
                    </ImageGallery>
                </section>

                <section className="border-y border-graphite py-10 b-md:py-14">
                    <SectionHeading
                        eyebrow="Como funciona"
                        title="Da dúvida à solução."
                        description="Orientações digitais organizadas para tarefas comuns do cotidiano escolar."
                    />
                    <div className="grid grid-cols-2 gap-5 b-md:grid-cols-4 b-md:gap-6">
                        {study.journey.map((step, index) => (
                            <div key={step.number} className="relative border-t border-graphite pt-4">
                                <span className="font-bebas text-2xl text-bronze">{step.number}</span>
                                <h3 className="mt-2 font-space text-base font-semibold text-ivory b-md:text-lg">
                                    {step.title}
                                </h3>
                                {index < study.journey.length - 1 && (
                                    <ArrowRight
                                        aria-hidden="true"
                                        className="absolute right-0 top-5 hidden h-4 w-4 text-bronze/60 b-md:block"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="py-10 b-md:py-14">
                    <SectionHeading
                        eyebrow="Recursos"
                        title="Uma central. Seis recursos."
                    />
                    <div className="grid gap-px border border-graphite bg-graphite sm:grid-cols-2 c-lg:grid-cols-3">
                        {study.features.map((feature, index) => (
                            <div key={feature.title} className="min-h-36 bg-obsidian p-5 b-md:p-6">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="font-bebas text-xl text-bronze">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className="text-[9px] uppercase tracking-[0.13em] text-steel">
                                        {feature.tag}
                                    </span>
                                </div>
                                <h3 className="mt-5 font-space text-base font-semibold text-ivory">
                                    {feature.title}
                                </h3>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="border-y border-graphite py-10 b-md:py-14">
                    <SectionHeading
                        eyebrow="Por dentro"
                        title="Detalhes técnicos, sem interromper a leitura."
                        description="Abra apenas os tópicos que deseja explorar."
                    />

                    <div className="grid gap-3">
                        <TechnicalDisclosure title="Assistente Hauy · IA contextual">
                            <p className="text-sm leading-6 text-steel">
                                A busca local seleciona tutoriais relevantes antes de enviar contexto ao Gemini. Quando a base não oferece informação suficiente, o assistente deve informar essa limitação.
                            </p>
                            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
                                {ASSISTANT_FLOW_LABELS.map((label, index) => (
                                    <div key={label} className="border-t border-graphite pt-3">
                                        <span className="font-bebas text-xl text-bronze">
                                            0{index + 1}
                                        </span>
                                        <p className="mt-1 text-xs font-medium text-ivory">
                                            {label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-5 text-xs leading-5 text-steel">
                                Até três tutoriais entram no contexto. A chave do Gemini permanece no servidor.
                            </p>
                        </TechnicalDisclosure>

                        <TechnicalDisclosure title="PWA · Disponibilidade offline">
                            <div className="grid gap-4 sm:grid-cols-3">
                                {study.offlineLayers.map((layer, index) => (
                                    <div key={layer.title} className="border-t border-graphite pt-4">
                                        <div className="flex items-center gap-2">
                                            <CloudDownload aria-hidden="true" className="h-4 w-4 text-bronze" />
                                            <span className="font-bebas text-lg text-steel">0{index + 1}</span>
                                        </div>
                                        <h3 className="mt-2 text-sm font-semibold text-ivory">
                                            {layer.title}
                                        </h3>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-5 text-xs leading-5 text-steel">
                                Tutoriais são salvos individualmente no dispositivo. Os pacotes não sincronizam entre aparelhos; vídeos são opcionais.
                            </p>
                            <details className="mt-4 border-t border-graphite pt-3">
                                <summary className="cursor-pointer text-xs font-medium text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze">
                                    Ver detalhes da implementação offline
                                </summary>
                                <ul className="mt-3 grid gap-2">
                                    {study.offlineDetails.map((detail) => (
                                        <li key={detail} className="flex gap-2 text-xs leading-5 text-steel">
                                            <CheckCircle2 aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-bronze" />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        </TechnicalDisclosure>

                        <TechnicalDisclosure title="Acessibilidade e responsividade">
                            <div className="flex flex-wrap gap-2">
                                {ACCESSIBILITY_LABELS.map((label) => (
                                    <CasePill key={label}>{label}</CasePill>
                                ))}
                            </div>
                            <ul className="mt-4 grid gap-2">
                                {study.accessibilityDecisions.map((decision) => (
                                    <li key={decision} className="flex gap-2 text-xs leading-5 text-steel">
                                        <ShieldCheck aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-bronze" />
                                        <span>{decision}</span>
                                    </li>
                                ))}
                            </ul>
                        </TechnicalDisclosure>

                        <TechnicalDisclosure title="Arquitetura e stack">
                            <div className="grid gap-4 sm:grid-cols-2">
                                {study.architecture.map((layer, index) => (
                                    <div key={layer.title} className="border-t border-graphite pt-4">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bebas text-lg text-bronze">0{index + 1}</span>
                                            <h3 className="text-sm font-semibold text-ivory">
                                                {layer.title}
                                            </h3>
                                        </div>
                                        <p className="mt-2 text-xs leading-5 text-steel">
                                            {layer.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {study.technologies.map((technology) => (
                                    <CasePill key={technology}>{technology}</CasePill>
                                ))}
                            </div>
                        </TechnicalDisclosure>
                    </div>
                </section>

                <section className="grid gap-10 py-10 b-md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] b-md:gap-14 b-md:py-14">
                    <div>
                        <SectionHeading
                            eyebrow="Equipe"
                            title="Desenvolvido em equipe."
                        />
                        <div className="flex flex-wrap gap-2">
                            {study.team.map((member) => (
                                <CasePill key={member}>{member}</CasePill>
                            ))}
                        </div>
                        <p className="mt-4 text-xs text-steel">
                            Com acompanhamento de professores.
                        </p>
                    </div>

                    <div>
                        <SectionHeading
                            eyebrow="Contribuições"
                            title="PRs com participação rastreável."
                        />
                        <div className="grid gap-2 sm:grid-cols-2">
                            {study.contributions.map((item) => (
                                <a
                                    key={item.pr}
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex min-h-11 items-center gap-3 border-b border-graphite py-2 text-xs text-ivory transition-colors hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                                >
                                    <span className="font-bebas text-base text-bronze">
                                        #{item.pr}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        {item.title}
                                    </span>
                                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                                </a>
                            ))}
                        </div>
                        <p className="mt-4 text-xs leading-5 text-steel">
                            Os PRs registram contribuições específicas; não atribuem a uma pessoa todo o trabalho da equipe.
                        </p>
                    </div>
                </section>

                <section className="border-y border-graphite py-10 b-md:py-14">
                    <SectionHeading
                        eyebrow="Validação"
                        title="Evidências técnicas."
                        description="Registros consultados em 02/11/2026."
                    />
                    <div className="grid grid-cols-2 gap-4 b-md:grid-cols-4 b-md:gap-6">
                        {[
                            ["11", "Testes de busca"],
                            ["16", "Testes unitários PWA"],
                            ["12", "Testes E2E PWA"],
                            ["24", "Rotas pré-renderizadas"],
                        ].map(([value, label]) => (
                            <div key={label} className="border-l border-graphite pl-4">
                                <p className="font-bebas text-3xl text-champagne b-md:text-4xl">
                                    {value}
                                </p>
                                <p className="mt-2 text-[10px] uppercase leading-4 tracking-[0.08em] text-steel">
                                    {label}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href={study.validation.workflowUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-2 border border-graphite px-3 text-xs text-ivory transition-colors hover:border-bronze hover:text-champagne"
                        >
                            <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-bronze" />
                            Ver CI no GitHub
                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </a>
                        <a
                            href={study.validation.deploymentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-2 border border-graphite px-3 text-xs text-ivory transition-colors hover:border-bronze hover:text-champagne"
                        >
                            <Wifi aria-hidden="true" className="h-4 w-4 text-bronze" />
                            Abrir produção
                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </section>

                <section className="py-10 b-md:py-14">
                    <SectionHeading
                        eyebrow="Escopo e limites"
                        title="O que os resultados não significam."
                        description="Projeto acadêmico em equipe. A pesquisa inicial orientou os tutoriais, mas não mede adoção nem impacto na aprendizagem."
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                        <p className="border-l border-graphite pl-4 text-sm leading-6 text-steel">
                            O Assistente depende de internet e da disponibilidade do Gemini.
                        </p>
                        <p className="border-l border-graphite pl-4 text-sm leading-6 text-steel">
                            Os pacotes offline ficam no dispositivo e dependem do armazenamento do navegador.
                        </p>
                    </div>
                    <details className="mt-5 border border-graphite bg-carbon/30">
                        <summary className="cursor-pointer px-4 py-4 text-xs font-medium text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze">
                            Consultar todas as limitações técnicas
                        </summary>
                        <ul className="grid gap-3 border-t border-graphite px-4 py-5 b-md:grid-cols-2 b-md:px-6">
                            {study.limitations.map((limitation) => (
                                <li key={limitation} className="flex gap-2 text-xs leading-5 text-steel">
                                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                                    <span>{limitation}</span>
                                </li>
                            ))}
                        </ul>
                    </details>
                </section>

                <section className="border-y border-bronze/40 bg-carbon/40 px-5 py-8 b-md:px-10 b-md:py-10">
                    <div className="flex flex-col gap-5 b-md:flex-row b-md:items-center b-md:justify-between">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-bronze">
                                Explore o projeto
                            </p>
                            <h2 className="mt-2 font-space text-2xl font-semibold text-ivory b-md:text-3xl">
                                Conheça o Hauy Conecta.
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <CaseExternalLink href={study.demoUrl} primary>
                                Abrir projeto
                            </CaseExternalLink>
                            <CaseExternalLink href={study.repositoryUrl}>
                                GitHub
                            </CaseExternalLink>
                        </div>
                    </div>
                </section>
            </article>
        </InteriorPageLayout>
    );
}

export default HauyConectaCaseStudy;
