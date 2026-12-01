"use client";

import { useState } from "react";
import { quiz } from "@/data/content";
import { getService } from "@/data/services";
import { waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";
import Em from "@/components/ui/Em";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Quiz() {
  const [picked, setPicked] = useState(null);
  const option = quiz.options.find((o) => o.id === picked);
  const service = option && getService(option.service);

  return (
    <Section id="quiz">
      <SectionHeader center tag={quiz.label} title={<>Which <Em>Webvanta</Em> are you?</>} description={quiz.sub} />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8">
        <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Pick the statement that fits you">
          {quiz.options.map((o) => (
            <button key={o.id} type="button" aria-pressed={picked === o.id} onClick={() => setPicked(o.id)} className="pill px-5 py-3 text-[0.95rem]">{o.text}</button>
          ))}
        </div>
        <div aria-live="polite" className="w-full">
          {option && service && (
            <div className="panel flex animate-fade-up flex-col items-start gap-4 bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="section-tag !mb-1 text-brand">Your match</p>
                <h3 className="text-2xl">{service.emoji} {service.title}</h3>
                <p className="text-muted">{option.reply}</p>
              </div>
              <Button href={waLink(`Hello Webvanta, I'd like to talk about: ${service.title}.`)} external>Show me →</Button>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
