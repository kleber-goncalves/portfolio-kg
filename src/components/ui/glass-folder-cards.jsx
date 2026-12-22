import { FileText, FolderOpen } from "lucide-react";
import "./glass-folder-cards.css";

function GlassFolderCards({
    folders = [],
    openFolderId = null,
    onOpenFolderChange,
    onFileSelect,
}) {
    return (
        <div className="glass-folder-cards__grid">
            {folders.map((folder) => {
                const aberta = openFolderId === folder.id;
                const quantidade = folder.files.length;
                const painelId = "glass-folder-files-" + folder.id;

                return (
                    <article
                        key={folder.id}
                        className="glass-folder-card"
                        data-open={aberta ? "true" : "false"}
                    >
                        <h3 className="sr-only">{folder.label}</h3>

                        <div className="glass-folder-card__scene">
                            <div className="glass-folder-card__stage">
                                <span className="glass-folder-card__shadow" aria-hidden="true" />
                                <span className="glass-folder-card__back" aria-hidden="true" />
                                <span className="glass-folder-card__tab" aria-hidden="true" />

                                <div
                                    id={painelId}
                                    className="glass-folder-card__files"
                                    role="list"
                                    aria-label={"Certificados e documentos de " + folder.label}
                                    aria-hidden={!aberta}
                                    inert={!aberta}
                                >
                                    {folder.files.map((file, index) => {
                                        // A abertura começa no centro e progride para a direita.
                                        const slot = quantidade <= 1
                                            ? 0
                                            : index / (quantidade - 1);
                                        const nivel = index;

                                        return (
                                            <div
                                                key={file.id}
                                                className="glass-folder-card__file-slot"
                                                role="listitem"
                                            >
                                                <button
                                                    type="button"
                                                    className="glass-folder-card__file"
                                                    style={{
                                                        "--gf-slot": slot,
                                                        "--gf-level": nivel,
                                                        "--gf-order": quantidade - index,
                                                    }}
                                                    tabIndex={aberta ? 0 : -1}
                                                    aria-label={"Ver detalhes de " + file.name}
                                                    onClick={() => onFileSelect?.(file.documento ?? file, folder)}
                                                >
                                                    <span className="glass-folder-card__file-visual">
                                                        {file.previewUrl ? (
                                                            <img
                                                                className="glass-folder-card__file-preview"
                                                                src={file.previewUrl}
                                                                alt=""
                                                                loading="lazy"
                                                                decoding="async"
                                                                draggable={false}
                                                            />
                                                        ) : (
                                                            <span className="glass-folder-card__file-placeholder">
                                                                <FileText size={34} strokeWidth={1.4} aria-hidden="true" />
                                                                <span>Prévia não adicionada</span>
                                                                <span className="glass-folder-card__file-placeholder-title">
                                                                    {file.name}
                                                                </span>
                                                            </span>
                                                        )}

                                                        <span className="glass-folder-card__file-label">
                                                            <span className="glass-folder-card__file-name">{file.name}</span>
                                                            {file.meta && (
                                                                <span className="glass-folder-card__file-meta">{file.meta}</span>
                                                            )}
                                                        </span>
                                                    </span>
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>

                                <button
                                    type="button"
                                    className="glass-folder-card__face"
                                    aria-expanded={aberta}
                                    aria-controls={painelId}
                                    onClick={() => onOpenFolderChange?.(aberta ? null : folder.id)}
                                >
                                    <span className="glass-folder-card__face-content">
                                        <span className="glass-folder-card__eyebrow">{folder.eyebrow}</span>
                                        <span className="glass-folder-card__title">{folder.label}</span>
                                        <span className="glass-folder-card__meta">
                                            {folder.meta || quantidade + (quantidade === 1 ? " documento" : " documentos")}
                                        </span>
                                        <span className="glass-folder-card__status">{folder.status}</span>
                                        <span className="glass-folder-card__action">
                                            <FolderOpen size={16} strokeWidth={1.8} aria-hidden="true" />
                                            {aberta ? "Fechar pasta" : "Abrir pasta"}
                                            <span className="glass-folder-card__count">{quantidade}</span>
                                        </span>
                                    </span>
                                </button>
                                <span className="glass-folder-card__rim" aria-hidden="true" />
                            </div>
                        </div>

                        <p className="glass-folder-card__hint">
                            {aberta
                                ? "Selecione uma folha para ver os detalhes do documento."
                                : "Passe o mouse para espiar; clique ou toque para abrir a pasta."}
                        </p>
                    </article>
                );
            })}
        </div>
    );
}

export default GlassFolderCards;
