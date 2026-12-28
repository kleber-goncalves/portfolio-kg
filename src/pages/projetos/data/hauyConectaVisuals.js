/*
 * As capturas são descobertas automaticamente pelos nomes dos arquivos.
 * Basta adicionar a imagem correspondente em assets/hauy-conecta/.
 * O workflow Optimize project images gera as variantes WebP e os metadados.
 */
const imageModules = import.meta.glob(
    "../assets/hauy-conecta/*.{avif,jpg,jpeg,png,webp}",
    {
        eager: true,
        import: "default",
        query: "?url",
    },
);

const imagesByName = Object.fromEntries(
    Object.entries(imageModules).map(([path, url]) => {
        const filename = path.split("/").pop() ?? "";
        const name = filename.replace(/\.(?:avif|jpe?g|png|webp)$/i, "");

        return [name, url];
    }),
);

function getImage(name) {
    return imagesByName[name] ?? null;
}

export const hauyConectaVisuals = {
    cover: {
        src: getImage("hauy-conecta-cover"),
        alt: "Página inicial do Hauy Conecta, com busca de orientações digitais.",
        caption: "Página inicial da Central de Ajuda Digital.",
    },
    gallery: [
        {
            id: "categorias",
            src: getImage("hauy-conecta-categorias"),
            alt: "Página de categorias do Hauy Conecta.",
            caption: "Categorias — organização dos assuntos e ferramentas.",
        },
        {
            id: "tutoriais",
            src: getImage("hauy-conecta-tutoriais"),
            alt: "Biblioteca de tutoriais do Hauy Conecta.",
            caption: "Tutoriais — busca e descoberta de orientações.",
        },
        {
            id: "tutorial-detalhe",
            src: getImage("hauy-conecta-tutorial-detalhe"),
            alt: "Tutorial aberto com instruções, etapas e navegação.",
            caption: "Tutorial — conteúdo organizado em etapas.",
        },
        {
            id: "assistente",
            src: getImage("hauy-conecta-assistente"),
            alt: "Conversa real com o Assistente Hauy e seus conteúdos relacionados.",
            caption: "Assistente — orientação contextual baseada na biblioteca.",
        },
        {
            id: "offline",
            src: getImage("hauy-conecta-offline"),
            alt: "Estado real de um tutorial salvo para uso offline.",
            caption: "PWA — estado após salvar um tutorial para uso offline.",
        },
    ],
};
