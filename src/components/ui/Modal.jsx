"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/** Accessible modal: Esc / backdrop to close, body scroll lock, focus on open. */
export default function Modal({ open, onClose, title, children }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/50 p-5 backdrop-blur-sm" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-label={title} className="relative max-h-[90vh] w-full max-w-[620px] animate-fade-up overflow-y-auto rounded-panel border border-line bg-paper p-8">
        <button ref={closeRef} type="button" aria-label="Close" onClick={onClose} className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-line bg-surface hover:bg-surface-hover">
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}
