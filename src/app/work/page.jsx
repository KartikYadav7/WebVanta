"use client";

import { useMemo, useState } from "react";
import { projects, workFilters } from "@/data/work";
import Em from "@/components/ui/Em";
import FilterPills from "@/components/ui/FilterPills";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import { ProjectCard } from "@/components/sections/Work";

export default function AllWorkPage() {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.categories.includes(filter)),
    [filter]
  );

  return (
    <main className="py-10 sm:py-16">
      <Section id="all-work">
        <PageHeader
          tag="Portfolio Archive"
          title={
            <>
              All projects that <Em>actually</Em> deliver.
            </>
          }
          description="Tap or click any card to flip it for live links, client info, and deliverables."
          backHref="/#work"
        />

        <FilterPills
          filters={workFilters}
          value={filter}
          onChange={setFilter}
          label="Filter all projects"
        />

        {visible.length === 0 ? (
          <p className="text-muted">No projects in this category yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </Section>
    </main>
  );
}
