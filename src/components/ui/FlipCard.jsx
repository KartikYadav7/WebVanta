"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/** 3D flip card: hover on desktop, tap / Enter / Space on touch & keyboard. */
export default function FlipCard({ front, back, className }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((v) => !v);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      onClick={toggle}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }}
      className={cn("flip", flipped && "is-flipped", className)}
    >
      <div className="flip-inner">
        <div className="flip-face bg-paper">{front}</div>
        <div className="flip-face flip-back bg-ink text-paper">{back}</div>
      </div>
    </div>
  );
}
