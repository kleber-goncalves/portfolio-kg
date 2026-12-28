/*
 * As capturas internas são descobertas automaticamente pelos nomes dos arquivos.
 * A capa usa a imagem de apresentação pública existente como fallback.
 */
const imageModules = import.meta.glob(
    "../assets/agiperto/*.{avif,jpg,jpeg,png,webp}",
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

export const agipertoVisuals = {
    cover: {
        src: getImage("agiperto-cover") ?? "https://agiperto.vercel.app/preview.png",
        alt: "Captura de apresentação da página inicial do AgiPerto, com busca de serviços e filtros por localidade.",
        caption: "Página inicial — captura de apresentação publicada pelo projeto.",
    },
    gallery: {
        catalogo: {
            src: getImage("agiperto-catalogo"),
            alt: "Catálogo público do AgiPerto com serviços disponíveis.",
            caption: "Catálogo de serviços",
        },
        filtros: {
            src: getImage("agiperto-filtros"),
            alt: "Busca e filtros de serviços por categoria e município.",
            caption: "Busca e filtros",
        },
        detalheServico: {
            src: getImage("agiperto-detalhe-servico"),
            alt: "Página de detalhes de um serviço com informações públicas e contato do profissional.",
            caption: "Detalhes do serviço",
        },
        perfilProfissional: {
            src: getImage("agiperto-perfil-profissional"),
            alt: "Perfil público de um profissional com seus serviços publicados.",
            caption: "Perfil profissional",
        },
        contato: {
            src: getImage("agiperto-contato"),
            alt: "Preparação de solicitação de orçamento e encaminhamento ao WhatsApp.",
            caption: "Contato pelo WhatsApp",
        },
        dashboard: {
            src: getImage("agiperto-dashboard"),
            alt: "Painel demonstrativo do profissional com resumo dos próprios serviços.",
            caption: "Painel profissional",
        },
    },
};
