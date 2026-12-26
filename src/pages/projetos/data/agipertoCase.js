export const agipertoCaseStudy = {
    title: "AgiPerto — Conecta Local",
    eyebrow: "Estudo de caso 02 · Serviços locais e desenvolvimento full-stack",
    subtitle: "Um diretório regional para aproximar quem procura serviços de quem os oferece.",
    introduction:
        "Protótipo acadêmico que explora uma jornada simples de descoberta local: pesquisar serviços, conhecer profissionais, consultar informações públicas e iniciar um pedido de orçamento pelo WhatsApp. Por trás da interface, o projeto reúne React, Vercel Functions, Google Apps Script, Sheets e Drive.",
    demoUrl: "https://agiperto.vercel.app/",
    repositoryUrl: "https://github.com/kleber-goncalves/home-service",
    previewUrl: "https://home-service-64091fhrv-kleber-goncalves-s-projects.vercel.app/",
    owner: "Desenvolvimento e manutenção do repositório: Kleber Gonçalves.",
    metrics: [
        {
            value: "10",
            label: "abas operacionais no Google Sheets",
            description:
                "Estrutura utilizada pelo backend integrado. A modelagem de referência prevê outras entidades e não deve ser confundida com a implementação operacional completa.",
        },
        {
            value: "5.571",
            label: "municípios sincronizados",
            description:
                "Registros geográficos sincronizados a partir da API do IBGE em 10/12/2026. Isso não significa que existam profissionais ou serviços cadastrados em todos eles.",
        },
        {
            value: "15 s",
            label: "intervalo inicial de revalidação",
            description:
                "O catálogo consulta novamente a fonte enquanto a aba está visível; não é atualização em tempo real nem garantia de latência.",
        },
    ],
    journey: [
        {
            number: "01",
            title: "Descobrir",
            description:
                "O visitante pesquisa um serviço usando palavras comuns e reduz os resultados por categoria ou município.",
        },
        {
            number: "02",
            title: "Conhecer",
            description:
                "A página de serviço apresenta informações públicas, modalidade de preço, imagens e o perfil do profissional responsável.",
        },
        {
            number: "03",
            title: "Comparar",
            description:
                "O diretório e os perfis individuais ajudam a consultar outros profissionais e os serviços publicados por cada perfil.",
        },
        {
            number: "04",
            title: "Entrar em contato",
            description:
                "O visitante prepara uma solicitação de orçamento e segue para o WhatsApp público do profissional. A negociação acontece fora da plataforma.",
        },
    ],
    features: [
        {
            title: "Catálogo e busca lexical",
            tag: "Descoberta",
            description:
                "Pesquisa local por termos relacionados a serviços, categorias, descrições, nome público e localidade. A implementação normaliza texto e utiliza pontuação, sinônimos, prefixos e tolerância limitada a erros; não é busca semântica por IA.",
        },
        {
            title: "Categorias e municípios",
            tag: "Localização",
            description:
                "Filtros por categoria e cidade, com consulta de municípios baseada em dados do IBGE e resolução de CEP via ViaCEP. A lista geográfica não representa disponibilidade de profissionais em cada município.",
        },
        {
            title: "Detalhes e perfis públicos",
            tag: "Transparência",
            description:
                "Páginas individuais apresentam os campos autorizados do serviço e do profissional. O perfil público sanitiza os dados e pagina os serviços em lotes de até 12 por chamada.",
        },
        {
            title: "Orçamento pelo WhatsApp",
            tag: "Contato",
            description:
                "A interface organiza as informações da solicitação e abre o canal público do profissional. O portal não recebe nem acompanha a conversa e não confirma contratação.",
        },
        {
            title: "Painel do profissional",
            tag: "Gestão",
            description:
                "Cadastro demonstrativo, login, sessão, edição de perfil e gerenciamento dos próprios serviços: criar, editar, publicar, pausar e remover logicamente.",
        },
        {
            title: "Imagens e preços",
            tag: "Conteúdo",
            description:
                "Upload, substituição e remoção de imagens de perfil e serviços, com arquivos no Drive e entrega por gateway. Os serviços aceitam modalidades de preço fixo, a partir de, negociável, sob consulta ou não informado.",
        },
        {
            title: "Indicadores de gestão",
            tag: "Painel",
            description:
                "O dashboard resume os serviços do próprio profissional, sua distribuição por categoria e cidade, status e cobertura de imagens. Não mede visitas, cliques, procura ou conversões.",
        },
    ],
    architecture: [
        {
            title: "Frontend — React e Vite",
            description:
                "React 19, JavaScript/JSX, Vite 8 e Tailwind CSS 4. O navegador chama endpoints de mesma origem e não acessa diretamente o Web App do Apps Script.",
        },
        {
            title: "Gateway — Vercel Functions",
            description:
                "Recebe as requisições HTTP, valida formato, origem, tamanho e allowlist, aplica controles de borda e assina a comunicação server-to-server. Não é a autoridade das regras de negócio.",
        },
        {
            title: "Backend de negócio — Google Apps Script",
            description:
                "Valida assinatura e nonce, sessão, papel, propriedade e regras de domínio. Coordena leituras e gravações no Sheets e operações de arquivos/permissões no Drive.",
        },
        {
            title: "Persistência — Sheets e Drive",
            description:
                "Dez abas operacionais armazenam usuários, profissionais, sessões, códigos, categorias, cidades, serviços, relações, imagens e auditoria. O Drive armazena os arquivos; os IDs privados não são expostos ao navegador.",
        },
        {
            title: "Serviços de dados externos",
            description:
                "A API de Localidades do IBGE alimenta o catálogo de municípios e o ViaCEP auxilia a resolução do município. Os dados geográficos são referências de localização, não cadastros de oferta.",
        },
    ],
    securityControls: [
        {
            title: "Derivação de senha",
            description:
                "O gateway Node da Vercel utiliza Argon2id via hash-wasm. A senha não é derivada no Apps Script; o registro de senha é validado e armazenado no fluxo de negócio sem enviar o hash em resposta ao navegador.",
        },
        {
            title: "Assinatura entre servidores",
            description:
                "HMAC-SHA-256 vincula ação, timestamp, nonce, requestId e hash do payload. O Apps Script rejeita chamadas sem assinatura válida, expiradas ou com nonce já utilizado.",
        },
        {
            title: "Sessão e proteção CSRF",
            description:
                "O gateway emite cookie de sessão HttpOnly, Secure e SameSite=Strict. O token CSRF é derivado por HMAC e comparado com timingSafeEqual no runtime Node.",
        },
        {
            title: "Autorização e propriedade",
            description:
                "O Apps Script verifica a sessão, o estado da conta, o papel e a propriedade do recurso em operações protegidas. O frontend não é a autoridade para decidir permissões.",
        },
        {
            title: "Validação e observabilidade",
            description:
                "O gateway valida contratos e ações permitidas; Zod é utilizado em schemas. Logs estruturados correlacionam requestId e durações, com allowlist e remoção de dados sensíveis antes da resposta pública.",
        },
    ],
    contributions: [
        {
            pr: 15,
            title: "Integração do fluxo principal de autenticação e sessão",
            description:
                "Cadastro demonstrativo, login, cookie HttpOnly, validação de sessão e controles do gateway.",
            url: "https://github.com/kleber-goncalves/home-service/pull/15",
        },
        {
            pr: 72,
            title: "Modalidades de preço dos serviços",
            description:
                "Validação de modalidades, transporte de valores em centavos e preservação do contrato público.",
            url: "https://github.com/kleber-goncalves/home-service/pull/72",
        },
        {
            pr: 74,
            title: "Perfil público individual do profissional",
            description:
                "Projeção de campos públicos sanitizados e paginação dos serviços publicados.",
            url: "https://github.com/kleber-goncalves/home-service/pull/74",
        },
        {
            pr: 83,
            title: "Instrumentação de desempenho",
            description:
                "Métricas de gateway, locks, leituras/gravações no Sheets e operações de permissão no Drive.",
            url: "https://github.com/kleber-goncalves/home-service/pull/83",
        },
        {
            pr: 84,
            title: "Correlação e sanitização de métricas",
            description:
                "Correlação por requestId e validação de uma allowlist de métricas sem expor payloads, tokens ou dados privados.",
            url: "https://github.com/kleber-goncalves/home-service/pull/84",
        },
        {
            pr: 85,
            title: "Índices de imagens por execução",
            description:
                "Redução de leituras repetidas da aba IMAGENS durante consultas do catálogo e da área profissional.",
            url: "https://github.com/kleber-goncalves/home-service/pull/85",
        },
        {
            pr: 88,
            title: "Revalidação adaptativa do catálogo",
            description:
                "Timer compartilhado de 15 segundos, suspensão em aba oculta, single-flight e nova consulta ao recuperar foco/visibilidade.",
            url: "https://github.com/kleber-goncalves/home-service/pull/88",
        },
    ],
    validation: {
        workflowName: "Validate Home Service",
        workflowNumber: 1782,
        workflowRun: 49339132222,
        workflowUrl: "https://github.com/kleber-goncalves/home-service/actions/runs/49339132222",
        workflowCommit: "03acb17e215807fc8d1063d3c91196dfe44090de",
        testCount: 346,
        testSuiteCount: 12,
        lintErrors: 0,
        lintWarnings: 7,
        build: "success",
        productionAuditVulnerabilities: 0,
        fullAuditFindings: 4,
        fullAuditSummary: "3 moderadas e 1 crítica, localizadas em dependências da cadeia de ferramentas de desenvolvimento.",
        releasePullRequest: 89,
        releasePullRequestUrl: "https://github.com/kleber-goncalves/home-service/pull/89",
        summary:
            "O workflow de validação do commit de referência concluiu as 12 suítes, com 346 testes aprovados, ESLint sem erros e build concluído. O audit de dependências de produção encontrou zero vulnerabilidades; o relatório completo também identificou quatro advisories em dependências de desenvolvimento.",
    },
    limitations: [
        "É um protótipo acadêmico com dados fictícios. A hipótese de demanda regional ainda não foi validada por pesquisa de campo; Capelinha/MG é referência geográfica do projeto, não evidência de mercado validado.",
        "A URL pública agiperto.vercel.app funciona como vitrine da interface. O gateway de negócio responde somente em ambiente Vercel Preview; a Production não habilita cadastro, sessão ou operações integradas.",
        "O diretório geral é derivado de uma amostra limitada a até 100 serviços públicos. Não equivale a uma listagem completa de toda a aba de profissionais.",
        "Não há painel administrativo funcional, gestão administrativa de categorias/cidades, denúncias ou moderação integrada.",
        "Confirmação de cadastro e alteração de e-mail são demonstrativas. Não há envio real de e-mail nem recuperação de senha.",
        "A plataforma não oferece agendamento, calendário, chat interno, pagamento, contratação, avaliações ou métricas de audiência/conversão.",
        "Google Sheets não é banco relacional nem oferece, por si só, transações distribuídas com Google Drive. Cotas, latência, concorrência, consistência entre serviços e falhas parciais limitam a evolução.",
        "Não houve auditoria independente de segurança, pentest autorizado documentado para esta release ou teste de carga. Os controles implementados não equivalem a certificação ou aprovação para produção.",
        "A POC-04 de sessão sintética é um experimento separado, permanece desativada e não faz parte do login principal.",
        "A auditoria completa de dependências da validação de 14/12/2026 reportou quatro advisories na cadeia de desenvolvimento; a auditoria somente de dependências de produção reportou zero vulnerabilidades. O alerta de desenvolvimento deve continuar em acompanhamento.",
    ],
    technologies: [
        "React 19",
        "JavaScript / JSX",
        "Vite 8",
        "Tailwind CSS 4",
        "Vercel Functions",
        "Node.js",
        "Zod",
        "Google Apps Script",
        "Google Sheets",
        "Google Drive",
        "Argon2id",
        "HMAC-SHA-256",
        "IBGE",
        "ViaCEP",
        "GitHub Actions",
    ],
};
