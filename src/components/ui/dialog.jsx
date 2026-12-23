import { useCallback, useLayoutEffect, useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import {
    pauseSmoothScrollForModal,
    startSmoothScroll,
} from "../../utils/lenisControl";
import "./dialog.css";

let activeDocumentScrollLocks = 0;
let documentScrollSnapshot = null;

const BODY_LOCKED_PROPERTIES = [
    "position",
    "top",
    "left",
    "right",
    "width",
    "box-sizing",
    "overflow",
    "padding-right",
];

function readInlineStyle(style, property) {
    return {
        value: style.getPropertyValue(property),
        priority: style.getPropertyPriority(property),
    };
}

function restoreInlineStyle(style, property, snapshot) {
    if (snapshot.value) {
        style.setProperty(property, snapshot.value, snapshot.priority);
    } else {
        style.removeProperty(property);
    }
}

/**
 * Bloqueia a rolagem do documento enquanto qualquer Dialog estiver aberto.
 * O contador evita liberar a página quando um modal interno fecha enquanto
 * outro modal continua aberto.
 */
function lockDocumentScroll() {
    if (typeof window === "undefined" || typeof document === "undefined") {
        return () => {};
    }

    activeDocumentScrollLocks += 1;

    if (activeDocumentScrollLocks === 1) {
        const { body, documentElement } = document;
        const computedPaddingRight = Number.parseFloat(
            window.getComputedStyle(body).paddingRight
        ) || 0;
        const scrollbarWidth = Math.max(
            0,
            window.innerWidth - documentElement.clientWidth
        );

        // Mesmo padrão do MenuMobile: salva o scroll nativo antes de
        // pausar o Lenis e antes de abrir o dialog nativo.
        documentScrollSnapshot = {
            scrollX: window.scrollX,
            scrollY: window.scrollY,
            bodyStyles: Object.fromEntries(
                BODY_LOCKED_PROPERTIES.map((property) => [
                    property,
                    readInlineStyle(body.style, property),
                ])
            ),
            rootOverflow: readInlineStyle(documentElement.style, "overflow"),
            rootScrollBehavior: readInlineStyle(
                documentElement.style,
                "scroll-behavior"
            ),
            releaseSmoothScroll: pauseSmoothScrollForModal(),
        };

        // Reproduz a sequência do MenuMobile: pausa o Lenis, bloqueia o
        // elemento raiz e desativa scroll-behavior antes de fixar o body.
        documentElement.style.setProperty("overflow", "hidden");
        documentElement.style.setProperty("scroll-behavior", "auto");

        // Fixar o body também impede a rolagem de fundo em navegadores mobile
        // que não respeitam overflow:hidden de forma consistente.
        body.style.setProperty("position", "fixed");
        body.style.setProperty("top", `-${documentScrollSnapshot.scrollY}px`);
        body.style.setProperty("left", `-${documentScrollSnapshot.scrollX}px`);
        body.style.setProperty("right", "0");
        body.style.setProperty("width", "100%");
        body.style.setProperty("box-sizing", "border-box");
        body.style.setProperty("overflow", "hidden");

        // Compensa o espaço da barra de rolagem removida no desktop.
        if (scrollbarWidth > 0) {
            body.style.setProperty(
                "padding-right",
                `${computedPaddingRight + scrollbarWidth}px`
            );
        }

    }

    let released = false;

    return () => {
        if (released) return;
        released = true;

        activeDocumentScrollLocks = Math.max(0, activeDocumentScrollLocks - 1);
        if (activeDocumentScrollLocks > 0 || !documentScrollSnapshot) return;

        const snapshot = documentScrollSnapshot;
        documentScrollSnapshot = null;

        for (const property of BODY_LOCKED_PROPERTIES) {
            restoreInlineStyle(
                document.body.style,
                property,
                snapshot.bodyStyles[property]
            );
        }

        restoreInlineStyle(
            document.documentElement.style,
            "overflow",
            snapshot.rootOverflow
        );

        // Igual ao MenuMobile: restaura o scroll nativo enquanto o
        // scroll-behavior ainda está em auto, evitando uma animação até a posição.
        window.scrollTo(snapshot.scrollX, snapshot.scrollY);

        restoreInlineStyle(
            document.documentElement.style,
            "scroll-behavior",
            snapshot.rootScrollBehavior
        );

        const resumeLenis = snapshot.releaseSmoothScroll?.() ?? false;
        if (resumeLenis) {
            startSmoothScroll();
        }
    };
}

function Dialog({
    open,
    onOpenChange,
    title,
    closeLabel = "Fechar janela",
    children,
    className = "",
    animation = "none",
}) {
    const dialogRef = useRef(null);
    const releaseScrollLockRef = useRef(null);
    const controlledOpenRef = useRef(open);
    const titleId = useId();
    const prefersReducedMotion = useReducedMotion();
    const springAnimation = animation === "spring";
    const reduceMotion = Boolean(prefersReducedMotion);

    const finishClosing = useCallback(() => {
        // Uma reabertura durante a saída cancela o fechamento pendente.
        if (controlledOpenRef.current) return;

        const dialog = dialogRef.current;
        if (dialog?.open) dialog.close();

        releaseScrollLockRef.current?.();
        releaseScrollLockRef.current = null;
    }, []);

    useLayoutEffect(() => {
        // Mantém o valor confirmado mais recente disponível para o callback de saída.
        controlledOpenRef.current = open;

        const dialog = dialogRef.current;

        if (!dialog) return;

        if (open) {
            // Bloqueia e captura a posição antes de showModal() mover o foco.
            if (!releaseScrollLockRef.current) {
                releaseScrollLockRef.current = lockDocumentScroll();
            }

            if (!dialog.open) {
                dialog.showModal();
            }

            return;
        }

        // No modo mola, AnimatePresence mantém o dialog aberto até concluir
        // a saída. Nos demais usos, o fechamento continua imediato.
        if (!springAnimation) {
            finishClosing();
        }
    }, [open, springAnimation, finishClosing]);

    useEffect(() => {
        return () => {
            const dialog = dialogRef.current;
            if (dialog?.open) dialog.close();

            releaseScrollLockRef.current?.();
            releaseScrollLockRef.current = null;
        };
    }, []);

    function handleCancel(event) {
        event.preventDefault();
        onOpenChange?.(false);
    }

    function handleBackdropClick(event) {
        if (event.target !== event.currentTarget) return;

        const rect = event.currentTarget.getBoundingClientRect();
        const clicouNoBackdrop = (
            event.clientX < rect.left
            || event.clientX > rect.right
            || event.clientY < rect.top
            || event.clientY > rect.bottom
        );

        if (clicouNoBackdrop) onOpenChange?.(false);
    }

    const surfaceContent = (
        <>
            <button
                type="button"
                className="ui-dialog__close"
                data-ui-sfx-hover
                aria-label={closeLabel}
                title={closeLabel}
                onClick={() => onOpenChange?.(false)}
            >
                <X size={19} strokeWidth={1.8} aria-hidden="true" />
            </button>
            {children}
        </>
    );

    const layerVariants = {
        hidden: {},
        visible: {},
        exit: {
            transition: { when: "afterChildren" },
        },
    };

    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: reduceMotion ? 0.01 : 0.22,
                ease: [0.22, 1, 0.36, 1],
            },
        },
        exit: {
            opacity: 0,
            transition: {
                duration: reduceMotion ? 0.01 : 0.18,
                ease: "easeOut",
            },
        },
    };

    const surfaceVariants = {
        hidden: {
            opacity: 0,
            y: reduceMotion ? 0 : 18,
            scale: reduceMotion ? 1 : 0.965,
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: reduceMotion
                ? { duration: 0.01 }
                : {
                    type: "spring",
                    stiffness: 340,
                    damping: 28,
                    mass: 0.8,
                },
        },
        exit: {
            opacity: 0,
            y: reduceMotion ? 0 : 10,
            scale: reduceMotion ? 1 : 0.975,
            transition: reduceMotion
                ? { duration: 0.01 }
                : {
                    type: "spring",
                    stiffness: 420,
                    damping: 34,
                    mass: 0.7,
                },
        },
    };

    const dialogClassName = [
        "ui-dialog",
        springAnimation ? "ui-dialog--spring" : "",
        className,
    ].filter(Boolean).join(" ");

    return (
        <dialog
            ref={dialogRef}
            className={dialogClassName}
            aria-label={title}
            aria-labelledby={title ? titleId : undefined}
            onCancel={handleCancel}
            onClick={springAnimation ? undefined : handleBackdropClick}
        >
            {title && <h2 id={titleId} className="sr-only">{title}</h2>}

            {springAnimation ? (
                <AnimatePresence onExitComplete={finishClosing}>
                    {open && (
                        <motion.div
                            key="dialog-layer"
                            className="ui-dialog__layer"
                            variants={layerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            <motion.div
                                className="ui-dialog__backdrop"
                                variants={backdropVariants}
                                aria-hidden="true"
                                onClick={() => onOpenChange?.(false)}
                            />

                            <motion.div
                                className="ui-dialog__surface"
                                variants={surfaceVariants}
                            >
                                {surfaceContent}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            ) : (
                <div className="ui-dialog__surface">
                    {surfaceContent}
                </div>
            )}
        </dialog>
    );
}

export default Dialog;
