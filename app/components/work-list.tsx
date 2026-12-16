"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import type { Project } from "app/projects/project-data";

const TILTS = [-4, 3, -2, 5, -3, 2];

/**
 * Big editorial list of projects. On pointer devices the project's cover
 * floats after the cursor; on touch it shows inline.
 */
export function WorkList({ projects, startIndex = 1 }: { projects: Project[]; startIndex?: number }) {
  const [active, setActive] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 300, damping: 30, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = listRef.current!.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <div className="relative">
      <ul
        ref={listRef}
        onPointerMove={onMove}
        onPointerLeave={() => setActive(null)}
        className="relative border-t-2 border-ink"
      >
        {projects.map((p, i) => (
          <li key={p.title} className="border-b-2 border-ink">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-3 gap-y-3 py-5 transition-colors duration-300 hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper md:grid-cols-[4rem_1fr_minmax(0,22rem)_6rem] md:gap-x-6 md:py-7"
            >
              <span className="pl-1 font-mono text-xs text-ink-soft transition-colors group-hover:text-paper/60 md:pl-3">
                {String(i + startIndex).padStart(2, "0")}
              </span>
              <span className="display text-[2rem] transition-transform duration-500 group-hover:translate-x-3 md:text-6xl">
                {p.title.split(" — ")[0]}
              </span>
              <span className="hidden text-sm leading-relaxed text-ink-soft transition-colors group-hover:text-paper/70 md:line-clamp-2">
                {p.description}
              </span>
              <span className="flex items-center justify-end gap-3 pr-1 font-mono text-xs md:pr-3">
                {p.year}
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-current text-base transition-transform duration-300 group-hover:-rotate-45 group-hover:bg-lime group-hover:text-[hsl(24_18%_8%)] group-hover:border-lime">
                  →
                </span>
              </span>
              <span className="col-span-3 flex flex-wrap gap-1.5 md:col-span-1 md:col-start-2">
                {p.techStack.slice(0, 4).map((t) => (
                  <span key={t} className="pill transition-colors group-hover:!border-paper/30 group-hover:!text-paper/70">
                    {t}
                  </span>
                ))}
              </span>
              {/* inline thumb for touch screens */}
              <span className="relative col-span-3 block aspect-[16/9] overflow-hidden rounded-2xl border-2 border-ink md:hidden">
                <Image
                  src={p.image || "/covers/placeholder.png"}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/* floating cover (desktop) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 hidden md:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: TILTS[active % TILTS.length] }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              className="absolute -left-[150px] -top-[210px] h-[200px] w-[300px] overflow-hidden rounded-2xl border-2 border-ink bg-paper-2"
              style={{ boxShadow: "8px 8px 0 hsl(var(--ink))" }}
            >
              <Image
                src={projects[active].image || "/covers/placeholder.png"}
                alt=""
                fill
                sizes="300px"
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
