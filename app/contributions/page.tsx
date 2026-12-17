"use client";

import { useState } from "react";
import { contributions, repoMeta, Contribution } from "./contribution-data";
import { Reveal, WordRise } from "app/components/reveal";

type RepoFilter = "all" | keyof typeof repoMeta;

const repoColors = ["bg-lime", "bg-bubble", "bg-sun", "bg-tomato"];

const statusStyle: Record<Contribution["status"], string> = {
  merged: "bg-lime text-[hsl(24_18%_8%)]",
  open: "bg-sun text-[hsl(24_18%_8%)]",
  closed: "bg-paper-2 text-ink-soft",
};

export default function ContributionsPage() {
  const [activeFilter, setActiveFilter] = useState<RepoFilter>("all");
  const prCount = (repo: string) => contributions.filter((c) => c.repo === repo).length;
  const repos = (Object.keys(repoMeta) as (keyof typeof repoMeta)[]).sort((a, b) => prCount(b) - prCount(a));

  const filtered = contributions.filter((c) => (activeFilter === "all" ? true : c.repo === activeFilter));
  const mergedCount = contributions.filter((c) => c.status === "merged").length;
  const openCount = contributions.filter((c) => c.status === "open").length;

  return (
    <section className="wrap pb-8 pt-32 md:pt-44">
      <p className="eyebrow mb-4">Open Source Contributions</p>
      <h1 className="display text-[18vw] leading-[0.82] md:text-[11rem]">
        <WordRise text="Merge" />{" "}
        <span className="serif font-normal text-tomato">
          <WordRise text="log" delay={0.1} />{" "}
        </span>
      </h1>

      <p className="mt-8 max-w-2xl text-lg text-ink-soft md:text-xl">
        Pull requests I&rsquo;ve sent to projects I don&rsquo;t maintain &mdash; {contributions.length} so far across{" "}
        {repos.length} repositories ({mergedCount} merged, {openCount} open).
      </p>

      {/* stats strip */}
      <div className="mt-12 grid grid-cols-3 border-y-2 border-ink">
        {[
          { n: contributions.length, l: "pull requests" },
          { n: mergedCount, l: "merged" },
          { n: openCount, l: "in review" },
        ].map((s, i) => (
          <div key={s.l} className={`py-6 ${i > 0 ? "border-l-2 border-ink pl-4 md:pl-8" : ""}`}>
            <p className="display text-6xl md:text-8xl">{s.n}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-soft">{s.l}</p>
          </div>
        ))}
      </div>

      {/* repos */}
      <ul className="mt-16">
        {repos.map((repoKey, i) => {
          const meta = repoMeta[repoKey];
          const count = contributions.filter((c) => c.repo === repoKey).length;
          return (
            <li key={repoKey} className="border-b-2 border-ink first:border-t-2">
              <a
                href={meta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid items-center gap-3 py-6 transition-colors hover:bg-ink hover:text-paper md:grid-cols-[auto_1fr_minmax(0,26rem)_auto] md:gap-8 md:px-3"
              >
                <span className={`grid h-12 w-12 place-items-center rounded-full border-2 border-ink font-display text-lg font-extrabold text-[hsl(24_18%_8%)] ${repoColors[i % repoColors.length]}`}>
                  {count}
                </span>
                <span className="display text-4xl md:text-6xl">{meta.label}</span>
                <span className="text-sm leading-relaxed text-ink-soft group-hover:text-paper/70">{meta.blurb}</span>
                <span className="font-mono text-xs">
                  {count} PR{count === 1 ? "" : "s"} ↗
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      {/* filters */}
      <div
        className="sticky top-20 z-30 -mx-2 mb-6 mt-20 flex gap-1.5 overflow-x-auto whitespace-nowrap rounded-full bg-paper/80 p-2 backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label="Filter by repository"
      >
        <button type="button" className="pill-btn shrink-0" data-active={activeFilter === "all"} aria-pressed={activeFilter === "all"} onClick={() => setActiveFilter("all")}>
          All
        </button>
        {repos.map((repoKey) => (
          <button
            key={repoKey}
            type="button"
            className="pill-btn shrink-0"
            data-active={activeFilter === repoKey}
            aria-pressed={activeFilter === repoKey}
            onClick={() => setActiveFilter(repoKey)}
          >
            {repoMeta[repoKey].label}
            <sup className="ml-1 font-mono text-[10px] opacity-60">{prCount(repoKey)}</sup>
          </button>
        ))}
      </div>

      {/* PR log */}
      <ol key={activeFilter} className="relative">
        {filtered.map((c, i) => (
          <Reveal as="li" key={c.prUrl} delay={Math.min(i, 6) * 0.04} y={16}>
            <details className="group border-b-2 border-ink first:border-t-2 open:bg-paper-2">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-start gap-x-4 gap-y-2 py-6 md:grid-cols-[9rem_1fr_auto] md:px-3 [&::-webkit-details-marker]:hidden">
                <span className="col-span-2 flex items-center gap-2 font-mono text-xs text-ink-soft md:col-span-1 md:pt-2">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${statusStyle[c.status]}`}>
                    {c.status}
                  </span>
                  #{c.prNumber}
                </span>
                <span>
                  <span className="block font-display text-xl font-bold leading-snug tracking-tight md:text-3xl">{c.title}</span>
                  <span className="mt-1 block font-mono text-xs text-ink-soft">{c.repo}</span>
                  <span className="mt-3 block text-ink/85">{c.summary}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 grid h-9 w-9 place-items-center rounded-full border-2 border-ink text-lg transition-transform duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-paper"
                >
                  +
                </span>
              </summary>
              <div className="pb-8 md:grid md:grid-cols-[9rem_1fr_auto] md:px-3">
                <div className="md:col-start-2">
                  <p className="max-w-3xl leading-relaxed text-ink-soft">{c.details}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {c.techStack.map((t) => (
                      <span key={t} className="pill">
                        {t}
                      </span>
                    ))}
                    <a
                      href={c.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-4 py-1.5 text-sm font-semibold text-paper transition-colors hover:bg-tomato hover:text-[hsl(24_18%_8%)]"
                    >
                      View PR ↗
                    </a>
                    <a href={c.repoUrl} target="_blank" rel="noopener noreferrer" className="pill !text-ink hover:!border-ink">
                      Repo ↗
                    </a>
                  </div>
                </div>
              </div>
            </details>
          </Reveal>
        ))}
      </ol>

      {filtered.length === 0 && <p className="py-12 text-center text-ink-soft">No contributions found here.</p>}
    </section>
  );
}
