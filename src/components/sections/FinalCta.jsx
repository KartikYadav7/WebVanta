import { finalCta } from "@/data/content";
import { waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";
import Reveal from "@/components/ui/Reveal";

export default function FinalCta() {
  return (
    <section className="py-16 md:py-[92px]">
      <Container>
        <Reveal className="flex flex-col items-center gap-6 rounded-panel bg-ink px-6 py-16 text-center text-paper md:py-24">
          <span aria-hidden className="text-5xl">🚀</span>
          <h2 className="max-w-[16ch] text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[1.05] tracking-[-0.035em]">Ready for <Em>liftoff?</Em></h2>
          <p className="max-w-[46ch] text-lg text-paper/70">{finalCta.body}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" variant="light" size="lg">Start a project →</Button>
            <Button href={waLink()} external variant="brand" size="lg">Chat on WhatsApp</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
