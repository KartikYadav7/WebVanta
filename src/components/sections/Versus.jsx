"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { versus } from "@/data/content";
import { cn } from "@/lib/cn";
import Em from "@/components/ui/Em";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Switch from "@/components/ui/Switch";

/** "Your brain on other agencies" flip-the-switch comparison. */
export default function Versus() {
  const [us, setUs] = useState(false);
  const data = us ? versus.us : versus.other;
  const Icon = us ? Check : X;

  return (
    <Section id="compare">
      <SectionHeader center tag={versus.label} title={<>Your brain on <Em>other agencies.</Em></>} description={versus.sub} />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8">
        <div className="flex items-center gap-4 text-sm font-semibold">
          <span className={cn(!us ? "text-ink" : "text-muted")}>Typical agency</span>
          <Switch checked={us} onChange={setUs} label="Compare with Webvanta" />
          <span className={cn(us ? "text-brand" : "text-muted")}>Webvanta</span>
        </div>
        <div aria-live="polite" className={cn("panel w-full p-8 transition-colors duration-500", us && "border-brand bg-brand-soft")}>
          <div className="mb-6 flex items-center gap-4">
            <span aria-hidden className="text-5xl">{data.mood}</span>
            <div>
              <h3 className="text-2xl">{data.title}</h3>
              <p className="text-sm text-muted">{data.caption}</p>
            </div>
          </div>
          <ul className="flex flex-col gap-3">
            {data.points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <Icon aria-hidden className={cn("mt-1 h-4 w-4 shrink-0", us ? "text-brand" : "text-muted")} />
                <span className={us ? "font-medium" : "text-muted"}>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
