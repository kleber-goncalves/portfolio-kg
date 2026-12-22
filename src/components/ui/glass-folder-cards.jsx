import { useId } from "react";
import { FileText, FolderOpen } from "lucide-react";
import "./glass-folder-cards.css";

const FOLDER_BACK_PATH = [
    "M 19 63",
    "C 19 49 30 38 45 38",
    "H 183",
    "C 196 38 205 34 214 25",
    "L 241 7",
    "C 249 2 258 0 268 0",
    "H 316",
    "C 330 0 340 10 340 24",
    "V 246",
    "C 340 260 329 272 314 272",
    "H 26",
    "C 11 272 0 261 0 246",
    "V 82",
    "C 0 71 8 63 19 63",
    "Z",
].join(" ");

const FOLDER_BACK_HIGHLIGHT_PATH =
    "M 19 63 C 19 49 30 38 45 38 H 183 C 196 38 205 34 214 25 L 241 7";

const FOLDER_FACE_PATH = [
    "M 25 0",
    "H 108",
    "C 120 0 128 4 137 12",
    "L 164 32",
    "C 172 38 180 42 191 42",
    "H 315",
    "C 329 42 340 53 340 67",
    "V 168",
    "C 340 182 329 193 315 193",
    "H 26",
    "C 11 193 0 182 0 168",
    "V 25",
    "C 0 11 11 0 25 0",
    "Z",
].join(" ");

const FOLDER_FACE_HIGHLIGHT_PATH =
    "M 25 1 H 108 C 120 1 128 5 137 13 L 164 32 C 172 39 180 43 191 43 H 315";
function GlassFolderCards({
    folders = [],
    openFolderId = null,
    onOpenFolderChange,
    onFileSelect,
}) {
    const instanceId = useId().replace(/:/g, "");

    return (
        <div className="glass-folder-cards__grid">
            {folders.map((folder, folderIndex) => {
                const aberta = openFolderId === folder.id;
                const shapeId = instanceId + "-folder-" + folderIndex;
                const backGradientId = shapeId + "-back-gradient";
                const backGlowId = shapeId + "-back-glow";
                const faceGradientId = shapeId + "-face-gradient";
                const faceGlowId = shapeId + "-face-glow";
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
                                <span className="glass-folder-card__back" aria-hidden="true">
                                    <svg
                                        className="glass-folder-card__back-shape"
                                        viewBox="0 0 340 272"
                                        preserveAspectRatio="none"
                                        focusable="false"
                                    >
                                        <defs>
                                            <linearGradient id={backGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#d5a15f" />
                                                <stop offset="46%" stopColor="#b77a3f" />
                                                <stop offset="100%" stopColor="#85502f" />
                                            </linearGradient>
                                            <radialGradient id={backGlowId} cx="14%" cy="0%" r="88%">
                                                <stop offset="0%" stopColor="#ffe7bc" stopOpacity="0.78" />
                                                <stop offset="100%" stopColor="#ffe7bc" stopOpacity="0" />
                                            </radialGradient>
                                        </defs>
                                        <path
                                            className="glass-folder-card__back-path"
                                            d={FOLDER_BACK_PATH}
                                            fill={`url(#${backGradientId})`}
                                        />
                                        <path
                                            className="glass-folder-card__back-glow"
                                            d={FOLDER_BACK_PATH}
                                            fill={`url(#${backGlowId})`}
                                        />
                                        <path
                                            className="glass-folder-card__back-highlight"
                                            d={FOLDER_BACK_HIGHLIGHT_PATH}
                                        />
                                    </svg>
                                </span>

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
                                    <svg
                                        className="glass-folder-card__face-shape"
                                        aria-hidden="true"
                                        viewBox="0 0 340 193"
                                        preserveAspectRatio="none"
                                        focusable="false"
                                    >
                                        <defs>
                                            <linearGradient id={faceGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop className="glass-folder-card__face-stop--start" offset="0%" />
                                                <stop className="glass-folder-card__face-stop--middle" offset="54%" />
                                                <stop className="glass-folder-card__face-stop--end" offset="100%" />
                                            </linearGradient>
                                            <radialGradient id={faceGlowId} cx="12%" cy="0%" r="86%">
                                                <stop offset="0%" stopColor="#db9a5b" stopOpacity="0.36" />
                                                <stop offset="100%" stopColor="#db9a5b" stopOpacity="0" />
                                            </radialGradient>
                                        </defs>
                                        <path
                                            className="glass-folder-card__face-path"
                                            d={FOLDER_FACE_PATH}
                                            fill={`url(#${faceGradientId})`}
                                        />
                                        <path
                                            className="glass-folder-card__face-glow"
                                            d={FOLDER_FACE_PATH}
                                            fill={`url(#${faceGlowId})`}
                                        />
                                        <path
                                            className="glass-folder-card__face-highlight"
                                            d={FOLDER_FACE_HIGHLIGHT_PATH}
                                        />
                                    </svg>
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
