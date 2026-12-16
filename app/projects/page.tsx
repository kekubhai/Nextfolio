'use client'
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "./project-data";
import { Project } from "./project-data";
type CategoryFilter = "all" | "blockchain" | "ai" | "web" | "mobile" | "other";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");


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

  // Filter projects based on active category
  const filteredProjects = projects.filter(project => {
    if (activeFilter === "all") return true;
    return project.category.includes(activeFilter as any);
  });

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="pb-8"
    >
      <motion.p className="eyebrow mb-3" variants={itemVariants}>Work</motion.p>
      <motion.h1 className="page-title mb-4" variants={itemVariants}>
        Projects
      </motion.h1>
      
      <motion.p 
        className="mb-8 max-w-2xl text-lg text-muted-foreground"
        variants={itemVariants}
      >
        A collection of projects I've worked on, ranging from web applications to mobile apps and blockchain solutions.
      </motion.p>

      {/* Category filters */}
      <div className="mb-10 flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
        <CategoryButton 
          label="All" 
          isActive={activeFilter === "all"} 
          onClick={() => setActiveFilter("all")} 
        />
        <CategoryButton 
          label="Blockchain" 
          isActive={activeFilter === "blockchain"} 
          onClick={() => setActiveFilter("blockchain")} 
        />
        <CategoryButton 
          label="AI" 
          isActive={activeFilter === "ai"} 
          onClick={() => setActiveFilter("ai")} 
        />
        <CategoryButton 
          label="Web" 
          isActive={activeFilter === "web"} 
          onClick={() => setActiveFilter("web")} 
        />
        <CategoryButton 
          label="Mobile" 
          isActive={activeFilter === "mobile"} 
          onClick={() => setActiveFilter("mobile")} 
        />
        <CategoryButton 
          label="Other" 
          isActive={activeFilter === "other"} 
          onClick={() => setActiveFilter("other")} 
        />
      </div>

      {/* Projects grid */}
      <motion.div 
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
        key={activeFilter}
        variants={containerVariants}
      >
        {filteredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </motion.div>

      {/* Empty state */}
      {filteredProjects.length === 0 && (
        <motion.div 
          className="text-center py-12 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          No projects found in this category.
        </motion.div>
      )}
    </motion.section>
  );
}


const CategoryButton = ({ 
  label, 
  isActive, 
  onClick 
}: { 
  label: string; 
  isActive: boolean; 
  onClick: () => void 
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

// Project card component
const ProjectCard = ({ project }: { project: Project }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  
  return (
  <motion.div
    className="card card-hover group flex flex-col overflow-hidden"
    variants={itemVariants}
  >
    {/* Project image */}
    <div className="relative h-48 w-full overflow-hidden border-b border-border">
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
      <Image 
        src={project.image || '/covers/placeholder.png'}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <div className="absolute right-3 top-3 z-20 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-xs text-white backdrop-blur-sm">
        {project.year}
      </div>
    </div>
    
    {/* Project details */}
    <div className="flex flex-1 flex-col p-6">
      <h2 className="mb-2 text-xl font-semibold tracking-tight">{project.title}</h2>
      <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
      
      {/* Tech stack tags */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <span 
            key={tech} 
            className="chip"
          >
            {tech}
          </span>
        ))}
      </div>
      
      {/* Link to project */}
      <motion.a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="link-arrow mt-auto"
      >
        View Project <span>→</span>
      </motion.a>
    </div>
  </motion.div>
  )}