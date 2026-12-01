import { hero } from "@/data/content";
import { waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";
import Reveal from "@/components/ui/Reveal";

export default function Hero() {
  return (
    <section id="top" className="pt-16 pb-16 border-b border-line md:pb-20 md:pt-24">
      <Container className="flex flex-col items-center text-center">
        <Reveal><div className="eyebrow"><span className="pulse-dot" />{hero.eyebrow}</div></Reveal>

        <Reveal delay={80}>
          <h1 className="mx-auto mb-6 mt-6 max-w-[18ch] text-[clamp(2.8rem,6.4vw,5.1rem)] leading-[1.03] tracking-[-0.035em]">
            Websites that Sell. <Em>Software that runs the shop.</Em>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mb-9 max-w-[58ch] text-[clamp(1.05rem,1.6vw,1.22rem)] text-muted">
            No page-builders. No middlemen. No surprise invoices. Hand-coded sites, stores, CRMs and labels from a team you can connect today, and you own every file.
          </p>
        </Reveal>

        <Reveal delay={240} className="mb-8 flex flex-wrap justify-center gap-3.5">
          <Button href="#contact" size="lg">Start a project →</Button>
          <Button href={waLink()} external variant="secondary" size="lg">Free Strategy Call</Button>
        </Reveal>

        <Reveal delay={300} className="flex items-center gap-3 mb-12 text-sm text-muted">
          <span aria-hidden className="tracking-widest text-brand">★★★★★</span>
          <span><strong className="text-ink">{hero.proof}</strong></span>
        </Reveal>

        <Reveal delay={360} className="w-full max-w-xl p-6 text-left panel shadow-panel">
          <div className="flex items-center justify-between mb-3 text-sm font-semibold">
            <span>🚀 {hero.fuelLabel}</span>
            <span className="text-brand">Launch fuel 100%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-surface-hover" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} aria-label="Launch fuel">
            <div className="h-full rounded-full animate-fuel bg-brand motion-reduce:animate-none" />
          </div>
          <p className="mt-3 text-[0.82rem] text-muted">{hero.ps}</p>
        </Reveal>
      </Container>
    </section>
  );
}
