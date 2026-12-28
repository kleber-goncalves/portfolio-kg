import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import InteriorPageLayout from "../../../layouts/InteriorPageLayout";
import ImageFrame from "../../../components/ui/image-frame";
import ImageGallery from "../../../components/ui/image-gallery";
import { agipertoCaseStudy as study } from "../data/agipertoCase";
import { agipertoVisuals } from "../data/agipertoVisuals";

const VISITOR_FEATURES = [
    "Pesquisar por serviço, categoria ou município.",
    "Consultar detalhes, preços e informações públicas do profissional.",
    "Iniciar uma solicitação de orçamento pelo WhatsApp.",
];

const PROFESSIONAL_FEATURES = [
    "Editar o próprio perfil e os serviços publicados.",
    "Gerenciar imagens, preços, categorias e municípios atendidos.",
    "Consultar um resumo dos próprios serviços e sua organização.",
];

const ARCHITECTURE_LAYERS = [
    {
        number: "01",
        title: "Interface",
        detail: "React apresenta a experiência e envia requisições para a própria origem.",
    },
    {
        number: "02",
        title: "Gateway",
        detail: "Vercel Functions validam a entrada e assinam a comunicação entre servidores.",
    },
    {
        number: "03",
        title: "Regras de negócio",
        detail: "Google Apps Script valida sessão, permissões e operações.",
    },
    {
        number: "04",
        title: "Dados e arquivos",
        detail: "Google Sheets mantém os registros; Google Drive armazena imagens.",
    },
];

const SECURITY_HIGHLIGHTS = [
    {
        title: "Senha e sessão",
        description: "Argon2id no gateway Node e cookies de sessão com HttpOnly, Secure e SameSite.",
    },
    {
        title: "Comunicação assinada",
        description: "HMAC-SHA-256 com timestamp, nonce, requestId e digest do payload.",
    },
    {
        title: "Permissões no servidor",
        description: "Sessão, papel e propriedade do recurso são verificados fora do navegador.",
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

function FeatureList({ items }) {
    return (
        <ul className="mt-6 grid gap-3">
            {items.map((item, index) => (
                <li key={item} className="grid grid-cols-[1.8rem_minmax(0,1fr)] gap-3 border-t border-graphite pt-3">
                    <span className="font-bebas text-lg text-bronze">
                        0{index + 1}
                    </span>
                    <span className="text-sm leading-6 text-ivory/85">
                        {item}
                    </span>
                </li>
            ))}
        </ul>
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
            title="AgiPerto"
            description={study.subtitle}
            entranceKey={entranceKey}
            isRouteTransitioning={isRouteTransitioning}
            onRouteNavigationElementChange={onRouteNavigationElementChange}
            heroContent={
                <header className="mx-auto w-full page-container px-5 pb-12 pt-8 b-md:px-10 b-md:pb-16 b-md:pt-4">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-bronze">
                            Estudo de caso · Serviços locais
                        </span>
                        <span aria-hidden="true" className="h-px w-10 bg-graphite" />
                        <span className="text-[10px] uppercase tracking-[0.16em] text-steel">
                            Protótipo acadêmico
                        </span>
                    </div>

                    <div className="grid items-end gap-6 b-md:grid-cols-[minmax(0,1fr)_auto] b-md:gap-10">
                        <div data-route-entrance="title" className="max-w-5xl">
                            <h1 className="font-bebas text-6xl leading-[0.88] tracking-wide text-ivory b-md:text-8xl c-lg:text-9xl">
                                AGI<span className="text-bronze">PERTO</span>
                            </h1>
                            <p
                                data-route-entrance="description"
                                className="mt-5 max-w-2xl font-space text-base leading-7 text-ivory/80 b-md:text-xl"
                            >
                                Um diretório digital para descobrir serviços locais e iniciar contato direto com profissionais.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 b-md:justify-end">
                            <CaseExternalLink href={study.demoUrl} primary>
                                Abrir vitrine
                            </CaseExternalLink>
                            <CaseExternalLink href={study.repositoryUrl}>
                                Ver repositório
                            </CaseExternalLink>
                        </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-graphite py-3 text-[10px] uppercase tracking-[0.14em] text-steel">
                        <span>Descoberta local</span>
                        <span aria-hidden="true" className="size-1 rounded-full bg-bronze" />
                        <span>Full-stack</span>
                        <span aria-hidden="true" className="size-1 rounded-full bg-bronze" />
                        <span>Segurança aplicada</span>
                    </div>

                    <div className="mt-7">
                        <ImageFrame
                            src={agipertoVisuals.cover.src}
                            alt={agipertoVisuals.cover.alt}
                            caption={agipertoVisuals.cover.caption}
                            aspectRatio="16 / 8.5"
                            sizes="(max-width: 768px) 100vw, 88vw"
                            loading="eager"
                            fetchPriority="high"
                            fit="contain"
                            placeholderLabel="Captura de apresentação do AgiPerto"
                        />
                    </div>

                    <p className="mt-5 max-w-4xl border-l border-bronze/60 pl-4 text-xs leading-6 text-steel">
                        A demonstração pública apresenta a vitrine. Cadastro, sessão e gestão integrada foram preparados no ambiente Preview, com dados fictícios; essas operações não estão habilitadas no site público de produção.
                    </p>
                </header>
            }
        >
            <article className="mx-auto w-full page-container px-5 pb-16 b-md:px-10 b-md:pb-24">
                <StorySection
                    number="01"
                    eyebrow="A proposta"
                    title="Encontrar um serviço deveria ser mais simples."
                    description="O AgiPerto explora a ideia de reunir, em um só diretório, serviços e informações públicas de profissionais que hoje podem estar espalhadas por indicações, grupos e redes sociais. Capelinha/MG foi usada como referência territorial do protótipo; a demanda local ainda precisa ser validada com moradores e profissionais."
                    image={agipertoVisuals.gallery.catalogo.src}
                    imageAlt={agipertoVisuals.gallery.catalogo.alt}
                    caption={agipertoVisuals.gallery.catalogo.caption}
                />

                <section className="grid items-center gap-7 border-b border-graphite py-12 b-md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] b-md:gap-14 b-md:py-20">
                    <div>
                        <SectionEyebrow>02 / Jornada do visitante</SectionEyebrow>
                        <h2 className="max-w-xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            Descobrir. Conhecer. Contatar.
                        </h2>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-steel b-md:text-base">
                            A experiência pública conduz a pessoa da pesquisa até o canal do profissional, sem intermediar a negociação.
                        </p>

                        <ol className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5">
                            {study.journey.map((step) => (
                                <li key={step.number} className="border-t border-graphite pt-3">
                                    <span className="font-bebas text-xl text-bronze">
                                        {step.number}
                                    </span>
                                    <h3 className="mt-1 font-space text-sm font-semibold text-ivory">
                                        {step.title}
                                    </h3>
                                    <p className="mt-1 text-xs leading-5 text-steel">
                                        {step.title === "Descobrir"
                                            ? "Pesquise e filtre por categoria ou município."
                                            : step.title === "Conhecer"
                                                ? "Consulte o serviço e o perfil público."
                                                : step.title === "Comparar"
                                                    ? "Veja outras opções e informações disponíveis."
                                                    : "Siga para o WhatsApp do profissional."}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div className="min-w-0">
                        <ImageGallery
                            label="Etapas da experiência pública do AgiPerto"
                            columns={2}
                            className="gap-4"
                        >
                            <ImageFrame
                                src={agipertoVisuals.gallery.detalheServico.src}
                                alt={agipertoVisuals.gallery.detalheServico.alt}
                                caption={agipertoVisuals.gallery.detalheServico.caption}
                                aspectRatio="16 / 11"
                                sizes="(max-width: 768px) 100vw, 48vw"
                                placeholderLabel="Captura de detalhes de serviço"
                                className="col-span-2"
                            />
                            <ImageFrame
                                src={agipertoVisuals.gallery.perfilProfissional.src}
                                alt={agipertoVisuals.gallery.perfilProfissional.alt}
                                caption={agipertoVisuals.gallery.perfilProfissional.caption}
                                aspectRatio="4 / 5"
                                sizes="(max-width: 768px) 45vw, 22vw"
                                placeholderLabel="Captura de perfil profissional"
                            />
                            <ImageFrame
                                src={agipertoVisuals.gallery.contato.src}
                                alt={agipertoVisuals.gallery.contato.alt}
                                caption={agipertoVisuals.gallery.contato.caption}
                                aspectRatio="4 / 5"
                                sizes="(max-width: 768px) 45vw, 22vw"
                                placeholderLabel="Captura do fluxo de contato"
                            />
                        </ImageGallery>
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="grid gap-8 b-md:grid-cols-2 b-md:gap-12">
                        <div>
                            <SectionEyebrow>03 / Para quem procura</SectionEyebrow>
                            <h2 className="font-space text-2xl font-semibold leading-tight text-ivory b-md:text-3xl">
                                Uma vitrine para encontrar e conhecer.
                            </h2>
                            <FeatureList items={VISITOR_FEATURES} />
                            <div className="mt-7">
                                <ImageFrame
                                    src={agipertoVisuals.gallery.catalogo.src}
                                    alt={agipertoVisuals.gallery.catalogo.alt}
                                    caption="Catálogo público — captura real aguardando inclusão."
                                    aspectRatio="16 / 10"
                                    sizes="(max-width: 768px) 100vw, 44vw"
                                    placeholderLabel="Captura do catálogo público"
                                />
                            </div>
                        </div>

                        <div className="border-t border-graphite pt-7 b-md:border-l b-md:border-t-0 b-md:pl-10 b-md:pt-0">
                            <SectionEyebrow>04 / Para quem oferece</SectionEyebrow>
                            <h2 className="font-space text-2xl font-semibold leading-tight text-ivory b-md:text-3xl">
                                Uma área para organizar a própria oferta.
                            </h2>
                            <FeatureList items={PROFESSIONAL_FEATURES} />
                            <div className="mt-7">
                                <ImageFrame
                                    src={agipertoVisuals.gallery.dashboard.src}
                                    alt={agipertoVisuals.gallery.dashboard.alt}
                                    caption="Área profissional — fluxo demonstrativo em ambiente Preview."
                                    aspectRatio="16 / 10"
                                    sizes="(max-width: 768px) 100vw, 44vw"
                                    placeholderLabel="Captura da área profissional"
                                />
                            </div>
                            <p className="mt-3 text-xs leading-5 text-steel">
                                Esta experiência foi preparada em Preview com dados fictícios; não está disponível na vitrine pública de produção.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="grid gap-8 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-14">
                        <div>
                            <SectionEyebrow>05 / Por trás da experiência</SectionEyebrow>
                            <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl">
                                Uma aplicação dividida por responsabilidades.
                            </h2>
                            <p className="mt-5 text-sm leading-7 text-steel">
                                A interface não conversa diretamente com a planilha. Um gateway recebe as requisições e encaminha operações assinadas para o backend, que aplica as regras e acessa os dados.
                            </p>
                        </div>

                        <ol className="grid gap-px border border-graphite bg-graphite sm:grid-cols-2">
                            {ARCHITECTURE_LAYERS.map((layer) => (
                                <li key={layer.number} className="bg-obsidian p-5 b-md:p-6">
                                    <span className="font-bebas text-2xl text-bronze">
                                        {layer.number}
                                    </span>
                                    <h3 className="mt-3 font-space text-base font-semibold text-ivory">
                                        {layer.title}
                                    </h3>
                                    <p className="mt-2 text-xs leading-5 text-steel">
                                        {layer.detail}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div className="mt-10">
                        <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-bronze">
                            Controles implementados
                        </p>
                        <div className="grid gap-px border border-graphite bg-graphite b-md:grid-cols-3">
                            {SECURITY_HIGHLIGHTS.map((item) => (
                                <div key={item.title} className="bg-obsidian p-5 b-md:p-6">
                                    <h3 className="font-space text-sm font-semibold text-ivory">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-xs leading-5 text-steel">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-5 border-l border-bronze/60 pl-4 text-xs leading-6 text-steel">
                            São controles implementados no protótipo. Eles não equivalem a auditoria independente, pentest documentado, certificação ou aprovação para uso com dados reais.
                        </p>
                    </div>
                </section>

                <section className="grid gap-7 py-12 b-md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] b-md:gap-14 b-md:py-20">
                    <div>
                        <SectionEyebrow>06 / Escopo e transparência</SectionEyebrow>
                        <h2 className="max-w-xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl">
                            O que o protótipo ainda não comprova.
                        </h2>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="border-l border-graphite pl-4">
                            <h3 className="text-sm font-semibold text-ivory">Demanda local</h3>
                            <p className="mt-2 text-xs leading-6 text-steel">
                                Capelinha/MG é referência do protótipo. A hipótese de mercado ainda depende de pesquisa de campo.
                            </p>
                        </div>
                        <div className="border-l border-graphite pl-4">
                            <h3 className="text-sm font-semibold text-ivory">Dados de demonstração</h3>
                            <p className="mt-2 text-xs leading-6 text-steel">
                                Os cenários de cadastro e gestão usam dados fictícios e não representam profissionais reais.
                            </p>
                        </div>
                        <div className="border-l border-graphite pl-4">
                            <h3 className="text-sm font-semibold text-ivory">Contratação</h3>
                            <p className="mt-2 text-xs leading-6 text-steel">
                                Não há pagamento, agendamento ou contratação dentro da plataforma; a conversa segue pelo WhatsApp.
                            </p>
                        </div>
                        <div className="border-l border-graphite pl-4">
                            <h3 className="text-sm font-semibold text-ivory">Garantia de segurança</h3>
                            <p className="mt-2 text-xs leading-6 text-steel">
                                Os controles não foram avaliados por auditoria independente nem por teste de carga.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="border-y border-bronze/40 bg-carbon/40 px-5 py-8 b-md:px-10 b-md:py-10">
                    <div className="flex flex-col gap-5 b-md:flex-row b-md:items-center b-md:justify-between">
                        <div>
                            <SectionEyebrow>Conheça o projeto</SectionEyebrow>
                            <h2 className="font-space text-2xl font-semibold text-ivory b-md:text-3xl">
                                Explore o AgiPerto.
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <CaseExternalLink href={study.demoUrl} primary>
                                Abrir vitrine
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

export default AgiPertoCaseStudy;
