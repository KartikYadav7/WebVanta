import { stats } from "@/data/content";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Stats() {
  return (
    <Section>
      <SectionHeader center tag="The numbers don’t lie" title="Small studio. Serious output." />
      <dl className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="panel flex flex-col p-6">
            <dd className="order-1 text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.1] tracking-[-0.03em]"><CountUp to={s.to} suffix={s.suffix} /></dd>
            <dt className="order-2 mt-2 font-semibold">{s.label}</dt>
            <dd className="order-3 mt-1 text-[0.86rem] text-muted">{s.note}</dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
