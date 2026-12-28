const COLUMN_CLASSES = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3",
};

/**
 * Grade responsiva para compor ImageFrame ou outros conteúdos visuais.
 * Não adiciona carrossel, estado ou dependências de interação.
 */
export default function ImageGallery({
    children,
    label = "Galeria de imagens",
    columns = 2,
    className = "",
}) {
    const columnClass = COLUMN_CLASSES[columns] ?? COLUMN_CLASSES[2];

    return (
        <div
            data-slot="image-gallery"
            role="group"
            aria-label={label}
            className={[
                "grid min-w-0 gap-5",
                columnClass,
                className,
            ].filter(Boolean).join(" ")}
        >
            {children}
        </div>
    );
}
