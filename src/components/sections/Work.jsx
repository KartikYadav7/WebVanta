"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { projects, workFilters } from "@/data/work";
import { waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";
import Em from "@/components/ui/Em";
import FlipCard from "@/components/ui/FlipCard";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import SeeAllLink from "@/components/ui/SeeAllLink";
import Slider from "@/components/ui/Slider";

function Visual({ p }) {
  return (
    <div
      className={`visual-${p.visual} relative flex h-[195px] flex-col justify-between overflow-hidden border-b border-line p-5 sm:h-[210px] sm:p-6`}
    >
      {p.image ? (
        <Image
          src={p.image}
          alt={`${p.title} preview`}
          fill
          className="object-cover"
          sizes="(min-width:1024px) 380px, 85vw"
        />
      ) : (
        <div className="mock-ui max-w-[88%]">
          <p className="text-sm font-bold">{p.title}</p>
          <div className="w-4/5 mock-bar" />
          <div className="w-3/5 mock-bar opacity-40" />
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ p }) {
  return (
    <FlipCard
      className="h-full min-h-[430px] sm:min-h-[450px]"
      front={
        <div className="flex flex-col h-full overflow-hidden">
          <Visual p={p} />
          <div className="flex flex-col flex-1 p-5 sm:p-6">
            <div className="mb-2 flex items-center justify-between gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.06em] text-muted">
              <span className="truncate">{p.tags.join(" · ")}</span>
              <span className="font-bold shrink-0 text-brand">{p.kpi}</span>
            </div>
            <h3 className="mb-2 text-[1.2rem] font-bold sm:text-[1.3rem]">
              {p.title}
            </h3>
            <p className="mb-4 text-[0.9rem] text-muted sm:text-[0.92rem]">
              {p.summary}
            </p>
            <span className="mt-auto inline-flex items-center gap-1.5 text-[0.88rem] font-semibold">
              Flip for details →
            </span>
          </div>
        </div>
      }
      back={
        <div className="flex flex-col justify-between h-full p-5 sm:p-6">
          <div>
            <span className="eyebrow">{p.tags.join(" · ")}</span>
            <h3 className="mt-2 mb-1 text-2xl">{p.title}</h3>
            {(p.client || p.industry || p.location) && (
              <p className="mb-3 text-xs opacity-75">
                {[p.client, p.industry, p.location].filter(Boolean).join(" · ")}
              </p>
            )}
            <p className="mb-4 text-[0.9rem] opacity-90">{p.result}</p>
            {Array.isArray(p.built) && p.built.length > 0 && (
              <ul className="mb-4 flex flex-col gap-2 text-[0.88rem]">
                {p.built.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden className="text-brand">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {p.testimonial && (
              <blockquote className="p-3 mb-4 text-xs italic border rounded-xl border-paper/15 bg-paper/5 opacity-90">
                “{p.testimonial}”
              </blockquote>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/15 pt-4">
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-sm font-semibold underline underline-offset-4"
              >
                Visit live link ↗
              </a>
            )}
            <div onClick={(e) => e.stopPropagation()}>
              <Button
                className="w-full"
                href={waLink(
                  `Hello Webvanta, I loved the ${p.title} project. I'd like something similar.`
                )}
                external
              >
                Build something like this →
              </Button>
            </div>
          </div>
        </div>
      }
    />
  );
}

export default function Work() {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.categories.includes(filter)),
    [filter]
  );

  return (
    <Section id="work" tone="surface" containerClassName="overflow-visible">
      <div className="flex flex-col justify-between gap-4 mb-6 sm:mb-8 md:flex-row md:items-end">
        <SectionHeader
          className="mb-0"
          tag="Selected work"
          title={
            <>
              Real clients. <Em>Real results.</Em>
            </>
          }
          description="Commercial websites, automotive e-commerce, factory ERPs and product label branding."
        />

        <SeeAllLink href="/work">See all work →</SeeAllLink>
      </div>

      {/* <div
        className="flex flex-wrap gap-2 mb-6"
        role="group"
        aria-label="Filter projects"
      >
        {workFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className="pill"
          >
            {f.label}
          </button>
        ))}
      </div> */}

      {visible.length === 0 ? (
        <p className="text-muted">No projects in this category yet.</p>
      ) : (
        <Slider
          key={filter}
          label="Webvanta selected work"
          itemClassName="w-[86%] max-w-[360px] sm:w-[360px] md:w-[380px]"
        >
          {visible.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </Slider>
      )}
    </Section>
  );
}