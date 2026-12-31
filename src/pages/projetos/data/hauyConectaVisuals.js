import brandLogo from "../assets/hauy-conecta/logo-hauy-conecta.svg";
import tabletFrame from "../assets/hauy-conecta/freeicons-tablet-transparent-screen-space-grey.svg";
import notebookFrame from "../assets/hauy-conecta/hauy-conecta-notebook.png";

/*
 * Capturas e vídeos são descobertos automaticamente pelos nomes dos arquivos.
 * As imagens passam pelo workflow Optimize project images.
 * Os MP4s ficam separados para não entrarem no processamento de imagens.
 */
const imageModules = import.meta.glob(
    "../assets/hauy-conecta/*.{avif,jpg,jpeg,png,webp}",
    {
        eager: true,
        import: "default",
        query: "?url",
    },
);

const videoModules = import.meta.glob(
    "../assets/hauy-conecta/videos/*.mp4",
    {
        eager: true,
        import: "default",
        query: "?url",
    },
);

const posterModules = import.meta.glob(
    "../assets/hauy-conecta/posters/*.svg",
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

const videosByName = Object.fromEntries(
    Object.entries(videoModules).map(([path, url]) => {
        const filename = path.split("/").pop() ?? "";
        const name = filename.replace(/\.mp4$/i, "");

        return [name, url];
    }),
);

const postersByName = Object.fromEntries(
    Object.entries(posterModules).map(([path, url]) => {
        const filename = path.split("/").pop() ?? "";
        const name = filename.replace(/\.svg$/i, "");

        return [name, url];
    }),
);

function getPoster(name) {
    return postersByName[name] ?? null;
}

function getImage(name) {
    return imagesByName[name] ?? null;
}

function getVideo(name) {
    return videosByName[name] ?? null;
}

export const hauyConectaVisuals = {
    brandLogo,
    cover: {
        src: getImage("hauy-conecta-cover"),
        alt: "Página inicial do Hauy Conecta, com busca de orientações digitais.",
        caption: "Página inicial",
    },
    gallery: [
        {
            id: "categorias",
            src: getImage("hauy-conecta-categorias"),
            alt: "Página de categorias do Hauy Conecta.",
            caption: "Categorias",
        },
        {
            id: "tutoriais",
            src: getImage("hauy-conecta-tutoriais"),
            alt: "Biblioteca de tutoriais do Hauy Conecta.",
            caption: "Biblioteca de tutoriais",
        },
        {
            id: "tutorial-detalhe",
            src: getImage("hauy-conecta-tutorial-detalhe"),
            alt: "Tutorial aberto com instruções, etapas e navegação.",
            caption: "Tutorial passo a passo",
        },
        {
            id: "assistente",
            src: getImage("hauy-conecta-assistente"),
            alt: "Conversa real com o Assistente Hauy e seus conteúdos relacionados.",
            caption: "Assistente Hauy",
        },
        {
            id: "offline",
            src: getImage("hauy-conecta-offline"),
            alt: "Estado real de um tutorial salvo para uso offline.",
            caption: "Salvamento offline",
        },
    ],
    tabletFrame,
    notebookFrame,
    videos: {
        overview: getVideo("hauy-conecta-overview"),
        assistant: getVideo("hauy-conecta-assistente"),
        assistantPoster: getPoster("hauy-conecta-assistente-poster"),
        offline: getVideo("hauy-conecta-offline"),
        offlinePoster: getPoster("hauy-conecta-offline-poster"),
    },
};
