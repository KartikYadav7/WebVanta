"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { tiers } from "@/data/pricing";
import { usePreferences } from "@/context/PreferencesContext";
import { formatPrice } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import Button from "@/components/ui/Button";
import Em from "@/components/ui/Em";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

const billing = [
  { id: "oneTime", label: "One-time project", suffix: "" },
  { id: "retainer", label: "Monthly retainer & SLA", suffix: "/mo" },
];

export default function Packages() {
  const [mode, setMode] = useState("oneTime");
  const { currency } = usePreferences();
  const current = billing.find((b) => b.id === mode);

  return (
    <Section id="pricing">
      <SectionHeader tag="Transparent investment" title={<>Clear prices. <Em>No fog.</Em></>}
        description="Switch between a one-time build and a monthly retainer. Use the header switch for INR or USD."
        action={
          <div role="group" aria-label="Billing type" className="inline-flex rounded-full border border-line bg-paper p-1">
            {billing.map((b) => (
              <button key={b.id} type="button" aria-pressed={mode === b.id} onClick={() => setMode(b.id)}
                className={cn("rounded-full px-4 py-2 text-sm font-semibold transition-colors", mode === b.id ? "bg-ink text-paper" : "text-muted hover:text-ink")}>{b.label}</button>
            ))}
          </div>
        } />
      <div className="grid items-stretch gap-5 lg:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.id} className={cn("relative flex flex-col gap-5 rounded-card border p-8", t.featured ? "border-ink bg-ink text-paper shadow-lift-lg" : "panel")}>
            {t.featured && <span className="absolute -top-3 right-6 rounded-full bg-brand px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-white">Most popular</span>}
            <div>
              <h3 className="text-xl">{t.name}</h3>
              <p className={cn("mt-1 text-[0.92rem]", t.featured ? "text-paper/70" : "text-muted")}>{t.blurb}</p>
            </div>
            <p className="text-[2.6rem] font-bold leading-none tracking-[-0.03em]">
              <span className={cn("mr-1.5 text-sm font-medium", t.featured ? "text-paper/60" : "text-muted")}>from</span>
              {formatPrice(t[mode], currency)}
              <span className={cn("text-base font-medium", t.featured ? "text-paper/60" : "text-muted")}>{current.suffix}</span>
            </p>
            <ul className="flex flex-col gap-2.5 text-[0.93rem]">
              {t.features.map((f) => <li key={f} className="flex items-start gap-2"><Check aria-hidden className={cn("mt-1 h-4 w-4 shrink-0", t.featured ? "text-paper" : "text-brand")} />{f}</li>)}
            </ul>
            <Button className="mt-auto w-full" variant={t.featured ? "light" : "secondary"} external
              href={waLink(`Hello Webvanta, I'm interested in the ${t.name} package (${current.label}).`)}>Choose {t.name}</Button>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Final quotes depend on scope. Every proposal includes milestone dates and 100% source ownership.</p>
    </Section>
  );
}
