import { useEffect } from "react";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Database,
    LockKeyhole,
    MapPin,
    MessageCircle,
    Search,
    ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import InteriorPageLayout from "../../../layouts/InteriorPageLayout";
import { agipertoCaseStudy as study } from "../data/agipertoCase";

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

function AgiPertoCaseStudy({
    entranceKey = 0,
    isRouteTransitioning = false,
    onRouteReady,
    onRouteNavigationElementChange,
}) {
    useEffect(() => {
        onRouteReady?.("/projetos/agiperto");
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
                                Protótipo acadêmico
                            </span>
                        </div>
                        <h1 className="font-bebas text-6xl leading-[0.9] tracking-wide text-ivory b-md:text-8xl c-lg:text-9xl">
                            AGI<span className="text-bronze">PERTO</span>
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
                        <CasePill>Serviços locais</CasePill>
                        <CasePill>Segurança de aplicações</CasePill>
                        <CasePill>Google Workspace</CasePill>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <CaseExternalLink href={study.demoUrl} primary>
                            Visualizar interface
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

                    <p className="mt-5 max-w-3xl border-l border-bronze/60 pl-4 text-xs leading-6 text-steel">
                        A URL pública apresenta a vitrine. As operações integradas de cadastro, sessão e gestão foram mantidas no ambiente Preview, com dados fictícios; o backend de negócio não é habilitado em Production.
                    </p>
                </header>
            }
        >
            <article className="mx-auto w-full page-container px-5 pb-20 b-md:px-10 b-md:pb-28">
                <section
                    aria-label="Síntese do projeto"
                    className="grid gap-8 border-y border-graphite py-8 b-md:grid-cols-3 b-md:gap-6 b-md:py-10"
                >
                    {study.metrics.map((metric) => (
                        <CaseMetric key={metric.label} {...metric} />
                    ))}
                </section>

                <section className="grid gap-8 py-14 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-16 b-md:py-20">
                    <div>
                        <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-bronze">
                            01 / Contexto e hipótese
                        </p>
                        <h2 className="max-w-sm font-space text-3xl font-semibold leading-tight text-ivory b-md:text-4xl">
                            Reduzir a distância entre encontrar um serviço e conhecer quem pode realizá-lo.
                        </h2>
                    </div>
                    <div className="space-y-5 text-sm leading-7 text-steel b-md:text-base">
                        <p>
                            O AgiPerto parte de uma hipótese de produto: informações sobre profissionais e serviços locais podem estar distribuídas em diferentes canais, tornando a descoberta e a comparação menos diretas. A proposta foi transformar essa hipótese em uma experiência navegável, com pesquisa, filtros, páginas públicas e contato direto.
                        </p>
                        <p>
                            Capelinha/MG foi adotada como referência geográfica para o protótipo. Isso não significa que a demanda local tenha sido comprovada: a pesquisa de campo com potenciais usuários e profissionais ainda é uma etapa necessária para validar o problema, a proposta de valor e a aderência do produto.
                        </p>
                        <p>
                            A escolha de escopo também foi deliberada. Em vez de prometer um marketplace completo, a plataforma funciona como diretório: apresenta informações públicas e encaminha a conversa para o canal do próprio profissional.
                        </p>
                    </div>
                </section>

                <section className="border-y border-graphite py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="02 / Jornada principal"
                        title="Pesquisar, conhecer e iniciar o contato — sem intermediar a contratação."
                        description="A navegação pública foi organizada para reduzir etapas entre uma intenção de busca e o canal de contato do profissional."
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
                        title="Do catálogo público à gestão do próprio serviço."
                        description="A solução combina recursos de descoberta para visitantes com ferramentas de autogestão para o profissional."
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
                        eyebrow="04 / Arquitetura"
                        title="Uma separação explícita entre interface, gateway, regras e dados."
                        description="O navegador conversa com uma rota de mesma origem. O gateway encaminha a operação autenticada, enquanto o Apps Script continua responsável pelas regras de negócio e pelas permissões."
                    />
                    <div className="mt-9 grid gap-3">
                        {study.architecture.map((layer, index) => (
                            <div key={layer.title} className="grid gap-3 border border-graphite px-4 py-5 b-md:grid-cols-[64px_minmax(0,1fr)] b-md:items-start b-md:px-6">
                                <span className="font-bebas text-3xl text-bronze">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <div>
                                    <h3 className="font-space text-lg font-semibold text-ivory">{layer.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-steel">{layer.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 grid gap-3 b-md:grid-cols-3">
                        <div className="border border-graphite p-4">
                            <Search aria-hidden="true" className="h-5 w-5 text-bronze" />
                            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivory">Frontend</p>
                            <p className="mt-2 text-xs leading-5 text-steel">React e Vite apresentam e orquestram a experiência.</p>
                        </div>
                        <div className="border border-graphite p-4">
                            <ShieldCheck aria-hidden="true" className="h-5 w-5 text-bronze" />
                            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivory">Gateway e domínio</p>
                            <p className="mt-2 text-xs leading-5 text-steel">Vercel Functions fazem a borda HTTP; Apps Script valida e aplica as regras.</p>
                        </div>
                        <div className="border border-graphite p-4">
                            <Database aria-hidden="true" className="h-5 w-5 text-bronze" />
                            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivory">Persistência</p>
                            <p className="mt-2 text-xs leading-5 text-steel">Sheets mantém os registros operacionais; Drive armazena imagens.</p>
                        </div>
                    </div>
                </section>

                <section className="py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="05 / Segurança aplicada"
                        title="Controles distribuídos por camada — não apenas validação no navegador."
                        description="A autenticação e a autorização foram desenhadas para que o backend valide a identidade e a permissão da operação, mesmo quando a requisição chega fora da interface esperada."
                    />
                    <div className="grid gap-4 b-md:grid-cols-2">
                        {study.securityControls.map((control, index) => (
                            <div key={control.title} className="border border-graphite p-5 b-md:p-6">
                                <div className="flex items-center gap-3">
                                    {index === 0 ? (
                                        <LockKeyhole aria-hidden="true" className="h-5 w-5 text-bronze" />
                                    ) : (
                                        <ShieldCheck aria-hidden="true" className="h-5 w-5 text-bronze" />
                                    )}
                                    <h3 className="font-space text-lg font-semibold text-ivory">{control.title}</h3>
                                </div>
                                <p className="mt-4 text-sm leading-6 text-steel">{control.description}</p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 border-l border-bronze/60 pl-4 text-xs leading-6 text-steel">
                        Estes são controles implementados e testados no protótipo. Eles não substituem uma auditoria independente, análise de ameaças completa, testes de carga ou revisão de segurança antes de qualquer uso real.
                    </p>
                </section>

                <section className="border-y border-graphite py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="06 / Evolução técnica"
                        title="Melhorias incrementais documentadas em Pull Requests."
                        description="As entregas abaixo mostram a evolução de autenticação, modelagem de apresentação, observabilidade e desempenho. Cada referência abre a discussão técnica correspondente no repositório."
                    />
                    <div className="grid gap-3">
                        {study.contributions.map((item) => (
                            <div key={item.pr} className="flex flex-col gap-3 border-b border-graphite py-4 b-md:flex-row b-md:items-start b-md:justify-between">
                                <div className="max-w-3xl">
                                    <p className="text-[10px] uppercase tracking-[0.15em] text-bronze">Pull Request #{item.pr}</p>
                                    <h3 className="mt-2 font-space text-base font-semibold text-ivory">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-steel">{item.description}</p>
                                </div>
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-10 shrink-0 items-center gap-2 text-xs uppercase tracking-[0.12em] text-champagne transition-colors hover:text-ivory"
                                >
                                    Ver PR <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                                </a>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="07 / Validação técnica"
                        title="Testes e build aprovados no commit de referência."
                        description={study.validation.summary}
                    />
                    <div className="grid gap-3 sm:grid-cols-2 c-lg:grid-cols-4">
                        <div className="border border-graphite p-4">
                            <p className="font-bebas text-4xl text-champagne">{study.validation.testCount}</p>
                            <p className="mt-2 text-xs uppercase tracking-[0.1em] text-ivory">Testes aprovados</p>
                            <p className="mt-2 text-xs leading-5 text-steel">Distribuídos em {study.validation.testSuiteCount} suítes.</p>
                        </div>
                        <div className="border border-graphite p-4">
                            <p className="font-bebas text-4xl text-champagne">{study.validation.lintErrors}</p>
                            <p className="mt-2 text-xs uppercase tracking-[0.1em] text-ivory">Erros de lint</p>
                            <p className="mt-2 text-xs leading-5 text-steel">{study.validation.lintWarnings} avisos permaneceram registrados.</p>
                        </div>
                        <div className="border border-graphite p-4">
                            <p className="font-bebas text-4xl text-champagne">OK</p>
                            <p className="mt-2 text-xs uppercase tracking-[0.1em] text-ivory">Build</p>
                            <p className="mt-2 text-xs leading-5 text-steel">Build de produção concluído pelo workflow.</p>
                        </div>
                        <div className="border border-graphite p-4">
                            <p className="font-bebas text-4xl text-champagne">{study.validation.productionAuditVulnerabilities}</p>
                            <p className="mt-2 text-xs uppercase tracking-[0.1em] text-ivory">Vulnerabilidades de produção</p>
                            <p className="mt-2 text-xs leading-5 text-steel">Resultado de npm audit --omit=dev na execução citada.</p>
                        </div>
                    </div>
                    <div className="mt-7 space-y-4 border-l border-graphite pl-5">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ivory">Workflow e commit</p>
                            <p className="mt-2 text-sm leading-6 text-steel">
                                Validate Home Service #{study.validation.workflowNumber} — commit {study.validation.workflowCommit.slice(0, 7)}.
                            </p>
                            <a href={study.validation.workflowUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-champagne hover:text-ivory">
                                Consultar execução <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                            </a>
                        </div>
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ivory">Integração do código</p>
                            <p className="mt-2 text-sm leading-6 text-steel">
                                A PR #{study.validation.releasePullRequest} integrou a linha validada de desenvolvimento em main. Essa integração não habilitou o backend de negócio em Production.
                            </p>
                            <a href={study.validation.releasePullRequestUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-champagne hover:text-ivory">
                                Consultar release <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                            </a>
                        </div>
                    </div>
                    <p className="mt-7 border-l border-bronze/60 pl-4 text-xs leading-6 text-steel">
                        O audit completo também reportou quatro advisories em dependências de desenvolvimento (três moderados e um crítico). A auditoria somente das dependências de produção reportou zero vulnerabilidades. A cadeia de ferramentas continua exigindo atualização e acompanhamento.
                    </p>
                </section>

                <section className="border-t border-graphite py-14 b-md:py-20">
                    <SectionHeading
                        eyebrow="08 / Limitações e próximos desafios"
                        title="O que o protótipo ainda não comprova nem oferece."
                        description="Registrar limites evita apresentar hipóteses de produto, controles técnicos ou um protótipo acadêmico como se fossem resultados comerciais ou garantias operacionais."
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
                                Veja a interface e as decisões técnicas por trás do AgiPerto.
                            </h2>
                            <p className="mt-3 max-w-2xl text-sm leading-6 text-steel">
                                Acesse a vitrine pública ou consulte o repositório para acompanhar a implementação, os testes e o histórico de evolução.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <CaseExternalLink href={study.demoUrl} primary>Interface</CaseExternalLink>
                            <CaseExternalLink href={study.repositoryUrl}>Código</CaseExternalLink>
                        </div>
                    </div>
                </section>
            </article>
        </InteriorPageLayout>
    );
}

export default AgiPertoCaseStudy;
