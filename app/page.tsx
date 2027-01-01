"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";
import { socialLinks } from "./config";
import { projects } from "./projects/project-data";
import { contributions, repoMeta } from "./contributions/contribution-data";
import { Reveal, WordRise } from "./components/reveal";
import { WorkList } from "./components/work-list";
import ShipIt from "./components/ship-it";

const ToyBox = dynamic(() => import("./components/toybox"), { ssr: false });

const experiences = [
  {
    role: "SDE Intern",
    company: "TechKareer",
    duration: "Jul 2025 – Jan 2026 · 7 mos",
    location: "Remote",
    description:
      "Engineered internal hiring tools with FastAPI to automate workflows, reducing manual intervention and accelerating candidate-company matching. Integrated LLM-powered modules to analyze candidate profiles, summarize skills, and generate technical insights for hiring pipelines.",
    color: "bg-tomato",
  },
  {
    role: "Research Intern",
    company: "HappyMapCa",
    duration: "Dec 2025 – Mar 2026 · 4 mos",
    location: "Remote",
    description:
      "Leveraged AI-driven geospatial analysis to identify and evaluate emerging restaurants and dining establishments across target regions. Applied NLP and data mining on user reviews, location metadata, and behavioral signals to surface high-potential dining venues.",
    color: "bg-lime",
  },
  {
    role: "Full Stack Developer",
    company: "Ayuruj India",
    duration: "Feb 2025 – Jun 2025 · 5 mos",
    location: "Kolkata · Part-time",
    description:
      "Developed scalable web and mobile apps with Next.js, React Native, and Node.js, improving user engagement by 35%. Designed RESTful APIs reducing latency by 40% and optimized database queries and caching strategies, boosting performance by 25%.",
    color: "bg-bubble",
  },
];

const skillGroups = [
  { title: "Languages", items: ["JavaScript", "Python", "C/C++", "SQL", "Go", "Solidity", "TypeScript"], color: "bg-tomato" },
  { title: "Frameworks & Libraries", items: ["React", "Next.js", "Streamlit", "Fiber", "FastAPI", "Pandas", "NumPy", "PyTorch"], color: "bg-lime" },
  { title: "AI/LLM Tools", items: ["Hugging Face", "LangChain", "LangGraph", "CrewAI", "AutoGen", "OpenAI", "Gemini", "Gradio"], color: "bg-bubble" },
  { title: "Databases & Tools", items: ["MongoDB", "Supabase", "SQLite3", "NeonDB", "Upstash", "ChromaDB", "Docker", "AWS", "Git"], color: "bg-sun" },
];

const ossLinks = [
  { name: "OWASP WrongSecrets", href: "https://github.com/OWASP/wrongsecrets" },
  { name: "Agent Orchestrator", href: "https://github.com/OrchestratorInc/agent-orchestrator" },
  { name: "Plane", href: "https://github.com/makeplane/plane" },
  { name: "mcp-use", href: "https://github.com/mcp-use/mcp-use" },
  { name: "Modelence", href: "https://github.com/modelence/modelence" },
  { name: "Open Food Facts", href: "https://github.com/openfoodfacts/openfoodfacts-python" },
];

const selected = projects.slice(0, 6);
const shipMilestones = projects.slice(0, 12).map((p) => p.title.split(" — ")[0]);
const shipTokens = ["Go", "Next.js", "Rust", "Python", "Solidity", "LangGraph", "FastAPI", "Docker", "TypeScript", "PyTorch", "Supabase", "AWS"];

export default function Page() {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const merged = contributions.filter((c) => c.status === "merged").length;

  return (
    <>
      {/* ───────────── HERO: the toy box ───────────── */}
      <section className="relative h-[100svh] min-h-[700px] w-full overflow-hidden md:min-h-[600px]" aria-labelledby="hero-title">
        {/* soft spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 58%, hsl(var(--sun) / 0.22), transparent 70%), radial-gradient(40% 40% at 85% 20%, hsl(var(--bubble) / 0.25), transparent 70%)",
          }}
        />
        <ToyBox
          className="absolute inset-0"
          onStatus={setWebgl}
          resetSignal={resetKey}
        />

        {/* fallback lettering when WebGL isn't available */}
        {webgl === false && (
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
            <span className="display text-[22vw] text-tomato">Anirban</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0">
          <div className="wrap flex h-full flex-col justify-between pb-6 pt-24 md:pb-10 md:pt-28">
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow max-w-[14rem]">
                Portfolio ’26
                <br />
                Kolkata, India
              </p>
              <p className="eyebrow hidden text-right md:block">
                Builder · Founder
                <br />
                AI · Web · Web3
              </p>
            </div>

            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <h1 id="hero-title" className="display text-[2.6rem] leading-[0.95] md:text-6xl">
                  Hey there! I&rsquo;m <span className="serif font-normal text-tomato">Anirban</span>
                </h1>
                <p className="mt-3 max-w-md text-base text-ink-soft md:text-lg">
                  I build and ship and do it again and again &mdash; AI agents, simulators, and things on-chain.
                </p>
              </div>
              <div className="pointer-events-auto flex flex-wrap gap-3">
                <a
                  href="https://zynvosocial.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sticker bg-lime"
                  style={{ ["--tilt" as string]: "-3deg" }}
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">Co-founder &amp; CEO</span>
                  zynvosocial.com ↗
                </a>
                <a
                  href="https://www.loaddline.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sticker bg-bubble"
                  style={{ ["--tilt" as string]: "3deg" }}
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">Founder</span>
                  loaddline.tech ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {webgl && (
          <div className="absolute bottom-[calc(18rem+env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 items-center gap-2 lg:bottom-auto lg:top-[24%]">
            <span className="pill whitespace-nowrap bg-paper/70 backdrop-blur">
              <span className="hidden md:inline">Move to shove · click to blast</span>
              <span className="md:hidden">Tap to blast</span>
            </span>
            <button
              type="button"
              onClick={() => setResetKey((k) => k + 1)}
              className="pill whitespace-nowrap bg-paper/70 !text-ink backdrop-blur transition-colors hover:!bg-ink hover:!text-paper"
              aria-label="Drop the letters again"
            >
              ↻ Reset
            </button>
          </div>
        )}
      </section>

      {/* ───────────── MANIFESTO ───────────── */}
      <section className="wrap relative pt-24 md:pt-40" aria-label="About me">
        <div className="grid gap-12 md:grid-cols-[1fr_auto] md:items-start">
          <p className="display text-[2.4rem] leading-[1] md:text-[5.2rem]">
            <WordRise text="I build and ship and do it" />{" "}
            <span className="serif font-normal text-tomato">
              <WordRise text="again and again." delay={0.3} />{" "}
            </span>{" "}
            <WordRise text="I learn, compete, execute and stay" delay={0.4} />{" "}
            <span className="relative inline-block">
              <span className="relative z-10">humble.</span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-[0.12em] -z-0 h-[0.32em] -rotate-1 bg-lime" />
            </span>{" "}
            <WordRise text="I watch cinema," delay={0.6} />{" "}
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-1 inline-block -rotate-2 rounded-2xl border-2 border-ink bg-bubble px-3 align-middle text-[0.7em] text-[hsl(24_18%_8%)] transition-transform hover:rotate-2 hover:scale-105"
            >
              make content
            </a>{" "}
            <WordRise text="and play football." delay={0.7} />{" "}
            <span aria-hidden="true" className="ml-2 inline-block animate-[wiggle_2s_ease-in-out_infinite]">⚽</span>
          </p>

          <Reveal className="mx-auto md:mx-0 md:mt-4">
            <a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-56 rotate-3 rounded-[22px] border-2 border-ink bg-paper p-2.5 pb-4 transition-transform duration-500 hover:-rotate-2 md:w-64"
              style={{ boxShadow: "8px 8px 0 hsl(var(--ink))" }}
            >
              <span className="relative block aspect-square overflow-hidden rounded-[14px]">
                <Image
                  src="/newpfp1.png"
                  alt="Anirban Ghosh"
                  fill
                  sizes="256px"
                  className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </span>
              <span className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-wider">
                <span>@onirbanhere</span>
                <span className="text-tomato">say hi ↗</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* ───────────── SELECTED WORK ───────────── */}
      <section className="wrap pt-28 md:pt-40" aria-labelledby="work-title">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 id="work-title" className="display text-6xl md:text-[9rem]">
            Selected <span className="serif font-normal text-tomato">work</span>
          </h2>
          <Link href="/projects" className="sticker mb-2 shrink-0 bg-sun">
            All {projects.length} →
          </Link>
        </div>
        <WorkList projects={selected} />
      </section>

      {/* ───────────── EXPERIENCE: levels ───────────── */}
      <section className="wrap pt-28 md:pt-40" aria-labelledby="exp-title">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 id="exp-title" className="display text-6xl md:text-[9rem]">
            Levels <span className="serif font-normal text-tomato">cleared</span>
          </h2>
          <p className="eyebrow max-w-xs">Experience, newest first. Each one unlocked the next.</p>
        </div>

        <ol className="grid gap-6 md:grid-cols-3">
          {experiences.map((exp, idx) => (
            <Reveal as="li" key={exp.company} delay={idx * 0.1}>
              <article className="group relative flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-ink font-display text-2xl font-extrabold text-[hsl(24_18%_8%)] ${exp.color} transition-transform duration-300 group-hover:-rotate-6`}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="h-[2px] flex-1 bg-ink" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">Level {idx + 1}</span>
                </div>
                <h3 className="display mt-6 text-4xl md:text-5xl">{exp.company}</h3>
                <p className="mt-2 text-lg font-semibold">{exp.role}</p>
                <p className="mt-1 font-mono text-xs text-ink-soft">
                  {exp.duration} · {exp.location}
                </p>
                <p className="mt-5 leading-relaxed text-ink-soft">{exp.description}</p>
              </article>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ───────────── OPEN SOURCE ───────────── */}
      <section className="pt-28 md:pt-40" aria-labelledby="oss-title">
        <div className="relative overflow-hidden bg-tomato py-20 text-[hsl(24_18%_8%)] md:py-28">
          <div className="wrap relative z-10 grid gap-12 md:grid-cols-[auto_1fr] md:items-center md:gap-20">
            <div>
              <h2 id="oss-title" className="eyebrow !text-[rgba(23,19,15,0.7)]">Open Source</h2>
              <p className="display mt-3 text-[9rem] leading-[0.8] md:text-[14rem]">{contributions.length}</p>
              <p className="mt-2 font-mono text-sm uppercase tracking-wider">
                PRs · {merged} merged · {Object.keys(repoMeta).length} repos tracked
              </p>
            </div>
            <div>
              <p className="display text-3xl leading-[1.08] md:text-5xl">
                AI agent security challenges in{" "}
                <a href={ossLinks[0].href} target="_blank" rel="noopener noreferrer" className="serif font-normal underline decoration-2 underline-offset-[6px] hover:bg-[hsl(24_18%_8%)] hover:text-tomato">
                  OWASP WrongSecrets
                </a>
                , plus merged PRs in{" "}
                {ossLinks.slice(1).map((l, i, arr) => (
                  <span key={l.name}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="serif font-normal underline decoration-2 underline-offset-[6px] hover:bg-[hsl(24_18%_8%)] hover:text-tomato">
                      {l.name}
                    </a>
                    {i < arr.length - 2 ? ", " : i === arr.length - 2 ? " and " : "."}
                  </span>
                ))}
              </p>
              <Link
                href="/contributions"
                className="mt-10 inline-flex items-center gap-2 rounded-full border-2 border-[hsl(24_18%_8%)] bg-[hsl(24_18%_8%)] px-5 py-2.5 font-semibold text-[hsl(38_35%_92%)] transition-colors hover:bg-transparent hover:text-[hsl(24_18%_8%)]"
              >
                Read the merge log →
              </Link>
            </div>
          </div>
          {/* big outlined backdrop */}
          <p aria-hidden="true" className="display pointer-events-none absolute -bottom-10 right-0 select-none whitespace-nowrap text-[22vw] leading-none text-transparent [-webkit-text-stroke:2px_rgba(23,19,15,0.18)]">
            git push
          </p>
        </div>
      </section>

      {/* ───────────── SKILLS: sticker marquees ───────────── */}
      <section className="pt-28 md:pt-40" aria-labelledby="skills-title">
        <div className="wrap mb-10">
          <h2 id="skills-title" className="display text-6xl md:text-[9rem]">
            Tool<span className="serif font-normal text-tomato">box</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          {skillGroups.map((g, gi) => (
            <div key={g.title} className="marquee-host relative overflow-hidden border-y-2 border-ink py-3">
              <h3 className="sr-only">{g.title}</h3>
              <ul className="sr-only">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div aria-hidden="true" className="marquee items-center gap-3" data-reverse={gi % 2 === 1} style={{ ["--speed" as string]: `${34 + gi * 6}s` }}>
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-3 pr-3">
                    {Array.from({ length: 3 }).flatMap((_, rep) => [
                      <span key={`t${rep}`} className="whitespace-nowrap px-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
                        {g.title} ✳
                      </span>,
                      ...g.items.map((s, si) => (
                        <span
                          key={`${rep}-${s}`}
                          className={`whitespace-nowrap rounded-full border-2 border-ink px-5 py-2 font-display text-xl font-bold text-[hsl(24_18%_8%)] md:text-2xl ${si % 3 === 0 ? g.color : "bg-paper !text-ink"}`}
                          style={{ transform: `rotate(${((si * 7) % 5) - 2}deg)` }}
                        >
                          {s}
                        </span>
                      )),
                    ])}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── GAME ───────────── */}
      <section className="wrap pt-28 md:pt-40" aria-labelledby="game-title">
        <div className="mb-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <h2 id="game-title" className="display text-6xl md:text-[9rem]">
            Take a <span className="serif font-normal text-tomato">break</span>
          </h2>
          <p className="max-w-xs text-ink-soft">
            You scrolled this far, so you&rsquo;ve earned a game. Dodge the bugs and see how many of my projects you can ship.
          </p>
        </div>
        <ShipIt milestones={shipMilestones} tokens={shipTokens} />
      </section>
    </>
  );
}
