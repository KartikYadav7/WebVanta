import { industries, stack } from "@/data/content";
import Em from "@/components/ui/Em";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

export default function TechStack() {
  return (
    <Section tone="surface">
      <SectionHeader tag="Modern tooling" title={<>Engineering & <Em>graphic design</Em> stack.</>} />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {stack.map((g) => (
          <div key={g.group}>
            <p className="section-tag">{g.group}</p>
            <ul className="flex flex-wrap gap-2">{g.items.map((i) => <li key={i} className="tag bg-paper">{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="mt-12 border-t border-line pt-8">
        <p className="section-tag">Industries we accelerate</p>
        <ul className="flex flex-wrap gap-2">{industries.map((i) => <li key={i} className="tag bg-brand-soft text-brand">{i}</li>)}</ul>
      </div>
    </Section>
  );
}
