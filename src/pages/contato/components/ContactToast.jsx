import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

const TOAST_DURATION = {
    success: 5000,
    error: 7000,
};

function ContactToast({ toast, onClose }) {
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        if (!toast || typeof window === "undefined") return undefined;
        const duration = TOAST_DURATION[toast.type] ?? TOAST_DURATION.success;
        const timeoutId = window.setTimeout(onClose, duration);
        return () => window.clearTimeout(timeoutId);
    }, [toast?.id, toast?.type, onClose]);

    if (typeof document === "undefined") return null;
    const isSuccess = toast?.type === "success";
    const Icon = isSuccess ? CheckCircle2 : AlertCircle;

    return createPortal(
        <div className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-[10002] flex justify-center px-4 b-md:inset-x-auto b-md:bottom-auto b-md:right-6 b-md:top-6 b-md:w-[min(26rem,calc(100vw-3rem))] b-md:justify-end b-md:px-0">
            <AnimatePresence initial={false}>
                {toast && (
                    <motion.div
                        key={toast.id}
                        data-contact-toast={toast.type}
                        role={isSuccess ? "status" : "alert"}
                        aria-live={isSuccess ? "polite" : "assertive"}
                        aria-atomic="true"
                        initial={{ opacity: 0, y: reducedMotion ? 0 : 12, scale: reducedMotion ? 1 : 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: reducedMotion ? 0 : 8, scale: reducedMotion ? 1 : 0.98 }}
                        transition={{ duration: reducedMotion ? 0.01 : 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className={[
                            "pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-md border bg-carbon/95 px-4 py-4 shadow-[0_18px_50px_rgba(0,0,0,0.42)] backdrop-blur-xl",
                            isSuccess ? "border-success/40" : "border-red-300/40",
                        ].join(" ")}
                    >
                        <Icon
                            aria-hidden="true"
                            className={[
                                "mt-0.5 h-5 w-5 shrink-0",
                                isSuccess ? "text-success" : "text-red-300",
                            ].join(" ")}
                        />
                        <div className="min-w-0 flex-1">
                            <p className={[
                                "font-space text-sm font-semibold tracking-tight",
                                isSuccess ? "text-success" : "text-red-300",
                            ].join(" ")}>
                                {isSuccess ? "Mensagem enviada com sucesso" : "Falha no envio"}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-ivory/90">{toast.message}</p>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Fechar notificação"
                            className="shrink-0 rounded-sm p-1 text-steel transition-colors hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                        >
                            <X aria-hidden="true" className="h-4 w-4" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>,
        document.body,
    );
}

export default ContactToast;
