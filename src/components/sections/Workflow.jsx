"use client";

import { useState } from "react";
import { workflow } from "@/data/content";
import { cn } from "@/lib/cn";
import Em from "@/components/ui/Em";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Workflow() {
  const { steps } = workflow;
  const last = steps.length - 1;
  const [active, setActive] = useState(0);

  const current = steps[active] ?? steps[0];
  const isCurrentBoss = active === last;

  return (
    <Section id="process" tone="surface">
      <SectionHeader
        tag={workflow.label}
        title={
          <>
            How it works. <Em>Level by level.</Em>
          </>
        }
        description="Know the milestones before you pay for the first one."
      />

      {/* MOBILE: Clean Vertical Accordion (< lg) */}
      <ol className="flex flex-col gap-3 lg:hidden">
        {steps.map((s, i) => {
          const isOpen = i === active;
          const isBoss = i === last;

          return (
            <li
              key={s.title}
              className={cn(
                "overflow-hidden transition-all",
                isBoss
                  ? "rounded-card bg-ink text-paper"
                  : "panel bg-paper text-ink"
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActive(i)}
                className="flex items-center justify-between w-full gap-3 p-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "inline-flex h-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                      isBoss
                        ? "bg-paper px-2.5 text-ink"
                        : "w-7 bg-ink text-paper"
                    )}
                  >
                    {isBoss ? "⭐ Boss" : `0${i + 1}`}
                  </span>
                  <span className="font-bold">{s.title}</span>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    "text-sm font-bold transition-transform duration-200",
                    isOpen && "rotate-90"
                  )}
                >
                  →
                </span>
              </button>

              {isOpen && (
                <p
                  className={cn(
                    "border-t px-4 pb-4 pt-3 text-sm leading-relaxed",
                    isBoss
                      ? "border-paper/15 text-paper/80"
                      : "border-line text-muted"
                  )}
                >
                  {s.body}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {/* DESKTOP: 2-Column Split Stage (lg+) */}
      <div className="hidden gap-6 lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-stretch">
        <ol className="flex flex-col gap-3">
          {steps.map((s, i) => {
            const isSelected = i === active;
            const isBoss = i === last;

            return (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all",
                    isSelected
                      ? isBoss
                        ? "border-ink bg-ink text-paper shadow-panel"
                        : "border-ink bg-paper text-ink shadow-panel"
                      : "border-line bg-paper/70 text-ink hover:border-ink/40 hover:bg-paper"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        "inline-flex h-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                        isBoss ? "px-3" : "w-8",
                        isSelected
                          ? isBoss
                            ? "bg-paper text-ink"
                            : "bg-ink text-paper"
                          : "bg-ink/10 text-ink"
                      )}
                    >
                      {isBoss ? "⭐ Boss" : `0${i + 1}`}
                    </span>
                    <span className="text-[1.02rem] font-bold">{s.title}</span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "text-sm font-bold transition-transform",
                      isSelected ? "translate-x-0.5 opacity-100" : "opacity-40"
                    )}
                  >
                    →
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div
          className={cn(
            "flex flex-col justify-between p-8 transition-all",
            isCurrentBoss
              ? "rounded-card bg-ink text-paper shadow-panel"
              : "panel bg-paper shadow-panel"
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-6">
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.08em]",
                  isCurrentBoss ? "bg-paper text-ink" : "bg-ink text-paper"
                )}
              >
                {isCurrentBoss ? "⭐ Boss level" : `Level 0${active + 1}`}
              </span>
              <span
                className={cn(
                  "text-xs font-semibold uppercase tracking-[0.08em]",
                  isCurrentBoss ? "text-paper/60" : "text-muted"
                )}
              >
                0{active + 1} / 0{steps.length}
              </span>
            </div>

            <h3 className="mb-4 text-2xl font-bold tracking-tight">
              {current.title}
            </h3>
            <p
              className={cn(
                "text-base leading-relaxed",
                isCurrentBoss ? "text-paper/80" : "text-muted"
              )}
            >
              {current.body}
            </p>
          </div>

          <div className="flex items-center justify-between pt-5 mt-8 border-t border-current/10">
            <button
              type="button"
              disabled={active === 0}
              onClick={() => setActive((p) => Math.max(0, p - 1))}
              className="px-4 py-2 text-xs font-bold transition border rounded-xl border-current/20 hover:bg-current/5 disabled:cursor-not-allowed disabled:opacity-35"
            >
              ← Previous
            </button>
            <button
              type="button"
              disabled={active === last}
              onClick={() => setActive((p) => Math.min(last, p + 1))}
              className="px-4 py-2 text-xs font-bold transition border rounded-xl border-current/20 hover:bg-current/5 disabled:cursor-not-allowed disabled:opacity-35"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}