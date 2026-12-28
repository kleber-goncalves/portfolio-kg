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

function SectionHeading({ eyebrow, title, description }) {
    return (
        <header className="mb-8 max-w-3xl">
            <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-bronze">
                {eyebrow}
            </p>
            <h2 className="font-space text-3xl font-semibold leading-tight tracking-tight text-ivory b-md:text-4xl">
                {title}
            </h2>
            {description && (
                <p className="mt-4 text-sm leading-7 text-steel b-md:text-base">
                    {description}
                </p>
            )}
        </header>
    );
}

function CasePill({ children }) {
    return (
        <span className="inline-flex items-center rounded-full border border-graphite px-3 py-1.5 text-[10px] uppercase tracking-[0.13em] text-steel">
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
                "inline-flex min-h-11 items-center justify-center gap-2 border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors duration-300",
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

function CaseMetric({ value, label, description }) {
    return (
        <div className="min-w-0 border-l border-graphite pl-4 b-md:pl-6">
            <p className="font-bebas text-4xl leading-none tracking-wide text-champagne b-md:text-5xl">
                {value}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase leading-5 tracking-[0.1em] text-ivory">
                {label}
            </p>
            <p className="mt-2 max-w-xs text-xs leading-5 text-steel">
                {description}
            </p>
        </div>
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
                    <div data-route-entrance="title" className="max-w-5xl">
                        <div className="mb-5 flex flex-wrap items-center gap-3">
                            <span className="text-[10px] uppercase tracking-[0.22em] text-bronze">
                                {study.eyebrow}
                            </span>
                            <span aria-hidden="true" className="h-px w-12 bg-graphite" />
                            <span className="text-[10px] uppercase tracking-[0.18em] text-steel">
                                Projeto acadêmico em equipe
                            </span>
                        </div>
                        <h1 className="font-bebas text-6xl leading-[0.9] tracking-wide text-ivory b-md:text-8xl c-lg:text-9xl">
                            HAUY <span className="text-bronze">CONECTA</span>
                        </h1>
                        <p className="mt-5 max-w-3xl font-space text-lg leading-7 text-ivory/80 b-md:mt-7 b-md:text-2xl b-md:leading-9">
                            {study.subtitle}
                        </p>
                        <p data-route-entrance="description" className="mt-5 max-w-2xl text-sm leading-7 text-steel b-md:text-base">
                            {study.introduction}
                        </p>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
                        <CasePill>Full-stack</CasePill>
                        <CasePill>Educação</CasePill>
                        <CasePill>Acessibilidade</CasePill>
                        <CasePill>PWA</CasePill>
                        <CasePill>IA contextual</CasePill>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <CaseExternalLink href={study.demoUrl} primary>
                            Abrir projeto
                        </CaseExternalLink>
                        <CaseExternalLink href={study.repositoryUrl}>
                            Ver repositório
                        </CaseExternalLink>
                        <Link
                            to="/projetos"
                            className="inline-flex min-h-11 items-center gap-2 px-2 py-2 text-xs uppercase tracking-[0.12em] text-steel transition-colors hover:text-champagne"
                        >
                            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                            Voltar ao catálogo
                        </Link>
                    </div>

                    <div className="mt-10 max-w-5xl">
                        <ImageFrame
                            src={hauyConectaVisuals.cover.src ?? study.coverUrl}
                            alt={hauyConectaVisuals.cover.alt}
                            caption={hauyConectaVisuals.cover.caption}
                            aspectRatio="16 / 9"
                            sizes="(max-width: 768px) 100vw, (max-width: 1500px) 88vw, 1280px"
                            loading="eager"
                            fetchPriority="high"
                        />
                    </div>
                </header>
            }
        >
            <article className="mx-auto w-full page-container px-5 pb-20 b-md:px-10 b-md:pb-28">
                <section
                    aria-label="Síntese do projeto"
                    className="grid gap-8 border-y border-graphite py-8 b-md:grid-cols-3 b-md:gap-6 b-md:py-10"
                >
                    <CaseMetric {...study.research} />
                    <CaseMetric {...study.tutorialCount} />
                    <CaseMetric {...study.offlineStrategyCount} />
                </section>

                <section className="py-14 b-md:py-20" aria-label="Capturas da experiência do Hauy Conecta">
                    <SectionHeading
                        eyebrow="Galeria visual"
                        title="Como a Central organiza a experiência de aprendizagem."
                        description="As capturas mostram a navegação real do portal, da descoberta do conteúdo ao uso do Assistente e dos recursos offline."
                    />
                    <ImageGallery label="Capturas da experiência do Hauy Conecta" columns={2} className="mt-8">
                        {hauyConectaVisuals.gallery.map((image) => (
                            <ImageFrame
                                key={image.id}
                                src={image.src}
                                alt={image.alt}
                                caption={image.caption}
                                aspectRatio="16 / 10"
                                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 720px"
                                placeholderLabel="Captura aguardando inclusão"
                                className={image.id === "categorias" ? "sm:col-span-2" : ""}
                            />
                        ))}
                    </ImageGallery>
                </section>

                <section className="grid gap-8 py-14 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-16 b-md:py-20">
                    <div>
                        <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-bronze">
                            01 / Contexto
                        </p>
                        <h2 className="max-w-sm font-space text-3xl font-semibold leading-tight text-ivory b-md:text-4xl">
                            A dificuldade não era querer aprender. Era encontrar um caminho simples para começar.
                        </h2>
                    </div>
                    <div className="space-y-5 text-sm leading-7 text-steel b-md:text-base">
                        <p>
                            No ambiente escolar, tarefas como formatar um trabalho, montar uma planilha,
                            imprimir um documento ou enviar um arquivo podem ser simples para quem já
                            está familiarizado com tecnologia — e uma barreira para quem ainda está
                            aprendendo.
                        </p>
                        <p>
                            A pesquisa diagnóstica reuniu <strong className="font-semibold text-ivory">19 respostas</strong>.
                            Os temas foram analisados de forma agregada para orientar a prioridade dos
                            primeiros tutoriais, com assuntos como Excel, formatação no Word, impressão,
                            digitalização, compartilhamento de arquivos, sumário automático e Canva.
                        </p>
                        <p>
                            A proposta não era criar uma enciclopédia genérica de tecnologia, mas
                            concentrar orientações úteis para situações recorrentes da comunidade escolar.
                        </p>
                    </div>
                </section>

                <section className="border-y border-graphite py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="02 / Jornada do produto"
                        title="Uma jornada curta entre a dúvida e a autonomia."
                        description="A experiência foi organizada para que a pessoa não precise dominar termos técnicos antes de conseguir encontrar uma orientação."
                    />
                    <div className="mt-10 grid gap-5 b-md:grid-cols-2 c-lg:grid-cols-4">
                        {study.journey.map((step, index) => (
                            <div key={step.number} className="relative border-t border-graphite pt-5">
                                <span className="font-bebas text-3xl text-bronze">{step.number}</span>
                                <h3 className="mt-4 font-space text-xl font-semibold text-ivory">{step.title}</h3>
                                <p className="mt-3 text-sm leading-6 text-steel">{step.description}</p>
                                {index < study.journey.length - 1 && (
                                    <ArrowRight
                                        aria-hidden="true"
                                        className="absolute right-0 top-6 hidden h-4 w-4 text-bronze/60 c-lg:block"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="03 / Solução construída"
                        title="Uma central, diferentes formas de encontrar ajuda."
                        description="Os recursos se complementam: conteúdo estruturado para aprender, busca para descobrir e canais de retorno quando ainda falta informação."
                    />
                    <div className="grid gap-px border border-graphite bg-graphite sm:grid-cols-2 c-lg:grid-cols-3">
                        {study.features.map((feature, index) => (
                            <div key={feature.title} className="min-h-[220px] bg-obsidian p-5 b-md:p-7">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="font-bebas text-2xl text-bronze">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className="text-[9px] uppercase tracking-[0.15em] text-steel">
                                        {feature.tag}
                                    </span>
                                </div>
                                <h3 className="mt-7 font-space text-lg font-semibold text-ivory">{feature.title}</h3>
                                <p className="mt-3 text-sm leading-6 text-steel">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="border-y border-graphite py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="04 / Busca e assistente"
                        title="A IA não substitui a biblioteca. Ela consulta o conteúdo disponível."
                        description="O Assistente Hauy usa uma busca local para encontrar tutoriais relacionados antes de chamar o modelo. O contexto é limitado ao conteúdo selecionado e a orientação prevê dizer quando a Central ainda não tem informação suficiente."
                    />
                    <div className="mt-9 grid gap-3">
                        {study.assistantFlow.map((step, index) => (
                            <div key={step} className="flex items-start gap-4 border border-graphite px-4 py-4 b-md:items-center b-md:px-6">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-bronze/60 font-bebas text-sm text-champagne">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <p className="text-sm leading-6 text-ivory">{step}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 grid gap-4 b-md:grid-cols-2">
                        <div className="border-l border-bronze pl-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ivory">Contexto limitado</p>
                            <p className="mt-2 text-sm leading-6 text-steel">Até três tutoriais relevantes são incluídos no contexto enviado ao modelo.</p>
                        </div>
                        <div className="border-l border-bronze pl-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ivory">Segredo no servidor</p>
                            <p className="mt-2 text-sm leading-6 text-steel">A chave do Gemini é lida no backend por variável de ambiente, sem precisar fazer parte do bundle do navegador.</p>
                        </div>
                    </div>
                </section>

                <section className="py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="05 / PWA e uso offline"
                        title="Offline por escolha, não por download automático de tudo."
                        description="A arquitetura híbrida evita baixar toda a biblioteca de mídia no primeiro acesso. O app shell e as imagens seguem políticas próprias; cada tutorial pode ser salvo individualmente."
                    />
                    <div className="grid gap-px border border-graphite bg-graphite b-md:grid-cols-3">
                        {study.offlineLayers.map((layer, index) => (
                            <div key={layer.title} className="bg-obsidian p-5 b-md:p-7">
                                <div className="flex items-center gap-3">
                                    <CloudDownload aria-hidden="true" className="h-5 w-5 text-bronze" />
                                    <span className="font-bebas text-2xl text-steel">0{index + 1}</span>
                                </div>
                                <h3 className="mt-6 font-space text-lg font-semibold text-ivory">{layer.title}</h3>
                                <p className="mt-3 text-sm leading-6 text-steel">{layer.description}</p>
                            </div>
                        ))}
                    </div>
                    <ul className="mt-7 grid gap-3 b-md:grid-cols-2">
                        {study.offlineDetails.map((detail) => (
                            <li key={detail} className="flex gap-3 text-sm leading-6 text-steel">
                                <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                                <span>{detail}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="border-y border-graphite py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="06 / Acessibilidade e responsividade"
                        title="A interface também precisa se adaptar a quem está usando."
                        description="Acessibilidade não aparece como um recurso isolado: ela influencia escala de conteúdo, movimento, foco e comportamento dos controles."
                    />
                    <div className="grid gap-4 b-md:grid-cols-2">
                        {study.accessibilityDecisions.map((decision) => (
                            <div key={decision} className="flex gap-4 border-b border-graphite py-4">
                                <ShieldCheck aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-bronze" />
                                <p className="text-sm leading-6 text-steel">{decision}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="07 / Arquitetura técnica"
                        title="Separação de responsabilidades do conteúdo à publicação."
                        description="A implementação combina uma interface React, dados educacionais versionados, APIs serverless e integrações externas. A publicação gera páginas pré-renderizadas e recursos do PWA."
                    />
                    <div className="grid gap-3">
                        {study.architecture.map((layer, index) => (
                            <div key={layer.title} className="grid gap-3 border border-graphite p-5 b-md:grid-cols-[minmax(180px,0.55fr)_minmax(0,1.45fr)] b-md:items-center b-md:p-6">
                                <div className="flex items-center gap-3">
                                    <span className="font-bebas text-2xl text-bronze">0{index + 1}</span>
                                    <h3 className="font-space text-base font-semibold text-ivory">{layer.title}</h3>
                                </div>
                                <p className="text-sm leading-6 text-steel">{layer.description}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 flex flex-wrap gap-2">
                        {study.technologies.map((technology) => (
                            <CasePill key={technology}>{technology}</CasePill>
                        ))}
                    </div>
                </section>

                <section className="border-y border-graphite py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="08 / Participação e colaboração"
                        title="Um projeto em equipe, com contribuições individuais rastreáveis."
                        description="O README do repositório identifica cinco integrantes e registra o acompanhamento de professores. O histórico público de Pull Requests também permite observar áreas em que Kleber contribuiu diretamente."
                    />
                    <div className="grid gap-8 b-md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] b-md:gap-14">
                        <div>
                            <div className="flex items-center gap-3">
                                <Users aria-hidden="true" className="h-5 w-5 text-bronze" />
                                <p className="text-xs uppercase tracking-[0.16em] text-steel">Equipe registrada no README</p>
                            </div>
                            <ul className="mt-5 grid grid-cols-2 gap-3">
                                {study.team.map((member) => (
                                    <li key={member} className="border-b border-graphite py-3 font-space text-lg text-ivory">
                                        {member}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-5 text-xs leading-5 text-steel">{study.mentors}</p>
                        </div>
                        <div className="space-y-5">
                            <p className="text-xs uppercase tracking-[0.16em] text-bronze">Contribuições de Kleber registradas em PRs</p>
                            {study.contributions.map((item) => (
                                <div key={item.pr} className="border-l border-graphite pl-4">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-bebas text-lg text-bronze">PR #{item.pr}</span>
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs text-ivory transition-colors hover:text-champagne"
                                        >
                                            {item.title}
                                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                                        </a>
                                    </div>
                                    <p className="mt-2 text-sm leading-6 text-steel">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <p className="mt-8 border-t border-graphite pt-5 text-xs leading-6 text-steel">
                        Este recorte identifica contribuições observáveis no histórico de código e PRs. Não pretende atribuir a uma única pessoa toda a concepção, implementação ou validação do produto.
                    </p>
                </section>

                <section className="py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="09 / Validação e estado publicado"
                        title="Há evidência de build, testes e publicação — não de impacto de aprendizagem medido."
                        description="Os resultados abaixo descrevem validações técnicas do repositório. Não representam métricas de uso, satisfação ou melhora de desempenho escolar."
                    />
                    <div className="grid gap-4 sm:grid-cols-2 c-lg:grid-cols-4">
                        {[
                            ["11", "testes de busca e resposta"],
                            ["16", "testes unitários da PWA"],
                            ["12", "testes E2E da PWA"],
                            ["24", "rotas pré-renderizadas"],
                        ].map(([value, label]) => (
                            <div key={label} className="border border-graphite p-5">
                                <p className="font-bebas text-4xl text-champagne">{value}</p>
                                <p className="mt-2 text-xs uppercase leading-5 tracking-[0.1em] text-steel">{label}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 grid gap-4 b-md:grid-cols-2">
                        <div className="border border-graphite p-5">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-bronze" />
                                <p className="text-xs font-semibold uppercase tracking-[0.13em] text-ivory">CI e qualidade</p>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-steel">
                                A execução de validação consultada passou pelos testes, ESLint, build/pré-render, auditoria de imagens e testes de navegador da PWA. O ESLint registrou dois avisos de hooks, sem erros.
                            </p>
                            <a href={study.validation.workflowUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-champagne hover:text-ivory">
                                Ver execução no GitHub
                                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                            </a>
                        </div>
                        <div className="border border-graphite p-5">
                            <div className="flex items-center gap-2">
                                <Wifi aria-hidden="true" className="h-4 w-4 text-bronze" />
                                <p className="text-xs font-semibold uppercase tracking-[0.13em] text-ivory">Deploy de produção</p>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-steel">
                                A Vercel reportou o deployment de produção como READY, associado ao commit {study.validation.deploymentCommit.slice(0, 7)} da branch main.
                            </p>
                            <a href={study.validation.deploymentUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-champagne hover:text-ivory">
                                Abrir versão publicada
                                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                            </a>
                        </div>
                    </div>
                </section>

                <section className="border-t border-graphite py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="10 / Limitações e próximos desafios"
                        title="O que a solução ainda não promete."
                        description="Um estudo técnico honesto também registra dependências externas, limites operacionais e validações que permanecem abertas."
                    />
                    <ul className="grid gap-3 b-md:grid-cols-2">
                        {study.limitations.map((limitation) => (
                            <li key={limitation} className="flex gap-3 border-b border-graphite py-4 text-sm leading-6 text-steel">
                                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                                <span>{limitation}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="border-y border-bronze/40 bg-carbon/40 px-5 py-10 b-md:px-10 b-md:py-14">
                    <div className="grid gap-7 b-md:grid-cols-[minmax(0,1fr)_auto] b-md:items-center">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-bronze">Explore o projeto</p>
                            <h2 className="mt-3 font-space text-2xl font-semibold text-ivory b-md:text-3xl">
                                Quer conhecer a experiência em funcionamento?
                            </h2>
                            <p className="mt-3 max-w-2xl text-sm leading-6 text-steel">
                                Consulte o portal publicado ou explore o código, as decisões técnicas e os registros de validação no GitHub.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <CaseExternalLink href={study.demoUrl} primary>Demo</CaseExternalLink>
                            <CaseExternalLink href={study.repositoryUrl}>Código</CaseExternalLink>
                        </div>
                    </div>
                </section>
            </article>
        </InteriorPageLayout>
    );
}

export default HauyConectaCaseStudy;
