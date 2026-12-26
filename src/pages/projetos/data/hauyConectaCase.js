export const hauyConectaCaseStudy = {
    title: "Hauy Conecta",
    eyebrow: "Estudo de caso 01 · Educação e inclusão digital",
    subtitle: "Central de Ajuda Digital da Escola Estadual Hauy Petrucely Mairync",
    introduction:
        "Uma central de orientação tecnológica pensada para transformar dúvidas comuns do cotidiano escolar em passos claros, acessíveis e possíveis de seguir — sem exigir que a pessoa já domine informática para conseguir ajuda.",
    demoUrl: "https://hauy-conecta.vercel.app/",
    repositoryUrl: "https://github.com/kleber-goncalves/helpe-center",
    coverUrl: "https://hauy-conecta.vercel.app/preview.png",
    team: ["Kleber", "Cirlene", "Divina", "Robertin", "Carlos"],
    mentors:
        "O projeto também contou com acompanhamento e apoio de professores da escola.",
    research: {
        value: "19",
        label: "respostas na pesquisa diagnóstica inicial",
        description:
            "As respostas foram consideradas de forma agregada para orientar a prioridade dos conteúdos. Não representam número de usuários, acessos ou resultados de aprendizagem.",
    },
    tutorialCount: {
        value: "08",
        label: "tutoriais estruturados na base atual",
        description:
            "A biblioteca inicial cobre tarefas de Excel, Word, compartilhamento, PDF, e-mail, Google Drive e Canva.",
    },
    offlineStrategyCount: {
        value: "03",
        label: "estratégias complementares de disponibilidade",
        description:
            "App shell essencial, cache de imagens acessadas e pacotes de tutoriais salvos sob demanda.",
    },
    journey: [
        {
            number: "01",
            title: "Pesquisar",
            description:
                "A pessoa descreve a tarefa com palavras do dia a dia, sem precisar conhecer o nome técnico da função.",
        },
        {
            number: "02",
            title: "Encontrar",
            description:
                "A busca, as categorias e os tutoriais relacionados aproximam a dúvida do conteúdo disponível.",
        },
        {
            number: "03",
            title: "Aprender",
            description:
                "O tutorial divide a atividade em etapas menores, com instruções, imagens, exemplos e vídeos quando cadastrados.",
        },
        {
            number: "04",
            title: "Resolver",
            description:
                "A pessoa acompanha o processo e pode retornar entre as etapas, buscando realizar a tarefa com mais autonomia.",
        },
    ],
    features: [
        {
            title: "Tutoriais passo a passo",
            description:
                "Conteúdo estruturado por categoria, dificuldade, duração, objetivos de aprendizagem, etapas, exemplos, imagens, vídeos e dicas.",
            tag: "Conteúdo",
        },
        {
            title: "Busca local com relevância",
            description:
                "Normaliza termos em português e pontua correspondências em títulos, palavras-chave, objetivos, descrições, etapas e exemplos. Os testes cobrem prefixos e pequenos erros de digitação.",
            tag: "Descoberta",
        },
        {
            title: "Assistente Hauy",
            description:
                "Recebe a dúvida no backend, procura tutoriais relacionados e envia até três conteúdos como contexto ao Gemini. Quando a base não é suficiente, a orientação é informar esse limite em vez de inventar um tutorial.",
            tag: "IA contextual",
        },
        {
            title: "Canal para novas dúvidas",
            description:
                "A API valida os dados com Zod e encaminha a solicitação ao Google Apps Script, que integra o processo de atendimento documentado com Google Sheets.",
            tag: "Retorno de conteúdo",
        },
        {
            title: "Acessibilidade e preferências",
            description:
                "Inclui escala de fonte, alto contraste, preferência por movimento reduzido e suporte a prefers-reduced-motion, além de navegação responsiva.",
            tag: "Inclusão",
        },
        {
            title: "Ferramentas externas",
            description:
                "Organiza links para serviços de PDF e imagens, identificando que o processamento acontece nos provedores externos, não dentro do portal.",
            tag: "Integrações",
        },
    ],
    architecture: [
        {
            title: "Interface e navegação",
            description:
                "React 19, JavaScript/JSX, Vite 8, Tailwind CSS 4 e React Router. As páginas são carregadas sob demanda e a navegação pública recebe HTML pré-renderizado.",
        },
        {
            title: "Conteúdo e busca",
            description:
                "Categorias, tutoriais e FAQ são mantidos em módulos de dados versionados. A interface, a busca e o Assistente consomem a mesma base de tutoriais.",
        },
        {
            title: "APIs serverless",
            description:
                "As rotas /api/assistant e /api/support centralizam validação e integração no servidor. A chave do Gemini fica em variável de ambiente do backend.",
        },
        {
            title: "Serviços externos",
            description:
                "Gemini atende o Assistente; Google Apps Script recebe solicitações de suporte e pesquisas sem resultado; ferramentas de PDF/imagem e plataformas de vídeo permanecem serviços de terceiros.",
        },
        {
            title: "Build e publicação",
            description:
                "GitHub Actions executa validações, gera metadados de imagens, rotas pré-renderizadas e sitemap, roda Playwright/Astratra e publica os artefatos na Vercel.",
        },
    ],
    assistantFlow: [
        "Pergunta enviada pela interface",
        "API valida origem, tamanho e frequência",
        "Busca local seleciona até três tutoriais relevantes",
        "Gemini recebe pergunta e contexto selecionado",
        "Resposta volta acompanhada dos tutoriais relacionados",
    ],
    offlineLayers: [
        {
            title: "App shell",
            description:
                "Workbox pré-armazena os recursos essenciais para abrir a aplicação e consultar a estrutura principal após uma visita online.",
        },
        {
            title: "Imagens acessadas",
            description:
                "O Service Worker guarda imagens da mesma origem conforme são solicitadas, em um cache runtime separado e limitado.",
        },
        {
            title: "Pacotes de tutoriais",
            description:
                "A pessoa escolhe salvar um tutorial. Cache Storage guarda os recursos e IndexedDB mantém os metadados e o estado do pacote.",
        },
    ],
    offlineDetails: [
        "Os pacotes são individuais por tutorial e ficam no navegador/dispositivo em que foram salvos.",
        "Vídeos MP4 são opcionais e vêm desmarcados por padrão; a interface apresenta estimativa antes do download.",
        "Imagens são processadas em paralelo limitado; vídeos grandes são lidos progressivamente e materializados como Blob antes de gravar no Cache Storage.",
        "O Service Worker oferece suporte a requisições Range para reprodução e busca em vídeos armazenados offline.",
        "Atualizar o app shell não deve apagar os pacotes individuais; o fluxo de atualização usa cache temporário e preserva o pacote anterior em caso de falha.",
    ],
    accessibilityDecisions: [
        "Preferências de escala de fonte e alto contraste.",
        "Movimento reduzido respeitando a preferência do sistema.",
        "Navegação dos tutoriais que se adapta à largura real do contêiner, com Container Query em vez de medição por JavaScript.",
        "Ajustes de alvos de toque e layout mobile quando a escala de fonte é ampliada.",
    ],
    contributions: [
        {
            pr: 16,
            title: "PWA instalável e shell offline",
            description:
                "Contribuição registrada na implementação do manifesto, Service Worker, cache do app shell, cache runtime de imagens, pacotes opt-in por tutorial e testes unitários/E2E.",
            url: "https://github.com/kleber-goncalves/helpe-center/pull/16",
        },
        {
            pr: 17,
            title: "Downloads e reprodução offline de vídeos",
            description:
                "Ajustes na leitura progressiva de MP4, materialização em Blob antes do Cache Storage, cancelamento e preservação do pacote anterior durante atualização.",
            url: "https://github.com/kleber-goncalves/helpe-center/pull/17",
        },
        {
            pr: 21,
            title: "Acessibilidade responsiva na Home",
            description:
                "Ajustes de grade e cartões para escala de fonte, com ResizeObserver para atualizar posições do ScrollTrigger quando o layout muda.",
            url: "https://github.com/kleber-goncalves/helpe-center/pull/21",
        },
        {
            pr: 22,
            title: "Layout mobile e alvos de toque",
            description:
                "Correções para a navegação em telas estreitas e escalas de fonte maiores, incluindo o tamanho mínimo de controles de ícone.",
            url: "https://github.com/kleber-goncalves/helpe-center/pull/22",
        },
        {
            pr: 23,
            title: "Navegação adaptada ao contêiner",
            description:
                "Ajuste dos botões de etapa para permanecerem em linha quando existe espaço e quebrarem quando a largura real não comporta os dois.",
            url: "https://github.com/kleber-goncalves/helpe-center/pull/23",
        },
        {
            pr: 24,
            title: "Container Query na navegação dos tutoriais",
            description:
                "Uso de container query para empilhar e expandir os botões em contêineres estreitos, respeitando a escala global de fonte.",
            url: "https://github.com/kleber-goncalves/helpe-center/pull/24",
        },
    ],
    limitations: [
        "O projeto é acadêmico e foi desenvolvido em equipe. A pesquisa de 19 respostas orientou a priorização, mas não comprova adoção em escala nem impacto mensurado na aprendizagem.",
        "O conteúdo dos tutoriais é versionado no repositório; alterações exigem atualizar os dados e gerar novamente o build/pré-render.",
        "O Assistente depende de internet, da disponibilidade do Gemini e da chave configurada no servidor.",
        "O rate limit das APIs usa Map em memória e é uma proteção de melhor esforço; não é um limitador distribuído entre instâncias serverless.",
        "Serviços externos, como iLovePDF, iLoveIMG, YouTube e Apps Script, têm disponibilidade e processamento fora do controle integral do portal.",
        "Pacotes offline não sincronizam entre dispositivos. O armazenamento do navegador pode ter quota limitada ou sofrer evicção.",
        "A validação publicada documenta Chrome desktop e Android; iOS/Safari não está no escopo validado.",
        "A documentação técnica registra como validações residuais a preservação de pacotes entre publicações sucessivas e a observação manual de quota real/evicção.",
    ],
    technologies: [
        "React 19",
        "JavaScript / JSX",
        "Vite 8",
        "Tailwind CSS 4",
        "React Router",
        "GSAP",
        "Radix UI",
        "Zod",
        "Google GenAI / Gemini",
        "Vercel Functions",
        "Google Apps Script",
        "Workbox",
        "Service Worker",
        "Cache Storage",
        "IndexedDB",
        "Playwright",
        "Astratra Prerender",
        "GitHub Actions",
    ],
    validation: {
        deployment: "READY",
        deploymentUrl: "https://hauy-conecta.vercel.app/",
        deploymentCommit: "0a4d6635d0a25e0b6b5866f296b308dc1c34b64d",
        workflowRun: 41529815643,
        workflowUrl:
            "https://github.com/kleber-goncalves/helpe-center/actions/runs/41529815643",
        workflowCommit: "78f23c9690f17892e788d9cb89cc8755cbf57165",
        summary:
            "Na validação automatizada consultada em 02/11/2026, passaram 11 testes de busca/resposta, 16 testes unitários PWA e 12 testes E2E PWA; ESLint concluiu com 0 erros e 2 avisos; build/pré-render e auditoria de imagens passaram.",
        auditImages:
            "151 imagens verificadas em 27 páginas HTML; todas possuíam width, height e alt.",
        prerenderedRoutes: 24,
        precacheEntries: 40,
    },
};
