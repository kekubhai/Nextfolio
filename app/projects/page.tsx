"use client";

import { useState } from "react";
import { projects } from "./project-data";
import { WorkList } from "app/components/work-list";
import { WordRise } from "app/components/reveal";

type CategoryFilter = "all" | "blockchain" | "ai" | "web" | "mobile" | "other";

const filters: { key: CategoryFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI" },
  { key: "web", label: "Web" },
  { key: "blockchain", label: "Blockchain" },
  { key: "mobile", label: "Mobile" },
  { key: "other", label: "Other" },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");

  const filteredProjects = projects.filter((project) =>
    activeFilter === "all" ? true : project.category.includes(activeFilter)
  );
  const count = (k: CategoryFilter) =>
    k === "all" ? projects.length : projects.filter((p) => p.category.includes(k)).length;

  return (
    <section className="wrap pb-8 pt-32 md:pt-44">
      <p className="eyebrow mb-4">Work · {projects.length} projects · 2023 → now</p>
      <h1 className="display text-[18vw] leading-[0.82] md:text-[11rem]">
        <WordRise text="Things I" />{" "}
        <span className="serif font-normal text-tomato">
          <WordRise text="shipped" delay={0.15} />{" "}
        </span>
      </h1>

      <p className="mt-8 max-w-2xl text-lg text-ink-soft md:text-xl">
        A collection of projects I&rsquo;ve worked on, ranging from web applications to mobile apps and blockchain solutions.
      </p>

      <div
        className="sticky top-20 z-30 -mx-2 mb-8 mt-12 flex flex-wrap gap-1.5 rounded-full bg-paper/80 p-2 backdrop-blur-md"
        role="group"
        aria-label="Filter projects"
      >
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            className="pill-btn"
            data-active={activeFilter === f.key}
            aria-pressed={activeFilter === f.key}
            onClick={() => setActiveFilter(f.key)}
          >
            {f.label}
            <sup className="ml-1 font-mono text-[10px] opacity-60">{count(f.key)}</sup>
          </button>
        ))}
      </div>

      <WorkList key={activeFilter} projects={filteredProjects} />

      {filteredProjects.length === 0 && (
        <p className="py-12 text-center text-ink-soft">No projects found in this category.</p>
      )}
    </section>
  );
}
