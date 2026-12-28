export const gtaViCaseStudy = {
    title: "GTA VI — Landing page cinematográfica",
    subtitle: "Um estudo de front-end que transforma a rolagem em narrativa visual.",
    demoUrl: "https://gtavi-kg.vercel.app/",
    repositoryUrl: "https://github.com/kleber-goncalves/GTA-VI",
    inspirationUrl: "https://www.rockstargames.com/VI/only-in-leonida",
    technologies: ["HTML", "CSS", "JavaScript", "GSAP", "ScrollTrigger"],
    storyBeats: [
        {
            number: "01",
            title: "Abertura",
            description: "Hero visual, identidade do projeto e transição para a apresentação do universo.",
        },
        {
            number: "02",
            title: "Jason",
            description: "Perfil do personagem com composição de imagens e movimento em camadas.",
        },
        {
            number: "03",
            title: "Lucia",
            description: "Nova sequência visual, seguida por texto e imagens que aprofundam a personagem.",
        },
        {
            number: "04",
            title: "Leonida e final",
            description: "Cena em formato de cartão-postal e sequência final que encerra a experiência.",
        },
    ],
    motionTechniques: [
        {
            title: "ScrollTrigger e pin",
            description: "A área principal fica fixada enquanto a timeline percorre as cenas, criando uma apresentação contínua.",
            icon: "scroll-trigger",
        },
        {
            title: "Scrub e timeline",
            description: "O progresso da rolagem conduz a posição das animações e atualiza o destaque da navegação.",
            icon: "timeline",
        },
        {
            title: "Parallax e camadas",
            description: "Imagens, textos e blocos recebem deslocamentos distintos para sugerir profundidade.",
            icon: "parallax",
        },
        {
            title: "Vídeo controlado",
            description: "No desktop e tablet, o GSAP anima currentTime dos vídeos junto ao progresso da timeline.",
            icon: "video",
        },
    ],
    platformStrategies: {
        desktop: {
            description: "Quatro vídeos MP4 são associados às timelines; o progresso do scroll controla o tempo de reprodução, com imagens estáticas e efeitos de parallax nas demais seções.",
            note: "A rotina define preload como metadata antes de chamar load(), em vez de iniciar o carregamento via src no HTML.",
            tags: ["Vídeo MP4", "currentTime", "ScrollTrigger", "Parallax"],
        },
        mobile: {
            description: "Os vídeos são substituídos por quatro sequências de imagens WebP. Cada frame é carregado e a imagem exibida muda conforme a rolagem avança.",
            note: "As 263 imagens dos frames são pré-carregadas antes de o loader ser removido; essa decisão simplifica a reprodução, mas aumenta o custo inicial.",
            tags: ["263 frames", "WebP", "Preload", "Scrub"],
        },
    },
    mobileAssets: {
        frameCount: 263,
        frameSizeMiB: "6.28",
        staticImageCount: 12,
        staticImageSizeMiB: "2.69",
        estimatedInitialMiB: "8.97",
    },
    assetGroups: ["HTML estático", "CSS responsivo", "JavaScript", "GSAP 3.12.5", "ScrollTrigger", "Imagens WebP", "Vídeos MP4", "Frames WebP"],
    evolutionPoints: [
        {
            number: "01",
            title: "Custo inicial no mobile",
            description: "A inicialização aguarda 263 frames (6,28 MiB) e 12 imagens estáticas (2,69 MiB), aproximadamente 8,97 MiB pelos tamanhos versionados. Carregamento progressivo poderia liberar a primeira cena antes de todas as sequências.",
        },
        {
            number: "02",
            title: "Preferência por movimento reduzido",
            description: "O código evita criar a timeline quando prefers-reduced-motion está ativo, mas a decisão acontece depois do preload mobile. Assim, os frames ainda são baixados mesmo quando não serão animados.",
        },
        {
            number: "03",
            title: "Redimensionamento entre breakpoints",
            description: "A estratégia mobile é escolhida uma vez no início da aplicação. A troca de largura durante a sessão não recria automaticamente a estratégia de mídia e a timeline.",
        },
        {
            number: "04",
            title: "Acessibilidade e conteúdo",
            description: "Algumas imagens de conteúdo e os logos de plataforma não têm texto alternativo explícito. A regra CSS para telas de até 480 px também remove outline de links e botões; o foco por teclado precisa ser revisto.",
        },
        {
            number: "05",
            title: "Validação do projeto original",
            description: "O repositório é estático e não apresenta package.json, suíte automatizada ou workflow de build/testes. A revisão de qualidade precisa incluir execução manual e verificações próprias.",
        },
    ],
    scope:
        "Estudo independente de front-end e motion design, inspirado no site promocional de Grand Theft Auto VI. Não é um produto oficial, não representa a Rockstar Games e não possui backend ou funcionalidades de jogo.",
};
