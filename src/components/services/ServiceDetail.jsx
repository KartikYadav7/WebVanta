import Link from "next/link";
import { Check } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function ServiceDetail({ s, compact = false }) {
  return (
    <article
      id={s.id}
      className={cn(
        "panel overflow-hidden scroll-mt-28",
        compact ? "flex flex-col" : "grid gap-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      )}
    >
      <div className={cn(`visual-${s.visual} relative border-line p-6 sm:p-8`, compact ? "border-b" : "border-b lg:border-b-0 lg:border-r")}>
        <span className="self-start rounded-full bg-ink px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-paper">
          {s.badge}
        </span>
        <h2 className="mt-5 mb-3 text-3xl sm:text-4xl">
          {s.emoji} {s.title}
        </h2>
        <p className="mb-4 text-muted">{s.blurb}</p>
        <p className="mb-6 font-display text-[1.15rem] italic">{s.quip}</p>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="section-tag mb-1">Timeline</dt>
            <dd className="font-semibold">{s.timeline}</dd>
          </div>
          <div>
            <dt className="section-tag mb-1">Starts from</dt>
            <dd className="font-semibold">
              ₹{s.from.inr.toLocaleString("en-IN")} / ${s.from.usd}
            </dd>
          </div>
        </dl>
        <div className="flex flex-wrap gap-3 mt-8">
          <Button href={waLink(`Hello Webvanta, I'd like a quote for: ${s.title}.`)} external>
            Get quote →
          </Button>
          {compact && (
            <Button href={`/services/${s.id}`} variant="secondary">
              Full brief →
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-8 p-6 sm:p-8">
        <section>
          <h3 className="mb-3 text-lg">What’s included</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {s.deliverables.map((item) => (
              <li key={item} className="flex gap-2 text-[0.92rem]">
                <Check className="w-4 h-4 mt-1 shrink-0 text-brand" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="mb-3 text-lg">Best for</h3>
          <ul className="flex flex-col gap-2">
            {s.idealFor.map((item) => (
              <li key={item} className="text-[0.92rem] text-muted">
                — {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="mb-3 text-lg">How we run it</h3>
          <ol className="grid gap-3 sm:grid-cols-2">
            {s.process.map((step, i) => (
              <li key={step.title} className="p-4 border rounded-2xl border-line bg-surface">
                <p className="mb-1 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-muted">
                  0{i + 1}
                </p>
                <p className="font-semibold">{step.title}</p>
                <p className="mt-1 text-sm text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {!compact && (
          <section>
            <h3 className="mb-3 text-lg">What you walk away with</h3>
            <ul className="flex flex-wrap gap-2">
              {s.outcomes.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {compact && (
          <p className="text-sm text-muted">
            Need the long version?{" "}
            <Link href={`/services/${s.id}`} className="font-semibold text-ink underline underline-offset-4">
              Open the full {s.title} brief
            </Link>
            .
          </p>
        )}
      </div>
    </article>
  );
}
