import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { AppWindow, ArrowLeft, ArrowUpRight, Bot, Cloud, Database, Play, ShieldCheck, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

import InteriorPageLayout from "../../../layouts/InteriorPageLayout";
import OptimizedImage from "../../../components/OptimizedImage";
import MagneticExternalLink from "../../../components/MagneticExternalLink";
import VideoFrame from "../../../components/ui/video-frame";
import PanelFlow from "../../../components/ui/panel-flow";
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




const ARCHITECTURE_NODES = [
    {
        id: "interface",
        x: 64,
        y: 150,
        icon: AppWindow,
        eyebrow: "01 / Navegador",
        title: "Interface React",
        meta: "React 19 · React Router 7",
        description: "Páginas e interações que iniciam a navegação, as consultas e o envio de solicitações.",
        tags: ["JavaScript / JSX", "Vite"],
    },
    {
        id: "content",
        x: 394,
        y: 150,
        icon: Database,
        eyebrow: "02 / Conteúdo local",
        title: "Dados e busca",
        meta: "src/data/*.js · searchTutorials.js",
        description: "Tutoriais, categorias, FAQ e ferramentas ficam versionados em módulos JavaScript.",
        tags: ["Catálogo local", "Relevância"],
    },
    {
        id: "assistant",
        x: 724,
        y: 150,
        icon: Bot,
        eyebrow: "03 / Assistente",
        title: "API + Gemini",
        meta: "POST /api/assistant · @google/genai",
        description: "A API recupera tutoriais relacionados e envia a pergunta com contexto ao Gemini. Requer internet.",
        tags: ["Busca contextual", "IA externa"],
    },
    {
        id: "support",
        x: 278,
        y: 470,
        icon: ShieldCheck,
        eyebrow: "04 / Suporte",
        title: "Validação e registro",
        meta: "POST /api/support · Zod",
        description: "A API valida os dados e encaminha a solicitação ao Apps Script, que registra no Google Sheets. Requer internet.",
        tags: ["Apps Script", "Google Sheets"],
    },
    {
        id: "pwa",
        x: 608,
        y: 470,
        icon: Workflow,
        eyebrow: "05 / Camada offline",
        title: "PWA + Workbox",
        meta: "Service Worker",
        description: "Cache Storage guarda recursos; IndexedDB mantém metadados dos pacotes de tutoriais salvos.",
        tags: ["Cache Storage", "IndexedDB"],
    },
    {
        id: "delivery",
        x: 1020,
        y: 470,
        icon: Cloud,
        eyebrow: "06 / Pipeline independente",
        title: "Build e publicação",
        meta: "Actions · Vite · Astratra · dist/ · Vercel",
        description: "O pipeline gera e pré-renderiza o site antes da publicação. Não faz parte do fluxo de execução no navegador.",
        tags: ["Pré-render", "Deploy"],
    },
];

const ARCHITECTURE_REGIONS = [
    {
        id: "main-flow",
        x: 32,
        y: 112,
        width: 944,
        height: 294,
        label: "Fluxo principal",
        detail: "Navegador · catálogo local · assistente",
        tone: "primary",
    },
    {
        id: "supporting-flows",
        x: 246,
        y: 420,
        width: 614,
        height: 294,
        label: "Ramificações da interface",
        detail: "Suporte externo · consulta offline",
        tone: "secondary",
    },
    {
        id: "delivery-pipeline",
        x: 988,
        y: 420,
        width: 284,
        height: 294,
        label: "CI/CD · publicação",
        detail: "Fora da execução",
        tone: "independent",
    },
];

const ARCHITECTURE_EDGES = [
    {
        id: "interface-content",
        source: "interface",
        target: "content",
        label: "consulta local",
        route: "straight",
    },
    {
        id: "content-assistant",
        source: "content",
        target: "assistant",
        label: "contexto",
        route: "straight",
    },
    {
        id: "interface-assistant",
        source: "interface",
        target: "assistant",
        label: "pergunta",
        route: "top",
        offset: 85,
    },
    {
        id: "interface-support",
        source: "interface",
        target: "support",
        sourceSide: "bottom",
        targetSide: "top",
        label: "envio de dúvida",
        route: "smooth",
    },
    {
        id: "interface-pwa",
        source: "interface",
        target: "pwa",
        sourceSide: "bottom",
        targetSide: "top",
        label: "recursos offline",
        route: "smooth",
    },
];

function ArchitectureDiagram() {
    return (
        <section
            aria-labelledby="hauy-architecture-title"
            className="border-b border-graphite py-12 b-md:py-20"
        >
            <div className="flex flex-col gap-4 b-md:flex-row b-md:items-end b-md:justify-between">
                <div>
                 
                    <h2
                        id="hauy-architecture-title"
                        className="max-w-2xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl"
                    >
                        Uma interface. Diferentes fluxos trabalhando juntos.
                    </h2>
                </div>
                
            </div>

            <PanelFlow
                initialNodes={ARCHITECTURE_NODES}
                initialEdges={ARCHITECTURE_EDGES}
                regions={ARCHITECTURE_REGIONS}
                label="Arquitetura interativa do Hauy Conecta"
                allowNodeDrag={false}
            />

           
        </section>
    );
}

// Tempo de espera entre a entrada da seção na tela e o início da animação.
const JOURNEY_START_DELAY_SECONDS = 0.1;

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

        const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;

        let hasPlayed = false;
        let isWaitingForScroll = false;
        let timeline = null;
        let startDelay = null;
        let settleFrameId = null;
        let positionCardsAsStack = null;
        let observer = null;

        const context = gsap.context(() => {
            positionCardsAsStack = () => {
                // Limpa a pilha anterior em lote antes de medir o grid.
                gsap.set(cards, {
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    zIndex: "auto",
                });

                // Lê todas as posições antes de aplicar novas transformações.
                const firstCardRect = cards[0].getBoundingClientRect();
                const stackOffsets = cards.map((card) => {
                    const cardRect = card.getBoundingClientRect();

                    return {
                        x: firstCardRect.left - cardRect.left,
                        y: firstCardRect.top - cardRect.top,
                    };
                });

                // As escritas acontecem em lote, sem leituras de layout no loop.
                gsap.set(cards, {
                    x: (index) => stackOffsets[index].x,
                    y: (index) => stackOffsets[index].y,
                    scale: (index) => (
                        !isMobileViewport && index > 0 ? 0.985 : 1
                    ),
                    rotation: 0,
                    zIndex: (index) => cards.length - index,
                });
            };

            positionCardsAsStack();

            const fanRotations = [-3.5, -1.5, 1.5, 3.5];

            timeline = gsap.timeline({
                paused: true,
                defaults: { ease: "power3.out" },
                onComplete: () => {
                    if (isMobileViewport) {
                        // No mobile, remove todo o transform ao concluir a abertura.
                        gsap.set(cards, {
                            clearProps: "transform",
                            zIndex: "auto",
                        });
                        return;
                    }

                    // No desktop, preserva a inclinação final do leque.
                    gsap.set(cards, {
                        x: 0,
                        y: 0,
                        scale: 1,
                        zIndex: "auto",
                    });
                },
            });

            if (isMobileViewport) {
                // Mobile: somente translação, sem rotação, escala ou ressalto.
                timeline.to(
                    cards.slice(1),
                    {
                        x: 0,
                        y: 0,
                        duration: 0.58,
                        ease: "power2.out",
                        stagger: 0.18,
                    },
                    0.08,
                );
                return;
            }

            // Desktop: mantém a composição original do leque.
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

        const startTimeline = () => {
            if (hasPlayed) return;

            hasPlayed = true;
            isWaitingForScroll = false;
            observer?.disconnect();

            if (isMobileViewport) {
                timeline?.play(0);
                return;
            }

            startDelay = gsap.delayedCall(JOURNEY_START_DELAY_SECONDS, () => {
                timeline?.play(0);
            });
        };

        const waitForScrollToSettle = () => {
            settleFrameId = null;

            if (hasPlayed || !isWaitingForScroll) return;

            const deckRect = deck.getBoundingClientRect();
            const isDeckInViewport =
                deckRect.bottom > 0 && deckRect.top < window.innerHeight;

            // Se a pessoa continuar descendo, espera a próxima entrada na seção.
            if (!isDeckInViewport) {
                isWaitingForScroll = false;
                return;
            }

            const currentScroll = window.scrollY;

            if (Math.abs(currentScroll - previousScroll) < 1) {
                stableFrames += 1;
            } else {
                stableFrames = 0;
            }

            previousScroll = currentScroll;

            // Três frames estáveis evitam iniciar junto com a inércia da rolagem.
            if (stableFrames >= 3) {
                startTimeline();
                return;
            }

            settleFrameId = window.requestAnimationFrame(waitForScrollToSettle);
        };

        let previousScroll = window.scrollY;
        let stableFrames = 0;

        observer = new IntersectionObserver(
            ([entry]) => {
                if (
                    !entry?.isIntersecting ||
                    entry.intersectionRatio < 0.3 ||
                    hasPlayed ||
                    isWaitingForScroll
                ) {
                    return;
                }

                if (!isMobileViewport) {
                    startTimeline();
                    return;
                }

                isWaitingForScroll = true;
                previousScroll = window.scrollY;
                stableFrames = 0;
                settleFrameId = window.requestAnimationFrame(waitForScrollToSettle);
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
            observer?.disconnect();
            window.removeEventListener("resize", handleResize);

            if (settleFrameId !== null) {
                window.cancelAnimationFrame(settleFrameId);
            }

            startDelay?.kill();
            context.revert();
        };
    }, [steps.length]);

    return (
        <ol
            ref={deckRef}
            aria-label="Etapas da jornada no Hauy Conecta"
            className="relative isolate mt-12 grid grid-cols-2 gap-3 b-md:mt-25 b-md:grid-cols-4 b-md:gap-4"
        >
            {steps.map((step) => (
                <li
                    key={step.number}
                    data-journey-card
                    className="relative min-w-0"
                >
                    <article className="relative flex h-full min-h-[178px] flex-col overflow-hidden rounded-xl border border-graphite bg-carbon p-4 shadow-none b-md:min-h-[24px] b-md:p-5 b-md:shadow-[0_14px_40px_rgba(0,0,0,0.18)]">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-[13px] font-medium uppercase tracking-[0.18em] text-steel">
                                Etapa
                            </span>
                            <span className="font-bebas text-2xl leading-none text-bronze b-md:text-3xl">
                                {step.number}
                            </span>
                        </div>

                        <div className="mt-5">
                            <h3 className="font-space text-base font-semibold text-ivory b-md:text-xl">
                                {step.title}
                            </h3>
                            <p className="mt-2 max-w-[24ch] text-xs leading-5 text-steel b-md:text-sm b-md:leading-6">
                                {step.detail}
                            </p>
                        </div>
                    </article>
                </li>
            ))}
        </ol>
    );
}

function InteractiveVideoShowcase() {
    const videosRef = useRef(null);
    const videoCardsRef = useRef(new Map());
    const selectedVideoIndexRef = useRef(0);
    const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
    const [playbackRequest, setPlaybackRequest] = useState(0);
    const [visibleVideoIndexes, setVisibleVideoIndexes] = useState(() => new Set());
    const visibleVideoRatiosRef = useRef(new Map());
    const supportsVisibilityObserver = typeof IntersectionObserver !== "undefined";

    useEffect(() => {
        const track = videosRef.current;

        if (!track || !supportsVisibilityObserver) {
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const index = Number(entry.target.dataset.videoIndex);

                    if (!Number.isNaN(index)) {
                        visibleVideoRatiosRef.current.set(
                            index,
                            entry.isIntersecting ? entry.intersectionRatio : 0,
                        );
                    }
                });

                setVisibleVideoIndexes((currentIndexes) => {
                    const nextIndexes = new Set(currentIndexes);

                    entries.forEach((entry) => {
                        const index = Number(entry.target.dataset.videoIndex);

                        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
                            nextIndexes.add(index);
                        } else {
                            nextIndexes.delete(index);
                        }
                    });

                    return nextIndexes;
                });

                // No desktop, a seleção é deliberada: somente o vídeo escolhido toca.
                // No mobile, acompanha o card mais visível no viewport da página.
                if (!window.matchMedia("(max-width: 767px)").matches) return;

                const mostVisible = Array.from(visibleVideoRatiosRef.current.entries())
                    .filter(([, ratio]) => ratio >= 0.55)
                    .sort((first, second) => second[1] - first[1])[0];

                if (!mostVisible) return;

                const [nextIndex] = mostVisible;

                if (nextIndex === selectedVideoIndexRef.current) return;

                selectedVideoIndexRef.current = nextIndex;
                setSelectedVideoIndex(nextIndex);
                setPlaybackRequest((currentRequest) => currentRequest + 1);
            },
            {
                // O viewport do documento garante que vídeos fora da tela não sejam ativados.
                // O recorte horizontal do track continua sendo considerado pelo navegador.
                root: null,
                threshold: [0, 0.5, 0.55, 0.75],
            },
        );

        videoCardsRef.current.forEach((card) => observer.observe(card));

        return () => observer.disconnect();
    }, [supportsVisibilityObserver]);

    const scrollToVideo = (index) => {
        if (
            typeof window === "undefined" ||
            !window.matchMedia("(max-width: 767px)").matches
        ) {
            return;
        }

        const card = videoCardsRef.current.get(index);
        if (!card) return;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        card.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "nearest",
            inline: "center",
        });
    };

    const handleVideoSelect = (index) => {
        selectedVideoIndexRef.current = index;
        setSelectedVideoIndex(index);
        setPlaybackRequest((currentRequest) => currentRequest + 1);
        scrollToVideo(index);
    };

    const handleVideoEnded = (index) => {
        // Ignora eventos atrasados de um vídeo que deixou de estar selecionado.
        if (index !== selectedVideoIndexRef.current) {
            return;
        }

        const nextVideoIndex = (index + 1) % VIDEO_DEMONSTRATIONS.length;

        selectedVideoIndexRef.current = nextVideoIndex;
        setSelectedVideoIndex(nextVideoIndex);
        setPlaybackRequest((currentRequest) => currentRequest + 1);
        scrollToVideo(nextVideoIndex);
    };

    return (
        <section
            aria-labelledby="hauy-video-showcase-title"
            className="border-b border-graphite py-12 b-md:py-20"
        >
            <div className="mb-8 flex flex-col gap-3 b-md:mb-21 b-md:flex-row b-md:items-end b-md:justify-between">
                <div>
                    <h2
                        id="hauy-video-showcase-title"
                        className="max-w-2xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl"
                    >
                        Veja além da página inicial.
                    </h2>
                    <p className="mt-3 text-xs leading-5 text-steel b-md:hidden">
                        Deslize para explorar as duas demonstrações.
                    </p>
                </div>
            </div>

            <div
                ref={videosRef}
                role="group"
                aria-label="Demonstrações do Hauy Conecta. Deslize horizontalmente para alternar entre os vídeos."
                tabIndex={0}
                className="mx-[-20px] flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth px-5 pb-4 outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-champagne [&::-webkit-scrollbar]:hidden b-md:mx-0 b-md:grid b-md:grid-cols-2 b-md:gap-10 b-md:overflow-visible b-md:p-0 b-md:snap-none"
                style={{ scrollbarWidth: "none" }}
            >
                {VIDEO_DEMONSTRATIONS.map((video, index) => {
                    const isSelected = selectedVideoIndex === index;
                    const isVisible = visibleVideoIndexes.has(index);
                    const shouldPlay =
                        isSelected && (isVisible || !supportsVisibilityObserver);

                    return (
                        <article
                            key={video.id}
                            ref={(node) => {
                                if (node) {
                                    videoCardsRef.current.set(index, node);
                                } else {
                                    videoCardsRef.current.delete(index);
                                }
                            }}
                            data-video-index={index}
                            className="relative w-[82vw] max-w-[420px] shrink-0 snap-center b-md:w-auto b-md:max-w-none b-md:shrink b-md:snap-align-none"
                        >
                            <div
                                className={[
                                    "relative rounded-xl transition-all duration-700 ease-out motion-reduce:transition-none",
                                    isSelected
                                        ? "z-10 scale-[1.02] b-md:scale-[1.06] ring-1 ring-bronze motion-reduce:scale-100"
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
                                        sizes="(max-width: 768px) 82vw, 44vw"
                                        placeholderLabel={video.placeholderLabel}
                                        isActive={shouldPlay}
                                        onEnded={() => handleVideoEnded(index)}
                                        playbackRequest={playbackRequest}
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleVideoSelect(index)}
                                    aria-pressed={isSelected}
                                    aria-label={
                                        isSelected
                                            ? "Reiniciar demonstração: " + video.title
                                            : "Assistir demonstração: " + video.title
                                    }
                                    className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-champagne"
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
                <header className="mx-auto w-full page-container px-5 pb-12 pt-8 b-md:px-10 b-md:pb-16 b-md:pt-10">
                    <div className="grid items-end gap-6 b-md:grid-cols-[minmax(0,1fr)_auto] b-md:gap-10">
                        <div data-route-entrance="title" className="max-w-5xl">
                            <div className="flex flex-wrap items-center gap-3 b-md:flex-nowrap b-md:gap-5">
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ivory p-1.5 b-md:size-34 b-md:p-1">
                                    <OptimizedImage src={hauyConectaVisuals.brandLogo} alt="" width={1299} height={1211} loading="eager" fetchPriority="high" wrapperClassName="h-full w-full" className="object-contain" />
                                </div>
                                <h1 className="min-w-0 font-bebas text-5xl leading-[0.88] tracking-wide text-ivory b-md:text-8xl c-lg:text-9xl">HAUY CONECTA</h1>
                            </div>

                            <p data-route-entrance="description" className="mt-5 max-w-2xl font-space text-base leading-7 text-ivory/80 b-md:text-xl">
                                Uma central de ajuda digital para transformar dúvidas do cotidiano escolar em orientações simples e acessíveis.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-5 b-md:justify-end">
                            <MagneticExternalLink href={study.demoUrl} Icon={ArrowUpRight} className="min-h-11">
                                Abrir projeto
                            </MagneticExternalLink>
                            <MagneticExternalLink href={study.repositoryUrl} accent="#0d0d0d" textColor="#0d0d0d" hoverTextColor="white" className="min-h-11 bg-ivory px-5 py-3" borderColor="transparent" Icon={ArrowUpRight}>
                                GitHub
                            </MagneticExternalLink>
                        </div>
                    </div>

                    <div className="mt-10 b-md:mt-24">
                        <VideoFrame src={hauyConectaVisuals.videos.overview} poster={hauyConectaVisuals.cover.src ?? study.coverUrl} alt="Demonstração guiada da página inicial, busca e consulta a um tutorial no Hauy Conecta." sizes="(max-width: 768px) 100vw, 88vw" posterLoading="eager" posterFetchPriority="high" placeholderLabel="Vídeo de apresentação será adicionado" deviceFrame={hauyConectaVisuals.notebookFrame} deviceFrameVariant="notebook" className="mx-auto w-full max-w-8xl" />
                    </div>
                </header>
            }
        >
            <article className="mx-auto w-full page-container px-5 pb-16 b-md:px-10 b-md:pb-24">
                <section className="border-b border-graphite py-12 b-md:py-30">
                    <div className="grid gap-6 b-md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] b-md:items-end b-md:gap-14">
                        <div>
                            <h2 className="max-w-xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">Nem toda dúvida digital deveria virar um obstáculo.</h2>
                        </div>

                        <p className="max-w-2xl text-sm leading-7 text-steel b-md:pb-1 b-md:text-base">Formatar um trabalho, compartilhar um arquivo ou criar uma planilha pode ser difícil quando falta uma orientação clara. O Hauy Conecta reúne esse apoio em um só lugar, com linguagem acessível e instruções por etapas.</p>
                    </div>

                    <JourneyFan steps={JOURNEY_STEPS} />
                </section>

                <InteractiveVideoShowcase />

                <ArchitectureDiagram />

                <section className="border-y border-bronze/40  px-5 py-8 b-md:px-10 b-md:py-10">
                    <div className="flex flex-col gap-5 b-md:flex-row b-md:items-center b-md:justify-between">
                        <div>
                          
                            <h2 className="font-space text-2xl font-semibold text-ivory b-md:text-3xl">Explore o Hauy Conecta.</h2>
                        </div>
                        <div className="flex flex-wrap gap-5">
                            <MagneticExternalLink href={study.demoUrl} Icon={ArrowUpRight}>
                                Abrir projeto
                            </MagneticExternalLink>
                            <MagneticExternalLink href={study.repositoryUrl} accent="#0d0d0d" textColor="#0d0d0d" hoverTextColor="white" className="min-h-11 bg-ivory px-5 py-3" borderColor="transparent" Icon={ArrowUpRight}>
                                GitHub
                            </MagneticExternalLink>
                            <Link to="/projetos" className="inline-flex min-h-11 items-center gap-2 px-2 py-2 text-xs uppercase tracking-[0.1em] text-steel transition-colors hover:text-champagne">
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
