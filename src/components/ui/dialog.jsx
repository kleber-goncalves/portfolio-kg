import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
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
        };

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

        documentElement.style.setProperty("overflow", "hidden");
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

        window.scrollTo(snapshot.scrollX, snapshot.scrollY);
    };
};

function Dialog({
    open,
    onOpenChange,
    title,
    closeLabel = "Fechar janela",
    children,
    className = "",
}) {
    const dialogRef = useRef(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return undefined;

        if (!open) {
            if (dialog.open) dialog.close();
            return undefined;
        }

        if (!dialog.open) {
            dialog.showModal();
        }

        const releaseScrollLock = lockDocumentScroll();

        return () => {
            if (dialog.open) dialog.close();
            releaseScrollLock();
        };
    }, [open]);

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

    return (
        <dialog
            ref={dialogRef}
            className={"ui-dialog " + className}
            aria-label={title}
            aria-labelledby={title ? titleId : undefined}
            onCancel={handleCancel}
            onClick={handleBackdropClick}
        >
            {title && <h2 id={titleId} className="sr-only">{title}</h2>}

            <div className="ui-dialog__surface">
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
            </div>
        </dialog>
    );
}

export default Dialog;
