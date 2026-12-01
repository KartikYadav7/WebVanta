import { Check } from "lucide-react";
import { desk } from "@/data/content";
import { waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";

/** WhatsApp "community" block: copy on the left, phone-style chat on the right. */
export default function Desk() {
  return (
    <Section id="desk">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="section-tag">{desk.label}</span>
          <h2 className="mb-4 max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.03em]">{desk.title}</h2>
          <p className="mb-6 max-w-[48ch] text-muted">{desk.body}</p>
          <ul className="mb-8 flex flex-col gap-2.5">
            {desk.points.map((p) => <li key={p} className="flex items-start gap-2.5"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand" />{p}</li>)}
          </ul>
          <Button href={waLink()} external size="lg">Join the WhatsApp desk →</Button>
        </Reveal>
        <Reveal delay={120} className="mx-auto w-full max-w-sm rounded-[36px] border border-line bg-surface p-4 shadow-lift">
          <div className="mb-3 flex items-center gap-3 rounded-2xl bg-paper px-4 py-3">
            <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sm font-bold text-paper">W</span>
            <div className="leading-tight"><p className="text-sm font-bold">Webvanta Desk</p><p className="text-xs text-muted">online · replies within 24h</p></div>
          </div>
          <ul className="flex flex-col gap-2.5 px-1 pb-2" aria-label="Example chat">
            {desk.chat.map((m, i) => (
              <li key={i} className={cn("max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.88rem]", m.from === "you" ? "self-end bg-[#ecfdf5] text-[#065f46] dark:bg-[#052e16] dark:text-[#6ee7b7]" : "self-start border border-line bg-paper")}>
                {m.text}<span className="mt-1 block text-right text-[0.66rem] opacity-50">{m.time}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
