import { team } from "@/data/content";
import Avatar from "@/components/ui/Avatar";
import Em from "@/components/ui/Em";
import FlipCard from "@/components/ui/FlipCard";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Team() {
  return (
    <Section id="team" tone="surface">
      <SectionHeader center tag="Meet the humans" title={<>The humans <Em>behind</Em> the code.</>}
        description="No middlemen or outsourced freelancers. Hover (or tap) a card to flip it." />
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
        {team.map((m, i) => (
          <Reveal key={m.name} delay={i * 90}>
            <FlipCard
              front={
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <Avatar src={m.image} name={m.name} size={112} className="text-3xl" />
                  <span className="eyebrow">{m.badge}</span>
                  <div>
                    <h3 className="text-xl">{m.name}</h3>
                    <p className="mt-1 text-[0.88rem] text-muted">{m.role}</p>
                  </div>
                  <p className="text-xs font-semibold text-brand">Flip me ↻</p>
                </div>
              }
              back={
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-paper/50">Superpower</p>
                    <p className="mb-5 font-display text-[1.45rem] italic leading-snug">“{m.power}”</p>
                    <p className="text-[0.9rem] text-paper/75">{m.bio}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2">{m.skills.map((s) => <li key={s} className="rounded-full border border-paper/25 px-2.5 py-1 text-[0.74rem]">{s}</li>)}</ul>
                </div>
              }
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
