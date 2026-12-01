"use client";

import { useMemo, useState } from "react";
import { services } from "@/data/services";
import { waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";
import Em from "@/components/ui/Em";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

/** "Build your own bundle": pick services and request a quotation on WhatsApp. */
export default function Bundle() {
  const [picked, setPicked] = useState(["websites", "seo"]);

  const chosen = useMemo(
    () => services.filter((s) => picked.includes(s.id)),
    [picked]
  );

  const toggle = (id) =>
    setPicked((p) =>
      p.includes(id) ? p.filter((x) => x !== id) : [...p, id]
    );

  const quoteHref = waLink(
    `Hello Webvanta, I'd like a bundle quote for: ${chosen
      .map((s) => s.title)
      .join(", ")}.`
  );

  return (
    <Section id="bundle" tone="surface">
      <SectionHeader
        center
        tag="Mix & match"
        title={
          <>
            Build your <Em>own</Em> bundle.
          </>
        }
        description="Tap the services you need and request a custom quotation."
      />

      <div className="mx-auto grid max-w-5xl items-start gap-6 lg:grid-cols-[1fr_340px]">
        <div
          className="flex flex-wrap gap-3"
          role="group"
          aria-label="Choose services"
        >
          {services.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={picked.includes(s.id)}
              onClick={() => toggle(s.id)}
              className="pill px-5 py-3 text-[0.95rem]"
            >
              <span aria-hidden>{s.emoji}</span>
              {s.title}
            </button>
          ))}
        </div>

        <div className="p-6 panel shadow-panel" aria-live="polite">
          <p className="section-tag">Your bundle</p>

          {chosen.length === 0 ? (
            <p className="text-muted">
              Select at least one service to request a quotation.
            </p>
          ) : (
            <>
              <ul className="mb-5 flex flex-col gap-2 text-[0.95rem]">
                {chosen.map((s) => (
                  <li key={s.id}>
                    {s.emoji} {s.title}
                  </li>
                ))}
              </ul>

              <Button className="w-full" href={quoteHref} external>
                Request bundle quote →
              </Button>
            </>
          )}
        </div>
      </div>
    </Section>
  );
}