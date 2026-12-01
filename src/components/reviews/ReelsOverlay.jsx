"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import ReelsFeed from "./ReelsFeed";

/** Full-screen reels viewer. `items` = videos to scroll through, `startIndex` = which one opens first. */
export default function ReelsOverlay({ items, startIndex = 0, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm md:p-6"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label="Video reviews"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video reviews"
        className="absolute z-10 grid text-white rounded-full right-4 top-4 h-10 w-10 place-items-center bg-white/15 hover:bg-white/25"
      >
        <X className="w-5 h-5" />
      </button>
      <ReelsFeed
        items={items}
        startIndex={startIndex}
        autoFocus
        className="h-[100dvh] md:h-[min(88vh,760px)]"
      />
    </div>
  );
}
