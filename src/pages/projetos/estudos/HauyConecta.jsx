import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { AppWindow, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Bot, Cloud, Database, FileCode2, HardDrive, Layers3, MessageSquare, Play, Search, Server, ShieldCheck, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

import InteriorPageLayout from "../../../layouts/InteriorPageLayout";
import VideoFrame from "../../../components/ui/video-frame";
import { hauyConectaCaseStudy as study } from "../data/hauyConectaCase";
import { hauyConectaVisuals } from "../data/hauyConectaVisuals";

const JOURNEY_STEPS = [
    {
        number: "01",
        title: "Pesquisar",
        detail: "Descreva a tarefa com suas palavras.",
    },
    {
        number: "02",
        title: "Encontrar",
        detail: "Localize um conteúdo relacionado.",
    },
    {
        number: "03",
        title: "Aprender",
        detail: "Acompanhe as etapas e os exemplos.",
    },
    {
        number: "04",
        title: "Resolver",
        detail: "Coloque a orientação em prática.",
    },
];

const VIDEO_DEMONSTRATIONS = [
    {
        id: "assistant",
        src: hauyConectaVisuals.videos.assistant,
        poster:
            hauyConectaVisuals.gallery.find((item) => item.id === "assistente")?.src ??
            hauyConectaVisuals.videos.assistantPoster,
        alt: "Demonstração do Assistente Hauy recebendo uma pergunta e apresentando tutoriais relacionados.",
        title: "Orientação com contexto",
        description:
            "O Assistente consulta a base de tutoriais e usa conteúdos relacionados como contexto para responder.",
        placeholderLabel: "Vídeo do assistente será adicionado",
    },
    {
        id: "offline",
        src: hauyConectaVisuals.videos.offline,
        poster:
            hauyConectaVisuals.gallery.find((item) => item.id === "offline")?.src ??
            hauyConectaVisuals.videos.offlinePoster,
        alt: "Demonstração de um tutorial salvo e consultado sem conexão com a internet.",
        title: "Continuidade sem conexão",
        description:
            "A pessoa pode salvar tutoriais específicos no dispositivo para consultar os recursos disponíveis offline.",
        placeholderLabel: "Vídeo do acesso offline será adicionado",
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


function ArchitectureNode({ icon: Icon, eyebrow, title, description, badges = [] }) {
    return (
        <article
            data-architecture-node
            className="rounded-xl border border-graphite bg-[#11100f]/95 p-4 shadow-[0_12px_34px_rgba(0,0,0,0.22)] transition-colors duration-300 hover:border-bronze/60 b-md:p-5"
        >
            <div className="flex items-center justify-between gap-3">
                <span className="text-[9px] font-medium uppercase tracking-[0.17em] text-bronze">
                    {eyebrow}
                </span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-bronze/25 bg-bronze/[0.08] text-champagne">
                    <Icon aria-hidden="true" className="size-4" />
                </span>
            </div>

            <h3 className="mt-3 font-space text-base font-semibold text-ivory b-md:text-lg">
                {title}
            </h3>
            <p className="mt-2 text-xs leading-5 text-steel b-md:text-[13px] b-md:leading-6">
                {description}
            </p>

            {badges.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                    {badges.map((badge) => (
                        <span
                            key={badge}
                            className="rounded-md border border-graphite bg-carbon/90 px-2 py-1 font-mono text-[9px] text-steel"
                        >
                            {badge}
                        </span>
                    ))}
                </div>
            )}
        </article>
    );
}

function ArchitectureFlowStep({ number, icon: Icon, code, title, detail }) {
    return (
        <div
            data-architecture-node
            className="rounded-lg border border-graphite/90 bg-[#0d0d0d]/90 p-3 transition-colors duration-300 hover:border-bronze/50"
        >
            <div className="flex items-start gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-carbon text-champagne">
                    <Icon aria-hidden="true" className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-bebas text-base leading-none text-bronze">
                            {number}
                        </span>
                        {code && (
                            <code className="break-all text-[9px] text-steel">
                                {code}
                            </code>
                        )}
                    </div>
                    <h4 className="mt-1.5 font-space text-sm font-semibold text-ivory">
                        {title}
                    </h4>
                    <p className="mt-1 text-[11px] leading-5 text-steel">
                        {detail}
                    </p>
                </div>
            </div>
        </div>
    );
}

function ArchitectureFlowConnector() {
    return (
        <div
            aria-hidden="true"
            className="flex h-5 items-center justify-center text-bronze/75"
        >
            <span className="h-3 w-px bg-gradient-to-b from-bronze/70 to-graphite" />
            <ArrowDown className="ml-[-6px] size-3.5 translate-y-1" />
        </div>
    );
}

function ArchitectureDiagram() {
    const diagramRef = useRef(null);

    useLayoutEffect(() => {
        const diagram = diagramRef.current;

        if (
            !diagram ||
            typeof IntersectionObserver === "undefined" ||
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ) {
            return undefined;
        }

        const nodes = Array.from(
            diagram.querySelectorAll("[data-architecture-node]"),
        );
        const edges = Array.from(
            diagram.querySelectorAll("path[data-architecture-edge]"),
        );

        let timeline;

        const context = gsap.context(() => {
            gsap.set(nodes, { autoAlpha: 0, y: 12 });

            edges.forEach((edge) => {
                const length = edge.getTotalLength();
                gsap.set(edge, {
                    strokeDasharray: length,
                    strokeDashoffset: length,
                });
            });

            timeline = gsap.timeline({ paused: true });
            timeline
                .to(edges, {
                    strokeDashoffset: 0,
                    duration: 0.75,
                    stagger: 0.12,
                    ease: "power2.out",
                })
                .to(
                    nodes,
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.42,
                        stagger: 0.055,
                        ease: "power2.out",
                    },
                    "-=0.3",
                );
        }, diagram);

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                observer.disconnect();
                timeline?.play(0);
            },
            { threshold: 0.08 },
        );

        observer.observe(diagram);

        return () => {
            observer.disconnect();
            context.revert();
        };
    }, []);

    const deliverySteps = [
        {
            number: "01",
            icon: Workflow,
            title: "GitHub Actions",
            detail: "Orquestra a geração do site.",
        },
        {
            number: "02",
            icon: Layers3,
            title: "Build Vite",
            detail: "Gera os arquivos e metadados.",
        },
        {
            number: "03",
            icon: FileCode2,
            title: "Pré-render",
            detail: "Astratra gera as páginas HTML.",
        },
        {
            number: "04",
            icon: HardDrive,
            title: "Artefato dist/",
            detail: "Reúne o site pronto para publicar.",
        },
        {
            number: "05",
            icon: Cloud,
            title: "Vercel",
            detail: "Entrega o site e executa as APIs.",
        },
    ];

    return (
        <section
            aria-labelledby="hauy-architecture-title"
            className="border-b border-graphite py-12 b-md:py-20"
        >
            <div className="flex flex-col gap-4 b-md:flex-row b-md:items-end b-md:justify-between">
                <div>
                    <SectionEyebrow>03 / Arquitetura</SectionEyebrow>
                    <h2
                        id="hauy-architecture-title"
                        className="max-w-2xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl"
                    >
                        Uma interface. Diferentes fluxos trabalhando juntos.
                    </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-steel">
                    O mapa separa o que acontece no navegador, os serviços externos,
                    a experiência offline e a publicação do projeto.
                </p>
            </div>

            <figure
                ref={diagramRef}
                className="relative mt-9 overflow-hidden rounded-2xl border border-graphite bg-[#0b0b0b] shadow-[0_22px_70px_rgba(0,0,0,0.2)]"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        backgroundImage:
                            "radial-gradient(rgba(216,194,170,0.12) 0.8px, transparent 0.8px)",
                        backgroundSize: "18px 18px",
                    }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(168,120,82,0.12),transparent_48%)]"
                />

                <div className="relative p-4 sm:p-6 b-md:p-8">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[9px] uppercase tracking-[0.18em] text-bronze">
                            Runtime / visão de execução
                        </span>
                        <span className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-steel">
                            <span className="size-1.5 rounded-full bg-bronze" />
                            Fluxos da aplicação
                        </span>
                    </div>

                    <div className="mx-auto max-w-lg">
                        <ArchitectureNode
                            icon={AppWindow}
                            eyebrow="01 / Navegador"
                            title="Interface do Hauy Conecta"
                            description="React 19 e React Router organizam as páginas, os tutoriais e as interações que iniciam os fluxos."
                            badges={["JavaScript / JSX", "React Router 7", "Vite"]}
                        />
                    </div>

                    <div
                        aria-hidden="true"
                        className="mx-auto flex h-8 justify-center b-md:hidden"
                    >
                        <span className="w-px bg-gradient-to-b from-bronze/70 to-graphite" />
                    </div>

                    <svg
                        aria-hidden="true"
                        className="hidden h-[84px] w-full overflow-visible b-md:block"
                        viewBox="0 0 1000 84"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <marker
                                id="hauy-architecture-arrow"
                                markerWidth="7"
                                markerHeight="7"
                                refX="5"
                                refY="3.5"
                                orient="auto"
                            >
                                <path d="M0 0L7 3.5L0 7Z" fill="#C49A78" />
                            </marker>
                        </defs>
                        <path
                            data-architecture-edge
                            d="M500 0V18H166.7V80"
                            fill="none"
                            stroke="#C49A78"
                            strokeOpacity="0.72"
                            strokeWidth="1.5"
                            markerEnd="url(#hauy-architecture-arrow)"
                        />
                        <path
                            data-architecture-edge
                            d="M500 0V80"
                            fill="none"
                            stroke="#C49A78"
                            strokeOpacity="0.72"
                            strokeWidth="1.5"
                            markerEnd="url(#hauy-architecture-arrow)"
                        />
                        <path
                            data-architecture-edge
                            d="M500 18H833.3V80"
                            fill="none"
                            stroke="#C49A78"
                            strokeOpacity="0.72"
                            strokeWidth="1.5"
                            markerEnd="url(#hauy-architecture-arrow)"
                        />
                    </svg>

                    <div className="grid gap-3 b-md:grid-cols-3 b-md:gap-4">
                        <div className="rounded-xl border border-graphite/90 bg-carbon/55 p-3.5 sm:p-4">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <span className="text-[9px] uppercase tracking-[0.15em] text-bronze">
                                    02 / Conteúdo local
                                </span>
                                <Database aria-hidden="true" className="size-4 text-steel" />
                            </div>
                            <ArchitectureFlowStep
                                number="01"
                                icon={FileCode2}
                                code="src/data/*.js"
                                title="Dados versionados"
                                detail="Tutoriais, categorias, FAQ e ferramentas ficam em módulos JavaScript do próprio projeto."
                            />
                            <ArchitectureFlowConnector />
                            <ArchitectureFlowStep
                                number="02"
                                icon={Search}
                                code="src/lib/searchTutorials.js"
                                title="Busca compartilhada"
                                detail="Normaliza termos e calcula relevância para encontrar conteúdos relacionados."
                            />
                        </div>

                        <div className="rounded-xl border border-graphite/90 bg-carbon/55 p-3.5 sm:p-4">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <span className="text-[9px] uppercase tracking-[0.15em] text-bronze">
                                    03 / Assistente
                                </span>
                                <Bot aria-hidden="true" className="size-4 text-steel" />
                            </div>
                            <ArchitectureFlowStep
                                number="01"
                                icon={Server}
                                code="POST /api/assistant"
                                title="Função serverless"
                                detail="Recebe a pergunta e prepara a consulta no servidor."
                            />
                            <ArchitectureFlowConnector />
                            <ArchitectureFlowStep
                                number="02"
                                icon={Search}
                                code="searchTutorialsWithRelevance()"
                                title="Contexto dos tutoriais"
                                detail="Usa a base local e a busca compartilhada para selecionar conteúdos relacionados."
                            />
                            <ArchitectureFlowConnector />
                            <ArchitectureFlowStep
                                number="03"
                                icon={Cloud}
                                code="@google/genai"
                                title="Gemini"
                                detail="Recebe a pergunta com contexto e devolve a resposta para a interface."
                            />
                        </div>

                        <div className="rounded-xl border border-graphite/90 bg-carbon/55 p-3.5 sm:p-4">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <span className="text-[9px] uppercase tracking-[0.15em] text-bronze">
                                    04 / Envio de dúvidas
                                </span>
                                <MessageSquare aria-hidden="true" className="size-4 text-steel" />
                            </div>
                            <ArchitectureFlowStep
                                number="01"
                                icon={Server}
                                code="POST /api/support"
                                title="Função serverless"
                                detail="Recebe a dúvida enviada pelo formulário do portal."
                            />
                            <ArchitectureFlowConnector />
                            <ArchitectureFlowStep
                                number="02"
                                icon={ShieldCheck}
                                code="questionSchema · Zod"
                                title="Validação"
                                detail="Verifica o formato e os limites da entrada antes do encaminhamento."
                            />
                            <ArchitectureFlowConnector />
                            <ArchitectureFlowStep
                                number="03"
                                icon={Workflow}
                                code="Google Apps Script"
                                title="Automação externa"
                                detail="Recebe a solicitação e executa o fluxo de registro."
                            />
                            <ArchitectureFlowConnector />
                            <ArchitectureFlowStep
                                number="04"
                                icon={Database}
                                code="Google Sheets"
                                title="Registro da dúvida"
                                detail="Armazena os dados encaminhados pela automação."
                            />
                        </div>
                    </div>

                    <div className="mt-7 border-t border-graphite/80 pt-6">
                        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <span className="text-[9px] uppercase tracking-[0.17em] text-bronze">
                                    05 / Camada paralela
                                </span>
                                <h3 className="mt-1 font-space text-lg font-semibold text-ivory">
                                    PWA e continuidade no dispositivo
                                </h3>
                            </div>
                            <p className="max-w-md text-xs leading-5 text-steel">
                                O Service Worker administra recursos locais sem substituir
                                os serviços de internet.
                            </p>
                        </div>

                        <div className="mx-auto max-w-md">
                            <ArchitectureNode
                                icon={Workflow}
                                eyebrow="Service Worker + Workbox"
                                title="Controle de recursos offline"
                                description="Pré-carrega o app shell e coordena o cache de imagens e os pacotes de tutoriais escolhidos pela pessoa."
                                badges={["Precache", "Runtime cache", "Pacotes sob demanda"]}
                            />
                        </div>

                        <div
                            aria-hidden="true"
                            className="mx-auto flex h-7 justify-center b-md:hidden"
                        >
                            <span className="w-px bg-gradient-to-b from-bronze/70 to-graphite" />
                        </div>

                        <svg
                            aria-hidden="true"
                            className="hidden h-[64px] w-full b-md:block"
                            viewBox="0 0 1000 64"
                            preserveAspectRatio="none"
                        >
                            <defs>
                                <marker
                                    id="hauy-pwa-arrow"
                                    markerWidth="7"
                                    markerHeight="7"
                                    refX="5"
                                    refY="3.5"
                                    orient="auto"
                                >
                                    <path d="M0 0L7 3.5L0 7Z" fill="#C49A78" />
                                </marker>
                            </defs>
                            <path
                                data-architecture-edge
                                d="M500 0V14H250V60"
                                fill="none"
                                stroke="#C49A78"
                                strokeOpacity="0.65"
                                strokeWidth="1.5"
                                markerEnd="url(#hauy-pwa-arrow)"
                            />
                            <path
                                data-architecture-edge
                                d="M500 14H750V60"
                                fill="none"
                                stroke="#C49A78"
                                strokeOpacity="0.65"
                                strokeWidth="1.5"
                                markerEnd="url(#hauy-pwa-arrow)"
                            />
                        </svg>

                        <div className="grid gap-3 b-md:grid-cols-2 b-md:gap-4">
                            <ArchitectureNode
                                icon={HardDrive}
                                eyebrow="Armazenamento de recursos"
                                title="Cache Storage"
                                description="Guarda os arquivos do app shell, imagens acessadas e os recursos dos tutoriais incluídos em pacotes offline."
                                badges={["HTML · JS · CSS", "Imagens", "Mídia opcional"]}
                            />
                            <ArchitectureNode
                                icon={Database}
                                eyebrow="Metadados locais"
                                title="IndexedDB"
                                description="Mantém os metadados dos pacotes de tutoriais salvos; não funciona como banco central do catálogo."
                                badges={["Pacotes offline", "No dispositivo"]}
                            />
                        </div>

                        <div className="mt-4 flex items-start gap-3 rounded-lg border border-bronze/25 bg-bronze/[0.06] p-3.5">
                            <Cloud aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-champagne" />
                            <p className="text-[11px] leading-5 text-steel">
                                <strong className="font-medium text-ivory">Limite importante:</strong>{" "}
                                tutoriais previamente disponibilizados e recursos em cache podem
                                continuar acessíveis offline. O Assistente depende da API Gemini e
                                o envio de dúvidas depende do serviço externo; ambos precisam de internet.
                            </p>
                        </div>
                    </div>

                    <div className="mt-7 border-t border-graphite/80 pt-6">
                        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <span className="text-[9px] uppercase tracking-[0.17em] text-bronze">
                                    06 / Build e publicação
                                </span>
                                <h3 className="mt-1 font-space text-lg font-semibold text-ivory">
                                    Do código ao site publicado
                                </h3>
                            </div>
                            <p className="max-w-md text-xs leading-5 text-steel">
                                Este fluxo acontece antes da entrega ao visitante, separado da execução no navegador.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 b-md:flex-row b-md:items-stretch">
                            {deliverySteps.map((step, index) => (
                                <Fragment key={step.number}>
                                    <div
                                        data-architecture-node
                                        className="min-w-0 flex-1 rounded-lg border border-graphite bg-carbon/55 p-3"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="font-bebas text-lg leading-none text-bronze">
                                                {step.number}
                                            </span>
                                            <step.icon
                                                aria-hidden="true"
                                                className="size-4 text-steel"
                                            />
                                        </div>
                                        <h4 className="mt-3 font-space text-xs font-semibold text-ivory">
                                            {step.title}
                                        </h4>
                                        <p className="mt-1 text-[10px] leading-5 text-steel">
                                            {step.detail}
                                        </p>
                                    </div>

                                    {index < deliverySteps.length - 1 && (
                                        <div
                                            aria-hidden="true"
                                            className="flex h-5 shrink-0 items-center justify-center text-bronze/75 b-md:h-auto b-md:w-4"
                                        >
                                            <ArrowDown className="size-3.5 b-md:hidden" />
                                            <ArrowRight className="hidden size-3.5 b-md:block" />
                                        </div>
                                    )}
                                </Fragment>
                            ))}
                        </div>
                    </div>

                    <figcaption className="mt-6 border-t border-graphite/70 pt-4 text-[10px] leading-5 text-steel">
                        Mapa baseado na estrutura atual do repositório Hauy Conecta. O catálogo
                        principal é versionado em arquivos JavaScript; não há banco de dados
                        central representado neste fluxo.
                    </figcaption>
                </div>
            </figure>
        </section>
    );
}

function JourneyFan({ steps }) {
    const deckRef = useRef(null);

    useLayoutEffect(() => {
        const deck = deckRef.current;
        const cards = Array.from(
            deck?.querySelectorAll("[data-journey-card]") ?? [],
        );

        if (
            !deck ||
            cards.length < 2 ||
            typeof IntersectionObserver === "undefined" ||
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ) {
            return undefined;
        }

        let hasPlayed = false;
        let timeline = null;
        let positionCardsAsStack = null;

        const context = gsap.context(() => {
            positionCardsAsStack = () => {
                // Remove a pilha anterior antes de medir as posições reais do grid.
                gsap.set(cards, {
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    zIndex: "auto",
                });

                const firstCard = cards[0].getBoundingClientRect();

                cards.forEach((card, index) => {
                    const cardRect = card.getBoundingClientRect();

                    gsap.set(card, {
                        x: firstCard.left - cardRect.left,
                        y: firstCard.top - cardRect.top,
                        scale: index === 0 ? 1 : 0.985,
                        rotation: 0,
                        zIndex: cards.length - index,
                    });
                });
            };

            positionCardsAsStack();

            const fanRotations = window.matchMedia("(min-width: 768px)").matches
                ? [-3.5, -1.5, 1.5, 3.5]
                : [-1.5, -0.5, 0.5, 1.5];

            timeline = gsap.timeline({
                paused: true,
                defaults: { ease: "power3.out" },
                onComplete: () => {
                    // Mantém apenas a inclinação final e remove os deslocamentos da pilha.
                    gsap.set(cards, {
                        x: 0,
                        y: 0,
                        scale: 1,
                        zIndex: "auto",
                    });
                },
            });

            timeline.to(
                cards[0],
                {
                    rotation: fanRotations[0],
                    duration: 0.65,
                },
                0.08,
            );

            timeline.to(
                cards.slice(1),
                {
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotation: (index) => fanRotations[index + 1],
                    duration: 0.72,
                    ease: "back.out(1.15)",
                    stagger: 0.17,
                },
                0.18,
            );
        }, deck);

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting || entry.intersectionRatio < 0.3) {
                    return;
                }

                hasPlayed = true;
                observer.disconnect();
                timeline?.play(0);
            },
            { threshold: [0, 0.3] },
        );

        const handleResize = () => {
            if (!hasPlayed && positionCardsAsStack) {
                // Recalcula a pilha se a viewport mudar antes da animação.
                context.add(positionCardsAsStack)();
            }
        };

        observer.observe(deck);
        window.addEventListener("resize", handleResize);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", handleResize);
            context.revert();
        };
    }, [steps.length]);

    return (
        <ol
            ref={deckRef}
            aria-label="Etapas da jornada no Hauy Conecta"
            className="relative isolate grid grid-cols-2 mt-18 gap-3 b-md:grid-cols-4 b-md:gap-4"
        >
            {steps.map((step) => (
                <li
                    key={step.number}
                    data-journey-card
                    className="relative min-w-0"
                >
                    <article className="relative flex h-full min-h-[178px] flex-col overflow-hidden rounded-xl border border-graphite bg-carbon p-4 shadow-[0_14px_40px_rgba(0,0,0,0.18)] b-md:min-h-[224px] b-md:p-5">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-steel">
                                Etapa
                            </span>
                            <span className="font-bebas text-2xl leading-none text-bronze b-md:text-3xl">
                                {step.number}
                            </span>
                        </div>

                        <div className="mt-auto pt-7">
                            <span
                                aria-hidden="true"
                                className="mb-3 block h-px w-9 bg-bronze/70"
                            />
                            <h3 className="font-space text-base font-semibold text-ivory b-md:text-xl">
                                {step.title}
                            </h3>
                            <p className="mt-2 max-w-[24ch] text-xs leading-5 text-steel b-md:text-sm b-md:leading-6">
                                {step.detail}
                            </p>
                        </div>

                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-10 -right-5 font-bebas text-[112px] leading-none text-ivory/[0.025]"
                        >
                            {step.number}
                        </span>
                    </article>
                </li>
            ))}
        </ol>
    );
}

function InteractiveVideoShowcase() {
    const videosRef = useRef(null);
    const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
    const [playbackRequest, setPlaybackRequest] = useState(0);
    const [isShowcaseVisible, setIsShowcaseVisible] = useState(false);
    const supportsVisibilityObserver = typeof IntersectionObserver !== "undefined";

    useEffect(() => {
        const showcase = videosRef.current;

        if (!showcase || !supportsVisibilityObserver) {
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsShowcaseVisible(Boolean(entry?.isIntersecting));
            },
            { threshold: 0.01 },
        );

        observer.observe(showcase);

        return () => observer.disconnect();
    }, []);

    const handleVideoSelect = (index) => {
        setSelectedVideoIndex(index);
        setPlaybackRequest((currentRequest) => currentRequest + 1);
    };

    return (
        <section
            aria-labelledby="hauy-video-showcase-title"
            className="border-b border-graphite py-12 b-md:py-20"
        >
            <div className="mb-8 flex flex-col gap-3 b-md:flex-row b-md:items-end b-md:justify-between">
                <div>
                    <h2
                        id="hauy-video-showcase-title"
                        className="max-w-2xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl"
                    >
                        Veja além da página inicial.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-steel">
                        Escolha uma demonstração para assistir. O vídeo selecionado ganha destaque e começa a reproduzir.
                    </p>
                </div>
            </div>

            <div
                ref={videosRef}
                className="grid gap-8 b-md:grid-cols-2 b-md:gap-10"
            >
                {VIDEO_DEMONSTRATIONS.map((video, index) => {
                    const isSelected = selectedVideoIndex === index;
                    const shouldPlay =
                        isSelected && (isShowcaseVisible || !supportsVisibilityObserver);

                    return (
                        <article key={video.id} className="relative min-w-0">
                            <div
                                className={[
                                    "relative rounded-xl transition-all duration-700 ease-out motion-reduce:transition-none",
                                    isSelected
                                        ? "z-10 scale-[1.03] b-md:scale-[1.06] ring-1 ring-bronze shadow-[0_18px_48px_rgba(168,120,82,0.18)] motion-reduce:scale-100"
                                        : "z-0 scale-100 ring-1 ring-transparent",
                                ].join(" ")}
                            >
                                <div
                                    className={[
                                        "transition-opacity duration-500 ease-out motion-reduce:transition-none",
                                        isSelected ? "opacity-100" : "opacity-[0.58]",
                                    ].join(" ")}
                                >
                                    <VideoFrame
                                        src={video.src}
                                        poster={video.poster}
                                        alt={video.alt}
                                        sizes="(max-width: 768px) 100vw, 44vw"
                                        placeholderLabel={video.placeholderLabel}
                                        isActive={shouldPlay}
                                        playbackRequest={playbackRequest}
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleVideoSelect(index)}
                                    aria-pressed={isSelected}
                                    aria-label={
                                        isSelected
                                            ? `Reiniciar demonstração: ${video.title}`
                                            : `Assistir demonstração: ${video.title}`
                                    }
                                    className="absolute inset-0 z-20 flex items-center justify-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-champagne"
                                >
                                    {!isSelected && (
                                        <span className="pointer-events-none inline-flex items-center gap-2 rounded-full border border-bronze/70 bg-obsidian/90 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory shadow-lg transition-colors duration-300 hover:bg-carbon">
                                            <Play
                                                aria-hidden="true"
                                                className="size-3.5 fill-current"
                                            />
                                            Assistir demonstração
                                        </span>
                                    )}
                                </button>
                            </div>

                            <div className="mt-5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-[9px] uppercase tracking-[0.16em] text-bronze">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    {isSelected && (
                                        <span className="text-[9px] uppercase tracking-[0.14em] text-bronze/80">
                                            Selecionado
                                        </span>
                                    )}
                                </div>
                                <h3 className="mt-2 font-space text-lg font-semibold text-ivory">
                                    {video.title}
                                </h3>
                                <p className="mt-2 max-w-xl text-sm leading-6 text-steel">
                                    {video.description}
                                </p>
                            </div>
                        </article>
                    );
                })}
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
                                Uma central de ajuda digital para transformar dúvidas do cotidiano escolar em orientações simples e acessíveis.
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

                    <div className="mt-8">


                        <VideoFrame
                            src={hauyConectaVisuals.videos.overview}
                            poster={hauyConectaVisuals.cover.src ?? study.coverUrl}
                            alt="Demonstração guiada da página inicial, busca e consulta a um tutorial no Hauy Conecta."
                          
                            sizes="(max-width: 768px) 100vw, 88vw"
                            posterLoading="eager"
                            posterFetchPriority="high"
                            placeholderLabel="Vídeo de apresentação será adicionado"
                        />
                    </div>
                </header>
            }
        >
            <article className="mx-auto w-full page-container px-5 pb-16 b-md:px-10 b-md:pb-24">
                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="grid gap-6 b-md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] b-md:items-end b-md:gap-14">
                        <div>
  
                            <h2 className="max-w-xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                                Nem toda dúvida digital deveria virar um obstáculo.
                            </h2>
                        </div>

                        <p className="max-w-2xl text-sm leading-7 text-steel b-md:pb-1 b-md:text-base">
                            Formatar um trabalho, compartilhar um arquivo ou criar uma planilha pode ser difícil quando falta uma orientação clara. O Hauy Conecta reúne esse apoio em um só lugar, com linguagem acessível e instruções por etapas.
                        </p>
                    </div>

                    <JourneyFan steps={JOURNEY_STEPS} />
                </section>

                <InteractiveVideoShowcase />

                <ArchitectureDiagram />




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
