"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { contributions, repoMeta, Contribution } from "./contribution-data";

type RepoFilter = "all" | keyof typeof repoMeta;

export default function ContributionsPage() {
  const [activeFilter, setActiveFilter] = useState<RepoFilter>("all");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const repos = Object.keys(repoMeta) as (keyof typeof repoMeta)[];

  const filtered = contributions.filter((c) =>
    activeFilter === "all" ? true : c.repo === activeFilter
  );

  const mergedCount = contributions.filter((c) => c.status === "merged").length;
  const openCount = contributions.filter((c) => c.status === "open").length;

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="pb-8"
    >
      <motion.p className="eyebrow mb-3" variants={itemVariants}>Open Source</motion.p>
      <motion.h1 className="page-title mb-4" variants={itemVariants}>
        Open Source Contributions
      </motion.h1>

      <motion.p className="mb-10 max-w-2xl text-lg text-muted-foreground" variants={itemVariants}>
        Pull requests I've sent to projects I don't maintain — {contributions.length} so far
        across {repos.length} repositories ({mergedCount} merged, {openCount} open).
      </motion.p>

      {/* Repo summary cards */}
      <motion.div
        className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
        variants={itemVariants}
      >
        {repos.map((repoKey) => {
          const meta = repoMeta[repoKey];
          const count = contributions.filter((c) => c.repo === repoKey).length;
          return (
            <a
              key={repoKey}
              href={meta.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover block p-5"
            >
              <div className="flex items-center justify-between mb-1">
                <h2 className="font-semibold tracking-tight">{meta.label}</h2>
                <span className="chip-accent">
                  {count} PR{count === 1 ? "" : "s"}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{meta.blurb}</p>
            </a>
          );
        })}
      </motion.div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-1.5" role="group" aria-label="Filter by repository">
        <FilterButton
          label="All"
          isActive={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
        />
        {repos.map((repoKey) => (
          <FilterButton
            key={repoKey}
            label={repoMeta[repoKey].label}
            isActive={activeFilter === repoKey}
            onClick={() => setActiveFilter(repoKey)}
          />
        ))}
      </div>

      {/* PR list */}
      <motion.div
        className="flex flex-col gap-4"
        key={activeFilter}
        variants={containerVariants}
      >
        {filtered.map((c) => (
          <ContributionCard key={c.prUrl} contribution={c} />
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <motion.div
          className="text-center py-12 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          No contributions found here.
        </motion.div>
      )}
    </motion.section>
  );
}

const FilterButton = ({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) => (
  <motion.button
    className="filter-btn"
    data-active={isActive}
    aria-pressed={isActive}
    onClick={onClick}
    whileTap={{ scale: 0.95 }}
  >
    {label}
  </motion.button>
);

const statusStyles: Record<Contribution["status"], string> = {
  merged: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  open: "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  closed: "border-neutral-500/30 bg-neutral-500/10 text-neutral-500",
};

const ContributionCard = ({ contribution }: { contribution: Contribution }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="card card-hover p-6"
      variants={itemVariants}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-lg font-semibold leading-snug tracking-tight">
          {contribution.title}
        </h3>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[contribution.status]}`}
        >
          {contribution.status}
        </span>
      </div>

      <div className="mb-3 font-mono text-xs text-muted-foreground">
        <a
          href={contribution.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors"
        >
          {contribution.repo}
        </a>
        {" · "}
        <span>PR #{contribution.prNumber}</span>
      </div>

      <p className="mb-3 text-foreground/90">{contribution.summary}</p>
      <p className="mb-4 text-sm text-muted-foreground">{contribution.details}</p>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {contribution.techStack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <a
          href={contribution.prUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-arrow shrink-0"
        >
          View PR <span>→</span>
        </a>
      </div>
    </motion.div>
  );
};
