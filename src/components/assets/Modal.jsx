import { useEffect, useRef, useState } from "react";
import { useI18n } from "../../i18n/LanguageProvider";
import "./Modal.css";

export default function Modal({
    title,
    children,
    primaryLabel,
    secondaryLabel,
    onPrimary, btn
}) {
    const { t } = useI18n();
    const modalTitle = title ?? t.modal.title;
    const primary = primaryLabel ?? t.modal.primary;
    const secondary = secondaryLabel ?? t.modal.secondary;
    const cardRef = useRef(null);
    const [open, setOpen] = useState(false)
    const onClose = () => setOpen(false)

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        cardRef.current?.focus();
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [open, onClose]);

    return <div onClick={() => setOpen(true)}>
        {btn}
        {open && (
            <div className="charm-backdrop" onMouseDown={onClose}>
                <div
                    className="charm-card"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="charm-title"
                    tabIndex={-1}
                    ref={cardRef}
                    onMouseDown={(e) => e.stopPropagation()}
                >
                    <span className="charm-glow charm-glow--a" aria-hidden="true" />
                    <span className="charm-glow charm-glow--b" aria-hidden="true" />
                    <span className="charm-steam" aria-hidden="true" />

                    <button className="charm-close" onClick={onClose} aria-label={t.modal.close}>
                        ×
                    </button>

                    <h2 id="charm-title" className="charm-title">{modalTitle}</h2>

                    <div className="charm-body">
                        {children ?? (
                            <p>{t.modal.body}</p>
                        )}
                    </div>

                    <div className="charm-actions">
                        <button
                            className="charm-btn charm-btn--primary"
                            onClick={onPrimary ?? onClose}
                        >
                            {primary}
                        </button>
                        <button className="charm-btn charm-btn--ghost" onClick={onClose}>
                            {secondary}
                        </button>
                    </div>
                </div>
            </div>
        )}
    </div>
}