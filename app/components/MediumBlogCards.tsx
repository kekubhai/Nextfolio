'use client'
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

// Define the blog post data structure
type BlogPost = {
  title: string;
  description: string;
  date: string;
  url: string;
  source: "Medium" | "Notion";
  image?: string;
};

// Type for filter options
type FilterOption = "All" | "Medium" | "Notion";

// Combined data from Medium and Notion
const blogPosts: BlogPost[] = [
  // Medium posts
  {
    title: "Websockets in Golang (explained to you like a 10 year old)",
    description: "Well if you are a dev and upskilled from your HTML, CSS, JS stage, you must have heard about this thing called websockets...",
    date: "Apr 30, 2023",
    url: "https://medium.com/@anirbanghosh060/websockets-in-golang-explained-to-you-like-a-10-year-old-b5dee1623b5e",
    source: "Medium",
    image: "/images/websockets.png"
  },
  {
    title: "Why should you use TRPC in your typescript Project?",
    description: "To start with lets get to know what is TRPC? The full form is Typescript Remote Procedure Call. It is mainly used to provide type safety...",
    date: "Jan 23, 2023",
    url: "https://medium.com/@anirbanghosh060/why-should-you-use-trpc-in-your-typescript-project-3f3f15e13657",
    source: "Medium",
    image: "/images/trpc.png"
  },
  
  // Notion articles
  {
    title: "Solana CLI Guide",
    description: "A comprehensive guide to using the Solana Command Line Interface. Learn about wallet management, account operations, staking, and more in this detailed walkthrough.",
    date: "2023",
    url: "https://spiritual-motorcycle-e35.notion.site/Solana-Cli-1392088ba6ae8019b7ead0854e0f0e80",
    source: "Notion",
    image: "/images/solana.png"
  },
  {
    title: "DSA Article",
    description: "Deep dive into Data Structures and Algorithms with practical examples and implementation strategies. Perfect for interview preparation and coding challenges.",
    date: "2023",
    url: "https://spiritual-motorcycle-e35.notion.site/DSA-Article-15e2088ba6ae80708aa3e2b3b704372b",
    source: "Notion",
    image: "/images/dsa.png"
  },
  {
    title: "AWS Starter Kit",
    description: "Everything you need to know to get started with AWS. From setting up your first instance to understanding cloud architecture patterns and best practices.",
    date: "2023",
    url: "https://spiritual-motorcycle-e35.notion.site/AWS-starter-Kit-15c2088ba6ae80ee850fe24e1403850c",
    source: "Notion",
    image: "/images/aws.png"
  }
];

const MediumBlogCards = () => {
  // State to track the current filter
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  
  // Animation variants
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

  // Filter the blog posts based on the active filter
  const filteredPosts = blogPosts.filter(post => {
    if (activeFilter === "All") return true;
    return post.source === activeFilter;
  });

  return (
    <section className="pb-8">
      <p className="eyebrow mb-3">Writing</p>
      <motion.h2 
        className="page-title mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Articles & Guides
      </motion.h2>

      {/* Filter buttons with click handlers */}
      <div className="mb-8 flex gap-1.5" role="group" aria-label="Filter articles">
        <motion.button
          className="filter-btn"
          data-active={activeFilter === "All"}
          aria-pressed={activeFilter === "All"}
          onClick={() => setActiveFilter("All")}
          whileTap={{ scale: 0.95 }}
        >
          All
        </motion.button>
        <motion.button
          className="filter-btn"
          data-active={activeFilter === "Medium"}
          aria-pressed={activeFilter === "Medium"}
          onClick={() => setActiveFilter("Medium")}
          whileTap={{ scale: 0.95 }}
        >
          Medium
        </motion.button>
        <motion.button
          className="filter-btn"
          data-active={activeFilter === "Notion"}
          aria-pressed={activeFilter === "Notion"}
          onClick={() => setActiveFilter("Notion")}
          whileTap={{ scale: 0.95 }}
        >
          Notion
        </motion.button>
      </div>
      
      <motion.div 
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={activeFilter} // Re-trigger animation when filter changes
      >
        {filteredPosts.map((post, index) => (
          <motion.a
            key={index}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card card-hover group block overflow-hidden"
            variants={itemVariants}
            whileTap={{ scale: 0.99 }}
          >
            <div className="p-6">
              <div className="mb-5 overflow-hidden rounded-xl border border-border">
                <div className="relative h-40 w-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-[hsl(var(--glow-b)/0.15)]" />
                  <div className="flex items-center justify-center h-full text-5xl font-semibold text-primary/50">
                    {post.title.charAt(0)}
                  </div>
                </div>
              </div>
              
              <h3 className="mb-2 text-xl font-semibold tracking-tight">{post.title}</h3>
              <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
              
              <div className="flex justify-between items-center mt-auto">
                <span className="font-mono text-xs text-muted-foreground">{post.date}</span>
                <span className="text-sm font-medium text-primary">
                  Read on {post.source} →
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </motion.div>
      
      {/* Show message when no posts match the filter */}
      {filteredPosts.length === 0 && (
        <motion.div 
          className="text-center py-12 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          No {activeFilter} articles found.
        </motion.div>
      )}
    </section>
  );
};

export default MediumBlogCards;