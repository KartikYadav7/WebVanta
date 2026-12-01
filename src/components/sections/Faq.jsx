import { faqs } from "@/data/content";
import { waLink } from "@/lib/whatsapp";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Em from "@/components/ui/Em";
import Section from "@/components/ui/Section";

export default function Faq() {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[380px_1fr]">
        <div className="flex flex-col items-start gap-4">
          <span className="section-tag !mb-0">Need help?</span>
          <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.03em]">Questions? <Em>Answers.</Em></h2>
          <p className="text-muted">Can’t find yours? Ask the founder directly.</p>
          <Button href={waLink("Hello Webvanta, I have a question.")} external variant="secondary">Ask on WhatsApp →</Button>
        </div>
        <Accordion items={faqs} />
      </div>
    </Section>
  );
}
