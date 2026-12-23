import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FileText, FolderOpen } from "lucide-react";
import { requestUiSound } from "../../utils/uiSfxEvents";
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
    const prefereMovimentoReduzido = useReducedMotion();
    const [previewFolderId, setPreviewFolderId] = useState(null);
    const [desktopPointer, setDesktopPointer] = useState(() => (
        typeof window !== "undefined"
        && typeof window.matchMedia === "function"
        && window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ));

    useEffect(() => {
        if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
            return undefined;
        }

        const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
        const atualizarDispositivo = (event) => setDesktopPointer(event.matches);

        if (typeof mediaQuery.addEventListener === "function") {
            mediaQuery.addEventListener("change", atualizarDispositivo);
            return () => mediaQuery.removeEventListener("change", atualizarDispositivo);
        }

        mediaQuery.addListener(atualizarDispositivo);
        return () => mediaQuery.removeListener(atualizarDispositivo);
    }, []);

    const movimentoReduzido = Boolean(prefereMovimentoReduzido);
    const transicaoPasta = movimentoReduzido
        ? { duration: 0.01 }
        : desktopPointer
            ? { type: "spring", stiffness: 260, damping: 24, mass: 2.8 }
            : { type: "tween", duration: 0.72, ease: [0.2, 0.78, 0.24, 1] };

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
                const previa = !aberta && previewFolderId === folder.id;

                return (
                    <article key={folder.id} className="glass-folder-card" data-route-entrance="item" data-open={aberta ? "true" : "false"}>
                        <h3 className="sr-only">{folder.label}</h3>

                        <div
                            className="glass-folder-card__scene"
                            onPointerEnter={() => {
                                if (!desktopPointer) return;

                                // Registra o hover mesmo quando a pasta já está aberta.
                                // Assim, ao clicar para fechar, ela volta à prévia e só fecha
                                // completamente quando o ponteiro sair da cena.
                                if (previewFolderId !== folder.id) {
                                    setPreviewFolderId(folder.id);
                                    if (!aberta) requestUiSound("expand");
                                }
                            }}
                            onPointerLeave={(event) => {
                                const possuiFocoDeTeclado = Boolean(
                                    event.currentTarget.querySelector(":focus-visible")
                                );

                                // O foco de teclado mantém a prévia acessível.
                                if (possuiFocoDeTeclado) return;

                                // Uma pasta aberta por clique permanece aberta ao sair o mouse.
                                // Já uma prévia fecha aqui e reproduz o cue correspondente.
                                if (!aberta && previewFolderId === folder.id) {
                                    requestUiSound("collapse");
                                }

                                setPreviewFolderId((atual) => (atual === folder.id ? null : atual));
                            }}
                            onFocusCapture={(event) => {
                                if (!event.target.matches?.(":focus-visible")) return;
                                if (previewFolderId === folder.id) return;

                                setPreviewFolderId(folder.id);
                                if (!aberta) requestUiSound("expand");
                            }}
                            onBlurCapture={(event) => {
                                const saiuDaCena = !event.currentTarget.contains(event.relatedTarget);
                                const ponteiroNaCena = event.currentTarget.matches(":hover");

                                if (saiuDaCena && !ponteiroNaCena) {
                                    if (!aberta && previewFolderId === folder.id) {
                                        requestUiSound("collapse");
                                    }

                                    setPreviewFolderId((atual) => (atual === folder.id ? null : atual));
                                }
                            }}
                        >
                            <div className="glass-folder-card__stage">
                                <span className="glass-folder-card__shadow" aria-hidden="true" />
                                <span className="glass-folder-card__back" aria-hidden="true">
                                    <svg className="glass-folder-card__back-shape" viewBox="0 0 340 272" preserveAspectRatio="none" focusable="false">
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
                                        <path className="glass-folder-card__back-path" d={FOLDER_BACK_PATH} fill={`url(#${backGradientId})`} />
                                        <path className="glass-folder-card__back-glow" d={FOLDER_BACK_PATH} fill={`url(#${backGlowId})`} />
                                        <path className="glass-folder-card__back-highlight" d={FOLDER_BACK_HIGHLIGHT_PATH} />
                                    </svg>
                                </span>

                                <div id={painelId} className="glass-folder-card__files" role="list" aria-label={"Certificados e documentos de " + folder.label} aria-hidden={!aberta} inert={!aberta}>
                                    {folder.files.map((file, index) => {
                                        // A abertura começa no centro e progride para a direita.
                                        const slot = quantidade <= 1 ? 0 : index / (quantidade - 1);
                                        const nivel = index;
                                        const atraso = aberta ? nivel * 0.022 : (quantidade - index - 1) * 0.022;
                                        const posicaoFechada = {
                                            x: `${-50 + slot * 2}%`,
                                            y: `${-2 - nivel * 0.8}%`,
                                            rotate: slot * 1.8,
                                        };
                                        const posicaoAberta = {
                                            x: `${-67 + slot * 37}%`,
                                            y: `${-38 - nivel * 8.5}%`,
                                            rotate: slot * 10,
                                        };
                                        const transicaoArquivo = movimentoReduzido
                                            ? { duration: 0.01 }
                                            : desktopPointer
                                              ? {
                                                    type: "spring",
                                                    stiffness: 200,
                                                    damping: 32,
                                                    mass: 3.7,
                                                    delay: atraso,
                                                }
                                              : {
                                                    type: "tween",
                                                    duration: 0.72,
                                                    ease: [0.2, 0.78, 0.24, 1],
                                                    delay: atraso,
                                                };
                                        const transicaoVisual = movimentoReduzido ? { duration: 0.01 } : desktopPointer ? { type: "spring", stiffness: 220, damping: 32, mass: 3.7 } : { type: "tween", duration: 0.72, ease: [0.2, 0.78, 0.24, 1] };

                                        return (
                                            <div key={file.id} className="glass-folder-card__file-slot" role="listitem">
                                                <motion.button
                                                    type="button"
                                                    className="glass-folder-card__file"
                                                    initial={false}
                                                    animate={previa ? "preview" : aberta ? "open" : "closed"}
                                                    variants={{
                                                        closed: posicaoFechada,
                                                        preview: posicaoFechada,
                                                        open: posicaoAberta,
                                                    }}
                                                    transition={transicaoArquivo}
                                                    whileHover={aberta ? "lifted" : undefined}
                                                    whileFocus={aberta ? "lifted" : undefined}
                                                    style={{
                                                        "--gf-slot": slot,
                                                        "--gf-level": nivel,
                                                        "--gf-order": quantidade - index,
                                                    }}
                                                    tabIndex={aberta ? 0 : -1}
                                                    aria-label={"Ver detalhes de " + file.name}
                                                    onPointerEnter={(event) => {
                                                        if (
                                                            !desktopPointer
                                                            || (event.pointerType !== "mouse" && event.pointerType !== "pen")
                                                        ) {
                                                            return;
                                                        }

                                                        requestUiSound("hover");
                                                    }}
                                                    onPointerLeave={(event) => {
                                                        if (
                                                            !desktopPointer
                                                            || (event.pointerType !== "mouse" && event.pointerType !== "pen")
                                                        ) {
                                                            return;
                                                        }

                                                        requestUiSound("release");
                                                    }}
                                                    onClick={() => onFileSelect?.(file.documento ?? file, folder)}
                                                >
                                                    <motion.span
                                                        className="glass-folder-card__file-visual"
                                                        initial={false}
                                                        variants={{
                                                            closed: { x: "0%", y: "0%", rotate: 0 },
                                                            preview: {
                                                                x: `${-10 + slot * 21}%`,
                                                                y: `${-14 - nivel * 1.7}%`,
                                                                rotate: slot * 3.2,
                                                            },
                                                            open: { x: "0%", y: "0%", rotate: 0 },
                                                            lifted: {
                                                                x: `${-3 + slot * 20}%`,
                                                                y: `${-37 + nivel * 3}%`,
                                                                rotate: -slot,
                                                            },
                                                        }}
                                                        transition={transicaoVisual}
                                                    >
                                                        {file.previewUrl ? (
                                                            <img className="glass-folder-card__file-preview" src={file.previewUrl} alt="" loading="lazy" decoding="async" draggable={false} />
                                                        ) : (
                                                            <span className="glass-folder-card__file-placeholder">
                                                                <FileText size={34} strokeWidth={1.4} aria-hidden="true" />
                                                                <span>Prévia não adicionada</span>
                                                                <span className="glass-folder-card__file-placeholder-title">{file.name}</span>
                                                            </span>
                                                        )}

                                                        <span className="glass-folder-card__file-label">
                                                            <span className="glass-folder-card__file-name">{file.name}</span>
                                                            {file.meta && <span className="glass-folder-card__file-meta">{file.meta}</span>}
                                                        </span>
                                                    </motion.span>
                                                </motion.button>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="glass-folder-card__face-layer">
                                    <motion.button
                                        type="button"
                                        className="glass-folder-card__face"
                                        initial={false}
                                        animate={{ rotateX: aberta ? -32 : previa ? -12 : 0 }}
                                        transition={transicaoPasta}
                                        style={{
                                            transformPerspective: 760,
                                            backfaceVisibility: "visible",
                                        }}
                                        aria-expanded={aberta}
                                        aria-controls={painelId}
                                        onClick={(event) => {
                                            if (aberta) {
                                                const cena = event.currentTarget.closest(".glass-folder-card__scene");
                                                const ponteiroNaCena = cena?.matches(":hover");
                                                const ativacaoPorTeclado = (
                                                    event.detail === 0
                                                    || event.currentTarget.matches(":focus-visible")
                                                );

                                                if (ponteiroNaCena || ativacaoPorTeclado) {
                                                    // O fechamento pelo clique retorna somente à prévia.
                                                    setPreviewFolderId(folder.id);
                                                } else {
                                                    // Sem hover/foco de teclado, o clique fecha por completo.
                                                    requestUiSound("collapse");
                                                    setPreviewFolderId((atual) => (
                                                        atual === folder.id ? null : atual
                                                    ));
                                                }

                                                onOpenFolderChange?.(null);
                                                return;
                                            }

                                            // Abrir por clique também usa o cue de expansão,
                                            // mesmo quando a prévia já foi aberta pelo hover.
                                            requestUiSound("expand");
                                            onOpenFolderChange?.(folder.id);
                                        }}
                                    >
                                        <svg className="glass-folder-card__face-shape" aria-hidden="true" viewBox="0 0 340 193" preserveAspectRatio="none" focusable="false">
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
                                            <path className="glass-folder-card__face-path" d={FOLDER_FACE_PATH} fill={`url(#${faceGradientId})`} />
                                            <path className="glass-folder-card__face-glow" d={FOLDER_FACE_PATH} fill={`url(#${faceGlowId})`} />
                                            <path className="glass-folder-card__face-highlight" d={FOLDER_FACE_HIGHLIGHT_PATH} />
                                        </svg>
                                        <span className="glass-folder-card__face-content">
                                            <span className="glass-folder-card__eyebrow">{folder.eyebrow}</span>
                                            <span className="glass-folder-card__title">{folder.label}</span>
                                            <span className="glass-folder-card__meta">{folder.meta || quantidade + (quantidade === 1 ? " documento" : " documentos")}</span>
                                            <span className="glass-folder-card__status">{folder.status}</span>
                                            <span className="glass-folder-card__action">
                                                <FolderOpen size={16} strokeWidth={1.8} aria-hidden="true" />
                                                {aberta ? "Fechar pasta" : "Abrir pasta"}
                                                <span className="glass-folder-card__count">{quantidade}</span>
                                            </span>
                                        </span>
                                    </motion.button>
                                </div>
                            </div>
                        </div>

                        <p className="glass-folder-card__hint">{aberta ? "Selecione uma folha para ver os detalhes do documento." : "Passe o mouse para espiar; clique ou toque para abrir a pasta."}</p>
                    </article>
                );
            })}
        </div>
    );
}

export default GlassFolderCards;
