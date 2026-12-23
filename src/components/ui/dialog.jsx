import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import "./dialog.css";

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

        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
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
