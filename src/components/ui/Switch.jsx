"use client";

import { cn } from "@/lib/cn";

/** Accessible on/off switch (used by the "flip the switch" comparison). */
export default function Switch({ checked, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cn("relative h-9 w-[68px] rounded-full border border-line transition-colors duration-300", checked ? "bg-brand" : "bg-surface-hover")}>
      <span className={cn("absolute left-1 top-1 h-7 w-7 rounded-full bg-paper shadow-mock transition-transform duration-300 ease-out", checked && "translate-x-[32px]")} />
    </button>
  );
}
