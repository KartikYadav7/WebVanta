import Link from "next/link";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { waLink } from "@/lib/whatsapp";
import Container from "@/components/ui/Container";

const h = "mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-ink";
const a = "text-muted transition-colors hover:text-ink";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface pb-28 pt-16 text-[0.9rem] lg:pb-12">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2.5 text-lg font-bold tracking-[-0.02em]">
              <span aria-hidden className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-ink text-sm text-paper">W</span>Webvanta
            </span>
            <p className="max-w-xs text-muted">Hand-coded websites, e-commerce, custom CRM/ERP and label & logo design for ambitious businesses in India and worldwide.</p>
            <p className="inline-flex items-center gap-2 text-muted"><span className="pulse-dot" /> All studio systems operational</p>
          </div>
          <div>
            <h3 className={h}>Pages</h3>
            <ul className="flex flex-col gap-2">
              {siteConfig.nav.map((l) => <li key={l.href}><Link href={l.href} className={a}>{l.label}</Link></li>)}
              <li><Link href="/#contact" className={a}>Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className={h}>Solutions</h3>
            <ul className="flex flex-col gap-2">
              {services.slice(0, 6).map((s) => <li key={s.id}><Link href={`/services/${s.id}`} className={a}>{s.title}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className={h}>Talk to us</h3>
            <ul className="flex flex-col gap-2">
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className={a}>WhatsApp {siteConfig.contact.phone}</a></li>
              <li><a href={`mailto:${siteConfig.contact.email}`} className={a}>{siteConfig.contact.email}</a></li>
              <li><a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className={a}>Instagram @webvanta.tech</a></li>
              <li><a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className={a}>GitHub</a></li>
              <li className="pt-2 text-muted/80">{siteConfig.location}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-muted">
          <p>© {new Date().getFullYear()} Webvanta. All rights reserved.</p>
          <p>{siteConfig.hours}</p>
        </div>
      </Container>
    </footer>
  );
}
