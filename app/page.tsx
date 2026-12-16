'use client'
import Image from "next/image";
import { socialLinks } from "./config";
import { motion } from "framer-motion";

export default function Page() {
  // Variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // Experience data
  const experiences = [
    {
      role: "SDE Intern",
      company: "TechKareer",
      duration: "Jul 2025 - Jan 2026 · 7 mos",
      location: "Remote",
      logo: "/tk_logo.png",
      description: "Engineered internal hiring tools with FastAPI to automate workflows, reducing manual intervention and accelerating candidate-company matching. Integrated LLM-powered modules to analyze candidate profiles, summarize skills, and generate technical insights for hiring pipelines.",
    },
    {
      role: "Research Intern",
      company: "HappyMapCa",
      duration: "Dec 2025 - Mar 2026 · 4 mos",
      location: "Remote",
      logo: "/happymap_logo.png",
      description: "Leveraged AI-driven geospatial analysis to identify and evaluate emerging restaurants and dining establishments across target regions. Applied NLP and data mining on user reviews, location metadata, and behavioral signals to surface high-potential dining venues.",
    },
    {
      role: "Full Stack Developer",
      company: "Ayuruj India",
      duration: "Feb 2025 - Jun 2025 · 5 mos",
      location: "Kolkata · Part-time",
      logo: "/ayuruj_logo.png",
      description: "Developed scalable web and mobile apps with Next.js, React Native, and Node.js, improving user engagement by 35%. Designed RESTful APIs reducing latency by 40% and optimized database queries and caching strategies, boosting performance by 25%.",
    },
  ];

  const skillGroups = [
    { title: "Languages", items: ["JavaScript", "Python", "C/C++", "SQL", "Go", "Solidity", "TypeScript"] },
    { title: "Frameworks & Libraries", items: ["React", "Next.js", "Streamlit", "Fiber", "FastAPI", "Pandas", "NumPy", "PyTorch"] },
    { title: "AI/LLM Tools", items: ["Hugging Face", "LangChain", "LangGraph", "CrewAI", "AutoGen", "OpenAI", "Gemini", "Gradio"] },
    { title: "Databases & Tools", items: ["MongoDB", "Supabase", "SQLite3", "NeonDB", "Upstash", "ChromaDB", "Docker", "AWS", "Git"] },
  ];

  const ossLinks = [
    { name: "Agent Orchestrator", href: "https://github.com/OrchestratorInc/agent-orchestrator" },
    { name: "Plane", href: "https://github.com/makeplane/plane" },
    { name: "mcp-use", href: "https://github.com/mcp-use/mcp-use" },
    { name: "Modelence", href: "https://github.com/modelence/modelence" },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      {/* Hero */}
      <section className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <motion.p variants={itemVariants} className="eyebrow mb-5">
            Know Me
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
          >
            Hey there! I'm <span className="text-gradient">Anirban</span>
          </motion.h1>

          <motion.div variants={itemVariants} className="mt-8 flex flex-col gap-3">
            <a
              href="https://zynvosocial.com"
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover flex w-fit items-center gap-3 px-4 py-3"
            >
              <span className="chip-accent">Co-founder & CEO</span>
              <span className="font-semibold">zynvosocial.com</span>
              <span className="text-muted-foreground">↗</span>
            </a>
            <a
              href="https://www.loaddline.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover flex w-fit items-center gap-3 px-4 py-3"
            >
              <span className="chip-accent">Founder</span>
              <span className="font-semibold">loaddline.tech</span>
              <span className="text-muted-foreground">↗</span>
            </a>
          </motion.div>
        </div>

        <motion.a
          className="mx-auto block shrink-0 md:mx-0"
          variants={itemVariants}
          href={socialLinks.twitter}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <div className="relative h-44 w-44 overflow-hidden rounded-[2rem] border border-border p-1.5 shadow-[0_0_60px_-15px_hsl(var(--primary)/0.5)] md:h-56 md:w-56">
            <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
              <Image
                src="/newpfp1.png"
                alt="Profile photo"
                className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                fill
                sizes="(max-width: 768px) 176px, 224px"
                priority
              />
            </div>
          </div>
        </motion.a>
      </section>

      {/* Bio */}
      <motion.div
        variants={containerVariants}
        className="mt-14 grid gap-4 md:grid-cols-3"
      >
        <motion.div variants={itemVariants} className="card p-6">
          <p className="text-lg font-medium leading-snug">
            I build and ship and do it again and again
          </p>
        </motion.div>
        <motion.div variants={itemVariants} className="card p-6">
          <p className="text-lg font-medium leading-snug">
            I learn, compete, execute and stay humble
          </p>
        </motion.div>
        <motion.div variants={itemVariants} className="card p-6">
          <p className="text-lg font-medium leading-snug">
            I watch cinema{" "}
            <motion.a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-primary/10 px-1.5 py-0.5 text-primary"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
            >
              make content
            </motion.a>{" "}
            and play football
          </p>
        </motion.div>
      </motion.div>

      {/* Open Source Section */}
      <section className="mt-24">
        <h2 className="section-title mb-6">Open Source</h2>
        <div className="card p-6 md:p-8">
          <p className="text-base leading-relaxed md:text-lg">
            AI agent security challenges in{" "}
            <a href="https://github.com/OWASP/wrongsecrets" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">OWASP WrongSecrets</a>
            , plus merged PRs in{" "}
            <a href={ossLinks[0].href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Agent Orchestrator</a>
            ,{" "}
            <a href={ossLinks[1].href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Plane</a>
            ,{" "}
            <a href={ossLinks[2].href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">mcp-use</a>
            {" "}and{" "}
            <a href={ossLinks[3].href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Modelence</a>.
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section className="mt-24">
        <h2 className="section-title mb-8">Experience</h2>
        <div className="relative flex flex-col gap-5 border-l border-border pl-6 md:pl-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="card card-hover relative p-6 md:p-7"
            >
              <span className="absolute -left-[31px] top-8 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background md:-left-[39px]" />
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <h3 className="text-xl font-semibold tracking-tight">{exp.role}</h3>
                <span className="font-mono text-xs text-muted-foreground">{exp.duration}</span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="font-medium text-primary">{exp.company}</span>
                <span className="chip">{exp.location}</span>
              </div>
              {exp.description && (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {exp.description}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="mt-24">
        <h2 className="section-title mb-8">Skills</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <motion.div key={group.title} variants={itemVariants} className="card p-6">
              <h3 className="eyebrow mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip-accent">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
