/*
 * Usa um frame real da sequência mobile do repositório original.
 * A imagem funciona como elemento visual de apresentação, não como screenshot de uma interface fictícia.
 */
const imageModules = import.meta.glob(
    "../assets/gta-vi/*.{avif,jpg,jpeg,png,webp}",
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

export const gtaViVisuals = {
    cover: {
        src: getImage("frame-0001") ?? "https://gtavi-kg.vercel.app/frames/video1/frame_0001.webp",
        alt: "Frame inicial de uma das sequências visuais que a landing page sincroniza com a rolagem.",
        caption: "Frame WebP original utilizado como parte da sequência mobile do projeto.",
    },
};
