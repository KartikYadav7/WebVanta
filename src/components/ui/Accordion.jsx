"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

/** Single-open accessible accordion. items: [{ q, a }] */
export default function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const uid = useId();
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${uid}-p${i}`;
        return (
          <div key={item.q} className={cn("rounded-card border border-line transition-colors", isOpen ? "bg-surface" : "bg-paper")}>
            <h3 className="text-base">
              <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold">
                {item.q}
                <Plus aria-hidden className={cn("h-5 w-5 shrink-0 transition-transform duration-300 ease-out", isOpen && "rotate-45")} />
              </button>
            </h3>
            <div id={panelId} role="region" hidden={!isOpen} className="px-5 pb-5 text-[0.95rem] text-muted">{item.a}</div>
          </div>
        );
      })}
    </div>
  );
}
