import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import InteriorPageLayout from "../../../layouts/InteriorPageLayout";
import ImageFrame from "../../../components/ui/image-frame";
import ImageGallery from "../../../components/ui/image-gallery";
import { hauyConectaCaseStudy as study } from "../data/hauyConectaCase";
import { hauyConectaVisuals } from "../data/hauyConectaVisuals";

const JOURNEY_STEPS = [
    { number: "01", title: "Pesquisar", detail: "Descreva o que precisa fazer." },
    { number: "02", title: "Encontrar", detail: "Veja conteúdos relacionados." },
    { number: "03", title: "Aprender", detail: "Acompanhe as etapas e exemplos." },
    { number: "04", title: "Resolver", detail: "Coloque a orientação em prática." },
];

const FEATURE_ITEMS = [
    {
        number: "01",
        title: "Tutoriais passo a passo",
        description: "Orientações divididas em etapas, com exemplos visuais.",
    },
    {
        number: "02",
        title: "Busca de conteúdo",
        description: "Encontra orientações usando termos do cotidiano.",
    },
    {
        number: "03",
        title: "Assistente Hauy",
        description: "Consulta tutoriais relacionados antes de responder.",
    },
    {
        number: "04",
        title: "Envio de dúvidas",
        description: "Permite sugerir temas para novos conteúdos.",
    },
    {
        number: "05",
        title: "Acessibilidade",
        description: "Preferências de leitura e navegação adaptável.",
    },
    {
        number: "06",
        title: "Ferramentas externas",
        description: "Atalhos para serviços de apoio digital.",
    },
];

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

function StorySection({
    number,
    eyebrow,
    title,
    description,
    image,
    imageAlt,
    caption,
    reverse = false,
    children,
}) {
    return (
        <section className="grid items-center gap-7 border-b border-graphite py-12 b-md:grid-cols-2 b-md:gap-14 b-md:py-20">
            <div className={reverse ? "b-md:order-2" : "b-md:order-1"}>
                <SectionEyebrow>{number} / {eyebrow}</SectionEyebrow>
                <h2 className="max-w-xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                    {title}
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-steel b-md:text-base">
                    {description}
                </p>
                {children}
            </div>

            <div className={reverse ? "b-md:order-1" : "b-md:order-2"}>
                <ImageFrame
                    src={image}
                    alt={imageAlt}
                    caption={caption}
                    aspectRatio="16 / 11"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    placeholderLabel="Captura real será adicionada"
                    className="h-full"
                />
            </div>
        </section>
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
                <header className="mx-auto w-full page-container px-5 pb-12 pt-8 b-md:px-10 b-md:pb-16 b-md:pt-4">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-bronze">
                            Estudo de caso · Educação
                        </span>
                        <span aria-hidden="true" className="h-px w-10 bg-graphite" />
                        <span className="text-[10px] uppercase tracking-[0.16em] text-steel">
                            Projeto acadêmico em equipe
                        </span>
                    </div>

                    <div className="grid items-end gap-6 b-md:grid-cols-[minmax(0,1fr)_auto] b-md:gap-10">
                        <div data-route-entrance="title" className="max-w-5xl">
                            <h1 className="font-bebas text-6xl leading-[0.88] tracking-wide text-ivory b-md:text-8xl c-lg:text-9xl">
                                HAUY <span className="text-bronze">CONECTA</span>
                            </h1>
                            <p
                                data-route-entrance="description"
                                className="mt-5 max-w-2xl font-space text-base leading-7 text-ivory/80 b-md:text-xl"
                            >
                                Uma central de ajuda digital que transforma dúvidas comuns da escola em orientações simples e acessíveis.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 b-md:justify-end">
                            <CaseExternalLink href={study.demoUrl} primary>
                                Abrir projeto
                            </CaseExternalLink>
                            <CaseExternalLink href={study.repositoryUrl}>
                                GitHub
                            </CaseExternalLink>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-graphite py-3 text-[10px] uppercase tracking-[0.14em] text-steel">
                        <span>Full-stack</span>
                        <span aria-hidden="true" className="size-1 rounded-full bg-bronze" />
                        <span>PWA</span>
                        <span aria-hidden="true" className="size-1 rounded-full bg-bronze" />
                        <span>Assistente com IA</span>
                    </div>

                    <div className="mt-7">
                        <ImageFrame
                            src={hauyConectaVisuals.cover.src ?? study.coverUrl}
                            alt={hauyConectaVisuals.cover.alt}
                            caption="A página inicial da Central de Ajuda Digital."
                            aspectRatio="16 / 8.5"
                            sizes="(max-width: 768px) 100vw, 88vw"
                            loading="eager"
                            fetchPriority="high"
                            fit="contain"
                            placeholderLabel="Imagem de apresentação do projeto"
                            className="w-full"
                        />
                    </div>
                </header>
            }
        >
            <article className="mx-auto w-full page-container px-5 pb-16 b-md:px-10 b-md:pb-24">
                <StorySection
                    number="01"
                    eyebrow="O motivo"
                    title="Por que ele foi criado?"
                    description="Na rotina escolar, tarefas como formatar um trabalho, compartilhar um arquivo ou criar uma planilha podem virar obstáculos quando falta uma orientação clara. O Hauy Conecta nasceu para reunir essa ajuda em um só lugar."
                    image={hauyConectaVisuals.gallery.find((item) => item.id === "categorias")?.src}
                    imageAlt="Categorias de conteúdo disponíveis na Central de Ajuda Digital."
                    caption="Conteúdos organizados por temas do cotidiano escolar."
                />

                <StorySection
                    number="02"
                    eyebrow="A experiência"
                    title="Da dúvida à solução."
                    description="A pessoa pesquisa pelo que precisa fazer, encontra uma orientação e acompanha o tutorial no próprio ritmo."
                    image={hauyConectaVisuals.gallery.find((item) => item.id === "tutorial-detalhe")?.src}
                    imageAlt="Tutorial aberto com instruções e etapas para acompanhar."
                    caption="Instruções organizadas para acompanhar uma tarefa passo a passo."
                    reverse
                >
                    <ol className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5">
                        {JOURNEY_STEPS.map((step) => (
                            <li key={step.number} className="border-t border-graphite pt-3">
                                <span className="font-bebas text-xl text-bronze">
                                    {step.number}
                                </span>
                                <h3 className="mt-1 font-space text-sm font-semibold text-ivory">
                                    {step.title}
                                </h3>
                                <p className="mt-1 text-xs leading-5 text-steel">
                                    {step.detail}
                                </p>
                            </li>
                        ))}
                    </ol>
                </StorySection>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="grid gap-8 b-md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] b-md:gap-14">
                        <div>
                            <SectionEyebrow>03 / O que você encontra</SectionEyebrow>
                            <h2 className="max-w-lg font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                                Uma central. Seis recursos.
                            </h2>
                            <p className="mt-5 max-w-md text-sm leading-7 text-steel">
                                O portal reúne caminhos diferentes para encontrar ajuda, aprender e sugerir novos conteúdos.
                            </p>

                            <ol className="mt-7 grid gap-0">
                                {FEATURE_ITEMS.map((feature) => (
                                    <li
                                        key={feature.number}
                                        className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 border-t border-graphite py-4"
                                    >
                                        <span className="font-bebas text-xl text-bronze">
                                            {feature.number}
                                        </span>
                                        <div>
                                            <h3 className="font-space text-sm font-semibold text-ivory">
                                                {feature.title}
                                            </h3>
                                            <p className="mt-1 text-xs leading-5 text-steel">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="min-w-0">
                            <ImageGallery
                                label="Exemplos de recursos do Hauy Conecta"
                                columns={2}
                                className="gap-4"
                            >
                                <ImageFrame
                                    src={hauyConectaVisuals.gallery.find((item) => item.id === "tutoriais")?.src}
                                    alt="Biblioteca de tutoriais disponíveis no portal."
                                    caption="Biblioteca de tutoriais"
                                    aspectRatio="16 / 11"
                                    sizes="(max-width: 768px) 50vw, 28vw"
                                    placeholderLabel="Captura da biblioteca"
                                    className="col-span-2"
                                />
                                <ImageFrame
                                    src={hauyConectaVisuals.gallery.find((item) => item.id === "assistente")?.src}
                                    alt="Assistente Hauy com orientações relacionadas aos tutoriais."
                                    caption="Assistente Hauy"
                                    aspectRatio="4 / 5"
                                    sizes="(max-width: 768px) 45vw, 20vw"
                                    placeholderLabel="Captura do assistente"
                                />
                                <ImageFrame
                                    src={hauyConectaVisuals.gallery.find((item) => item.id === "offline")?.src}
                                    alt="Tutorial salvo para consulta sem conexão."
                                    caption="Acesso offline"
                                    aspectRatio="4 / 5"
                                    sizes="(max-width: 768px) 45vw, 20vw"
                                    placeholderLabel="Captura do recurso offline"
                                />
                            </ImageGallery>
                        </div>
                    </div>
                </section>

                <section className="grid gap-7 py-12 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-14 b-md:py-20">
                    <div>
                        <SectionEyebrow>04 / Transparência</SectionEyebrow>
                        <h2 className="max-w-xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            O que os resultados não significam.
                        </h2>
                    </div>

                    <div className="space-y-5">
                        <p className="text-sm leading-7 text-steel b-md:text-base">
                            O projeto é acadêmico e foi desenvolvido em equipe. As 19 respostas da pesquisa inicial ajudaram a priorizar os conteúdos, mas não comprovam adoção em escala nem impacto na aprendizagem.
                        </p>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <p className="border-l border-graphite pl-4 text-sm leading-6 text-ivory/80">
                                O Assistente depende de conexão com a internet e da disponibilidade do Gemini.
                            </p>
                            <p className="border-l border-graphite pl-4 text-sm leading-6 text-ivory/80">
                                Os tutoriais salvos offline ficam no dispositivo e dependem do armazenamento disponível no navegador.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="border-y border-bronze/40 bg-carbon/40 px-5 py-8 b-md:px-10 b-md:py-10">
                    <div className="flex flex-col gap-5 b-md:flex-row b-md:items-center b-md:justify-between">
                        <div>
                            <SectionEyebrow>Conheça a solução</SectionEyebrow>
                            <h2 className="font-space text-2xl font-semibold text-ivory b-md:text-3xl">
                                Explore o Hauy Conecta.
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <CaseExternalLink href={study.demoUrl} primary>
                                Abrir projeto
                            </CaseExternalLink>
                            <CaseExternalLink href={study.repositoryUrl}>
                                Ver código
                            </CaseExternalLink>
                            <Link
                                to="/projetos"
                                className="inline-flex min-h-11 items-center gap-2 px-2 py-2 text-xs uppercase tracking-[0.1em] text-steel transition-colors hover:text-champagne"
                            >
                                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                                Projetos
                            </Link>
                        </div>
                    </div>
                </section>
            </article>
        </InteriorPageLayout>
    );
}

export default HauyConectaCaseStudy;
