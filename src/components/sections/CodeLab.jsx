import { codeLab } from "@/data/content";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";

export default function CodeLab() {
  const [pre, em] = codeLab.title.split("*").length > 1 ? [codeLab.title.split("*")[0], codeLab.title.split("*")[1]] : [codeLab.title, ""];
  return (
    <Section id="lab">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="section-tag">{codeLab.label}</span>
          <h2 className="mb-4 max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.03em]">
            {pre}<em className="font-display text-[1.08em] font-normal italic">{em}</em>.
          </h2>
          <p className="mb-6 max-w-[48ch] text-muted">{codeLab.body}</p>
          <ul className="flex flex-wrap gap-2">{codeLab.chips.map((c) => <li key={c} className="tag">{c}</li>)}</ul>
        </Reveal>
        <Reveal delay={120} className="overflow-hidden rounded-panel bg-ink text-paper shadow-lift-lg" aria-label="Terminal example">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-paper/20" /><span className="h-3 w-3 rounded-full bg-paper/20" /><span className="h-3 w-3 rounded-full bg-paper/20" />
            <span className="ml-3 text-xs text-paper/50">webvanta ~ studio</span>
          </div>
          <div className="space-y-4 p-6 font-mono text-[0.9rem] leading-relaxed">
            <p><span className="text-paper/50">you@webvanta:~$</span> {codeLab.prompt}</p>
            <p className="text-[#a7f3d0]">✦ {codeLab.reply}</p>
            <p><span className="text-paper/50">you@webvanta:~$</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-paper" /></p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
