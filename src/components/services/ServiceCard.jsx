import Link from "next/link";
import { waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";

/** Service card used on the home slider and the /services grid. Whole card links to the brief. */
export default function ServiceCard({ s }) {
  return (
    <article className="relative flex flex-col h-full overflow-hidden border panel panel-lift rounded-2xl border-line bg-paper shadow-panel">
      <div
        className={`visual-${s.visual} relative flex h-[175px] flex-col justify-between border-b border-line p-4 sm:h-[190px] sm:p-5`}
      >
        <span className="self-start rounded-full bg-ink px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-paper">
          {s.badge}
        </span>
        <div className="mock-ui max-w-[90%]">
          <p className="text-[0.82rem] font-semibold">
            {s.emoji} {s.scope[0]}
          </p>
          <div className="w-3/4 mock-bar" />
          <div className="w-1/2 mock-bar opacity-40" />
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <h3 className="mb-2 text-[1.15rem] font-bold sm:text-[1.22rem]">
          <Link
            href={`/services/${s.id}`}
            className="underline-offset-4 hover:underline after:absolute after:inset-0 after:content-['']"
          >
            {s.title}
          </Link>
        </h3>
        <p className="mb-4 text-[0.9rem] text-muted sm:text-[0.93rem]">{s.blurb}</p>
        <p className="mb-5 font-display text-[1.08rem] italic leading-snug sm:text-[1.15rem]">{s.quip}</p>

        <div className="mb-5 flex flex-wrap gap-1.5 sm:gap-2">
          {s.scope.slice(1).map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-4 mt-auto border-t border-line">
          <Button size="sm" href={`/services/${s.id}`}>
            See details →
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="relative z-10"
            href={waLink(`Hello Webvanta, I'd like a quote for: ${s.title}.`)}
            external
          >
            Get quote
          </Button>
        </div>
      </div>
    </article>
  );
}
