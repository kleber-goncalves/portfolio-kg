import { useEffect } from "react";
import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Braces,
    Check,
    CircleAlert,
    Database,
    Gauge,
    KeyRound,
    Layers3,
    LockKeyhole,
    Package,
    Server,
    ShieldCheck,
    ShoppingCart,
    Users,
    Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

import InteriorPageLayout from "../../../layouts/InteriorPageLayout";
import { mySalesCaseStudy as study } from "../data/mySalesCase";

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

function MethodTag({ method, path, protectedRoute = false }) {
    const color =
        method === "GET"
            ? "text-sky-300 border-sky-300/25 bg-sky-300/5"
            : method === "POST"
                ? "text-emerald-300 border-emerald-300/25 bg-emerald-300/5"
                : method === "PATCH" || method === "PUT"
                    ? "text-amber-300 border-amber-300/25 bg-amber-300/5"
                    : "text-rose-300 border-rose-300/25 bg-rose-300/5";

    return (
        <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className={["border px-2 py-1 font-mono text-[9px] font-semibold tracking-wide", color].join(" ")}>
                {method}
            </span>
            <code className="min-w-0 break-all text-[11px] text-steel">{path}</code>
            {protectedRoute && (
                <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.1em] text-bronze">
                    <LockKeyhole aria-hidden="true" className="h-3 w-3" />
                    JWT
                </span>
            )}
        </div>
    );
}

function DomainCard({ icon: Icon, number, title, description, routes }) {
    return (
        <article className="flex h-full flex-col border border-graphite bg-carbon/30 p-5 b-md:p-6">
            <div className="flex items-center justify-between">
                <span className="font-bebas text-2xl text-bronze">{number}</span>
                <Icon aria-hidden="true" className="h-5 w-5 text-steel" />
            </div>
            <h3 className="mt-5 font-space text-lg font-semibold text-ivory">{title}</h3>
            <p className="mt-2 min-h-[3.5rem] text-xs leading-6 text-steel">{description}</p>
            <div className="mt-5 space-y-3 border-t border-graphite pt-4">
                {routes.map((route) => (
                    <MethodTag
                        key={route.method + route.path}
                        method={route.method}
                        path={route.path}
                        protectedRoute={route.protectedRoute}
                    />
                ))}
            </div>
        </article>
    );
}

function FlowNode({ number, title, description, icon: Icon }) {
    return (
        <div className="flex min-w-0 flex-1 flex-col border border-graphite bg-carbon/40 p-4 b-md:p-5">
            <div className="flex items-center justify-between">
                <span className="font-bebas text-xl text-bronze">{number}</span>
                <Icon aria-hidden="true" className="h-5 w-5 text-steel" />
            </div>
            <h3 className="mt-4 font-space text-sm font-semibold text-ivory">{title}</h3>
            <p className="mt-2 text-xs leading-5 text-steel">{description}</p>
        </div>
    );
}

function ArchitectureNode({ number, title, detail, icon: Icon }) {
    return (
        <div className="flex min-w-0 flex-1 flex-col items-start border border-graphite bg-obsidian p-4 b-md:p-5">
            <div className="flex w-full items-center justify-between">
                <span className="font-bebas text-xl text-bronze">{number}</span>
                <Icon aria-hidden="true" className="h-5 w-5 text-steel" />
            </div>
            <h3 className="mt-3 font-space text-sm font-semibold text-ivory">{title}</h3>
            <p className="mt-2 text-[11px] leading-5 text-steel">{detail}</p>
        </div>
    );
}

function MySalesCaseStudy({
    entranceKey = 0,
    isRouteTransitioning = false,
    onRouteReady,
    onRouteNavigationElementChange,
}) {
    useEffect(() => {
        onRouteReady?.("/projetos/my-sales");
    }, [onRouteReady]);

    return (
        <InteriorPageLayout
            title={study.title}
            description={study.subtitle}
            entranceKey={entranceKey}
            isRouteTransitioning={isRouteTransitioning}
            onRouteNavigationElementChange={onRouteNavigationElementChange}
            heroContent={<></>}
        >
            <article className="mx-auto w-full page-container px-5 pb-16 b-md:px-10 b-md:pb-24">
                <header className="border-b border-graphite pb-12 pt-8 b-md:pb-16 b-md:pt-4">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-bronze">
                            Estudo de caso · Back-end
                        </span>
                        <span aria-hidden="true" className="h-px w-10 bg-graphite" />
                        <span className="text-[10px] uppercase tracking-[0.16em] text-steel">
                            API REST · Projeto de estudo
                        </span>
                    </div>

                    <div className="grid items-end gap-7 b-md:grid-cols-[minmax(0,1fr)_auto] b-md:gap-10">
                        <div data-route-entrance="title" className="max-w-5xl">
                            <h1 className="font-bebas text-7xl leading-[0.84] tracking-wide text-ivory b-md:text-9xl">
                                MY <span className="text-bronze">SALES</span>
                            </h1>
                            <p
                                data-route-entrance="description"
                                className="mt-5 max-w-2xl font-space text-base leading-7 text-ivory/80 b-md:text-xl"
                            >
                                Uma API modular para organizar usuários, clientes, produtos e pedidos em um fluxo comercial.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 b-md:justify-end">
                            <CaseExternalLink href={study.repositoryUrl} primary>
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

                    <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-graphite py-3 text-[10px] uppercase tracking-[0.14em] text-steel">
                        <span>Node.js</span>
                        <span aria-hidden="true" className="size-1 rounded-full bg-bronze" />
                        <span>TypeScript</span>
                        <span aria-hidden="true" className="size-1 rounded-full bg-bronze" />
                        <span>Express</span>
                        <span aria-hidden="true" className="size-1 rounded-full bg-bronze" />
                        <span>PostgreSQL</span>
                        <span aria-hidden="true" className="size-1 rounded-full bg-bronze" />
                        <span>Redis</span>
                    </div>

                    <div className="mt-8 grid gap-3 sm:grid-cols-2 b-md:grid-cols-4">
                        {[
                            { icon: Users, title: "Usuários", detail: "Cadastro e sessão" },
                            { icon: Users, title: "Clientes", detail: "Relacionamento" },
                            { icon: Package, title: "Produtos", detail: "Preço e estoque" },
                            { icon: ShoppingCart, title: "Pedidos", detail: "Itens e quantidades" },
                        ].map((item, index) => (
                            <div key={item.title} className="border border-graphite bg-carbon/35 p-4">
                                <div className="flex items-center justify-between">
                                    <span className="font-bebas text-xl text-bronze">0{index + 1}</span>
                                    <item.icon aria-hidden="true" className="h-5 w-5 text-steel" />
                                </div>
                                <h2 className="mt-4 font-space text-sm font-semibold text-ivory">{item.title}</h2>
                                <p className="mt-1 text-xs text-steel">{item.detail}</p>
                            </div>
                        ))}
                    </div>

                    <p className="mt-5 max-w-3xl border-l border-bronze/60 pl-4 text-xs leading-6 text-steel">
                        O repositório disponibiliza o código da API, mas não há uma demonstração pública documentada. Os exemplos desta página ilustram contratos e fluxos lidos no código; não são chamadas a um serviço online.
                    </p>
                </header>

                <section className="grid items-start gap-8 border-b border-graphite py-12 b-md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] b-md:gap-14 b-md:py-20">
                    <div>
                        <SectionEyebrow>01 / A proposta</SectionEyebrow>
                        <h2 className="max-w-xl font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            Do cadastro ao pedido, com responsabilidades separadas.
                        </h2>
                    </div>
                    <div>
                        <p className="text-sm leading-7 text-steel b-md:text-base">
                            O My Sales foi criado como exercício de desenvolvimento back-end para praticar a construção de uma API de gestão comercial. A aplicação reúne operações que se conectam: usuários acessam o sistema, clientes são registrados, produtos mantêm preço e quantidade, e pedidos relacionam clientes aos itens vendidos.
                        </p>
                        <p className="mt-4 text-sm leading-7 text-steel b-md:text-base">
                            A proposta não é apresentar um ERP pronto para operação, mas demonstrar como dividir uma aplicação em módulos, validar entradas, persistir relações e concentrar regras de negócio em serviços.
                        </p>
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="max-w-3xl">
                        <SectionEyebrow>02 / Fluxo de negócio</SectionEyebrow>
                        <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            O pedido conecta os principais recursos.
                        </h2>
                        <p className="mt-5 max-w-2xl text-sm leading-7 text-steel">
                            Ao receber um pedido, o serviço verifica se o cliente e os produtos existem, confere a quantidade disponível, recupera o preço cadastrado e registra os itens. Depois, atualiza o estoque dos produtos.
                        </p>
                    </div>

                    <div className="mt-8 grid gap-2 sm:grid-cols-2 b-md:grid-cols-4">
                        <FlowNode number="01" title="Identificar" description="O cliente e os produtos precisam existir." icon={Users}/>
                        <FlowNode number="02" title="Conferir" description="O serviço verifica o estoque disponível." icon={Check}/>
                        <FlowNode number="03" title="Registrar" description="O pedido e seus itens são persistidos." icon={Database}/>
                        <FlowNode number="04" title="Atualizar" description="A quantidade de cada produto é reduzida." icon={Package}/>
                    </div>

                    <div className="mt-7 grid gap-5 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-10">
                        <div className="flex flex-col justify-center">
                            <p className="text-[10px] uppercase tracking-[0.18em] text-bronze">Exemplo de requisição</p>
                            <h3 className="mt-3 font-space text-xl font-semibold text-ivory">POST /orders</h3>
                            <p className="mt-3 text-xs leading-6 text-steel">
                                O corpo envia o identificador do cliente e a lista de produtos com quantidades. O preço é recuperado do cadastro do produto no serviço, em vez de confiar no valor informado pelo cliente da API.
                            </p>
                        </div>
                        <pre className="overflow-x-auto border border-graphite bg-[#090909] p-5 text-xs leading-6 text-ivory/85"><code>{JSON.stringify({
                            customer_id: "42",
                            products: [
                                { id: "7", quantity: 2 },
                                { id: "12", quantity: 1 },
                            ],
                        }, null, 2)}</code></pre>
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="grid gap-7 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-14">
                        <div>
                            <SectionEyebrow>03 / Módulos da API</SectionEyebrow>
                            <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                                Quatro módulos. Um fluxo comercial.
                            </h2>
                            <p className="mt-5 text-sm leading-7 text-steel">
                                Cada recurso possui rotas, controladores, serviços e acesso a dados próprios. A organização modular ajuda a localizar responsabilidades e regras.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <DomainCard number="01" title="Usuários" description="Cadastro, autenticação por sessão, perfil, avatar e recuperação de senha." icon={Users} routes={[
                                { method: "POST", path: "/users" },
                                { method: "POST", path: "/sessions" },
                                { method: "GET", path: "/profiles", protectedRoute: true },
                            ]}/>
                            <DomainCard number="02" title="Clientes" description="Cadastro, consulta, atualização, exclusão e listagem paginada." icon={Users} routes={[
                                { method: "GET", path: "/customers" },
                                { method: "POST", path: "/customers", protectedRoute: true },
                                { method: "PATCH", path: "/customers/:id", protectedRoute: true },
                            ]}/>
                            <DomainCard number="03" title="Produtos" description="Consulta, criação, alteração e remoção de produtos com preço e estoque." icon={Package} routes={[
                                { method: "GET", path: "/products" },
                                { method: "POST", path: "/products", protectedRoute: true },
                                { method: "PUT", path: "/products/:id", protectedRoute: true },
                            ]}/>
                            <DomainCard number="04" title="Pedidos" description="Criação do pedido, associação de itens e consulta pelo identificador." icon={ShoppingCart} routes={[
                                { method: "POST", path: "/orders", protectedRoute: true },
                                { method: "GET", path: "/orders/:id", protectedRoute: true },
                            ]}/>
                        </div>
                    </div>
                    <div className="mt-6 border-l border-graphite pl-4 text-xs leading-6 text-steel">
                        Rotas complementares incluem recuperação de senha, atualização de perfil, upload de avatar e entrega dos arquivos enviados. A marcação JWT acima indica os caminhos onde o middleware de autenticação aparece no código.
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="max-w-3xl">
                        <SectionEyebrow>04 / Arquitetura</SectionEyebrow>
                        <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            Da requisição à persistência.
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-steel">
                            O servidor Express monta as rotas e middlewares. Os controladores recebem a requisição, os serviços concentram operações de negócio e os repositórios/TypeORM fazem o acesso ao PostgreSQL. Redis é utilizado para cache da listagem de produtos e limitação de requisições.
                        </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-2 b-md:flex-row b-md:items-stretch">
                        <ArchitectureNode number="01" title="HTTP + Express" detail="Rotas, JSON, CORS e middlewares." icon={Server}/>
                        <div className="flex items-center justify-center py-1 text-bronze b-md:px-1">
                            <ArrowRight aria-hidden="true" className="hidden h-4 w-4 b-md:block"/>
                            <ArrowDown aria-hidden="true" className="h-4 w-4 b-md:hidden"/>
                        </div>
                        <ArchitectureNode number="02" title="Controllers" detail="Interpretação da requisição e resposta HTTP." icon={Braces}/>
                        <div className="flex items-center justify-center py-1 text-bronze b-md:px-1">
                            <ArrowRight aria-hidden="true" className="hidden h-4 w-4 b-md:block"/>
                            <ArrowDown aria-hidden="true" className="h-4 w-4 b-md:hidden"/>
                        </div>
                        <ArchitectureNode number="03" title="Services" detail="Regras de negócio, validações e orquestração." icon={Workflow}/>
                        <div className="flex items-center justify-center py-1 text-bronze b-md:px-1">
                            <ArrowRight aria-hidden="true" className="hidden h-4 w-4 b-md:block"/>
                            <ArrowDown aria-hidden="true" className="h-4 w-4 b-md:hidden"/>
                        </div>
                        <ArchitectureNode number="04" title="Repositories" detail="Consultas e persistência com TypeORM." icon={Layers3}/>
                        <div className="flex items-center justify-center py-1 text-bronze b-md:px-1">
                            <ArrowRight aria-hidden="true" className="hidden h-4 w-4 b-md:block"/>
                            <ArrowDown aria-hidden="true" className="h-4 w-4 b-md:hidden"/>
                        </div>
                        <ArchitectureNode number="05" title="Dados" detail="PostgreSQL e Redis." icon={Database}/>
                    </div>

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        <div className="border border-graphite p-5">
                            <div className="flex items-center gap-2 text-bronze">
                                <Database aria-hidden="true" className="h-4 w-4"/>
                                <h3 className="font-space text-sm font-semibold text-ivory">PostgreSQL + TypeORM</h3>
                            </div>
                            <p className="mt-3 text-xs leading-6 text-steel">
                                Entidades relacionais, repositórios e migrations versionam a estrutura de dados e suas relações.
                            </p>
                        </div>
                        <div className="border border-graphite p-5">
                            <div className="flex items-center gap-2 text-bronze">
                                <Gauge aria-hidden="true" className="h-4 w-4"/>
                                <h3 className="font-space text-sm font-semibold text-ivory">Redis</h3>
                            </div>
                            <p className="mt-3 text-xs leading-6 text-steel">
                                A listagem de produtos utiliza cache; as operações de criação, atualização e exclusão invalidam a chave da lista.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="grid gap-7 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-14">
                        <div>
                            <SectionEyebrow>05 / Modelo de dados</SectionEyebrow>
                            <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl">
                                O pedido relaciona cliente e produtos.
                            </h2>
                            <p className="mt-5 text-sm leading-7 text-steel">
                                A tabela de associação registra cada item do pedido, incluindo preço e quantidade. Assim, um pedido pode reunir vários produtos e cada produto pode aparecer em diferentes pedidos.
                            </p>
                        </div>

                        <div className="border border-graphite bg-carbon/25 p-4 b-md:p-6">
                            <div className="grid gap-3 sm:grid-cols-3">
                                <div className="border border-graphite bg-obsidian p-4">
                                    <span className="text-[9px] uppercase tracking-[0.16em] text-bronze">Entidade</span>
                                    <h3 className="mt-2 font-space text-sm font-semibold text-ivory">Customer</h3>
                                    <p className="mt-2 text-[11px] leading-5 text-steel">id · name · email</p>
                                </div>
                                <div className="flex flex-col justify-center border border-bronze/40 bg-obsidian p-4">
                                    <span className="text-[9px] uppercase tracking-[0.16em] text-bronze">Entidade</span>
                                    <h3 className="mt-2 font-space text-sm font-semibold text-ivory">Order</h3>
                                    <p className="mt-2 text-[11px] leading-5 text-steel">id · customer_id · created_at</p>
                                </div>
                                <div className="border border-graphite bg-obsidian p-4">
                                    <span className="text-[9px] uppercase tracking-[0.16em] text-bronze">Entidade</span>
                                    <h3 className="mt-2 font-space text-sm font-semibold text-ivory">Product</h3>
                                    <p className="mt-2 text-[11px] leading-5 text-steel">id · name · price · quantity</p>
                                </div>
                            </div>
                            <div className="my-3 flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.12em] text-steel">
                                <span>1 cliente</span>
                                <span className="h-px flex-1 bg-graphite"/>
                                <span>vários pedidos</span>
                            </div>
                            <div className="mx-auto max-w-sm border border-bronze/40 bg-obsidian p-4">
                                <span className="text-[9px] uppercase tracking-[0.16em] text-bronze">Tabela de associação</span>
                                <h3 className="mt-2 font-space text-sm font-semibold text-ivory">OrdersProducts</h3>
                                <p className="mt-2 text-[11px] leading-5 text-steel">order_id · product_id · price · quantity</p>
                            </div>
                            <p className="mt-4 text-[10px] leading-5 text-steel">
                                Representação simplificada das entidades encontradas no código. User é a conta de acesso; Customer é o cadastro comercial associado aos pedidos.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="border-b border-graphite py-12 b-md:py-20">
                    <div className="max-w-3xl">
                        <SectionEyebrow>06 / Controles implementados</SectionEyebrow>
                        <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl c-lg:text-5xl">
                            Fundamentos de autenticação e proteção.
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-steel">
                            O código reúne mecanismos comuns em APIs back-end: autenticação por token, hash de senha, validação de entrada e serviços auxiliares de cache e limitação de requisições.
                        </p>
                    </div>

                    <div className="mt-8 grid gap-3 sm:grid-cols-2 b-md:grid-cols-4">
                        {[
                            { icon: KeyRound, title: "Senha e sessão", detail: "bcrypt armazena o hash da senha; JWT identifica a sessão e tem expiração configurada." },
                            { icon: ShieldCheck, title: "Validação", detail: "Celebrate e Joi validam parâmetros e corpos em rotas selecionadas." },
                            { icon: Gauge, title: "Rate limiting", detail: "Redis limita requisições por IP; há um limitador em memória como fallback." },
                            { icon: Database, title: "Cache", detail: "Redis guarda a listagem de produtos e a chave é invalidada nas operações de escrita." },
                        ].map((item) => (
                            <div key={item.title} className="border border-graphite p-5">
                                <item.icon aria-hidden="true" className="h-5 w-5 text-bronze"/>
                                <h3 className="mt-4 font-space text-sm font-semibold text-ivory">{item.title}</h3>
                                <p className="mt-2 text-xs leading-6 text-steel">{item.detail}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="grid gap-7 py-12 b-md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] b-md:gap-14 b-md:py-20">
                    <div>
                        <SectionEyebrow>07 / Limites e próximos passos</SectionEyebrow>
                        <h2 className="font-space text-3xl font-semibold leading-[1.08] tracking-tight text-ivory b-md:text-4xl">
                            O que ainda precisa evoluir.
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {study.limitations.map((item) => (
                            <div key={item.title} className="border-l border-graphite pl-4">
                                <div className="flex items-start gap-2">
                                    <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-bronze"/>
                                    <h3 className="text-sm font-semibold text-ivory">{item.title}</h3>
                                </div>
                                <p className="mt-2 text-xs leading-6 text-steel">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="border-y border-bronze/40 bg-carbon/40 px-5 py-8 b-md:px-10 b-md:py-10">
                    <div className="flex flex-col gap-5 b-md:flex-row b-md:items-center b-md:justify-between">
                        <div>
                            <SectionEyebrow>Explore o código</SectionEyebrow>
                            <h2 className="font-space text-2xl font-semibold text-ivory b-md:text-3xl">
                                Conheça o My Sales.
                            </h2>
                            <p className="mt-2 text-xs text-steel">O repositório é a fonte de implementação e evolução do projeto.</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <CaseExternalLink href={study.repositoryUrl} primary>
                                Ver repositório
                            </CaseExternalLink>
                            <Link
                                to="/projetos"
                                className="inline-flex min-h-11 items-center gap-2 px-2 py-2 text-xs uppercase tracking-[0.1em] text-steel transition-colors hover:text-champagne"
                            >
                                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                                Voltar aos projetos
                            </Link>
                        </div>
                    </div>
                </section>
            </article>
        </InteriorPageLayout>
    );
}

export default MySalesCaseStudy;
