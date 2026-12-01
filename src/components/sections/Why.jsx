import { whyItems } from "@/data/content";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Why() {
  return (
    <Section id="why" tone="surface">
      <SectionHeader tag="Why brands partner with us" title="One accountable team. Zero template bloat." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {whyItems.map((item, i) => (
          <Reveal key={item.title} delay={i * 70} className="panel panel-lift p-[30px]">
            <span className="mb-[18px] block text-[0.8rem] font-bold text-brand">0{i + 1}</span>
            <h3 className="mb-2.5 text-[1.22rem]">{item.title}</h3>
            <p className="text-[0.93rem] text-muted">{item.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
