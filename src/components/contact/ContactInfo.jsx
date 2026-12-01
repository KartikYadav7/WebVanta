import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";

const steps = [
  { title: "We read your brief", text: "A human reviews it the same day, no auto-replies." },
  { title: "Roadmap in 24 hours", text: "Scope, milestones, timeline and a clear quote." },
  { title: "Kick-off call", text: "Agree the plan, then we start building." },
];

function InfoRow({ icon: Icon, children }) {
  return (
    <p className="flex items-start gap-3">
      <Icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
      <span>{children}</span>
    </p>
  );
}

export default function ContactInfo() {
  const phoneHref = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;

  return (
    <aside className="flex flex-col gap-4">
      <div className="p-6 panel rounded-panel bg-ink text-paper">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-paper/60">Fastest reply</p>
        <p className="mt-1 mb-1 text-2xl font-bold">WhatsApp desk</p>
        <p className="mb-4 text-paper/70">{siteConfig.contact.phone}</p>
        <Button variant="light" href={waLink()} external className="w-full">
          Chat now
        </Button>
      </div>

      <div className="flex flex-col gap-3 p-6 text-sm border panel rounded-panel border-line bg-paper">
        <InfoRow icon={Mail}>
          <a href={`mailto:${siteConfig.contact.email}`} className="underline underline-offset-4">
            {siteConfig.contact.email}
          </a>
        </InfoRow>
        <InfoRow icon={Phone}>
          <a href={phoneHref} className="underline underline-offset-4">
            {siteConfig.contact.phone}
          </a>
        </InfoRow>
        <InfoRow icon={MapPin}>{siteConfig.location}</InfoRow>
        <InfoRow icon={Clock}>{siteConfig.hours} (24/7 cloud SLA)</InfoRow>
        <a
          href="https://maps.google.com/?q=Hapur,Uttar+Pradesh,India"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline underline-offset-4"
        >
          Open on Google Maps
        </a>
      </div>

      <div className="p-6 border panel rounded-panel border-line bg-surface">
        <p className="section-tag">What happens next</p>
        <ol className="flex flex-col gap-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-[0.8rem] font-bold text-brand">
                {i + 1}
              </span>
              <div>
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="text-sm text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}