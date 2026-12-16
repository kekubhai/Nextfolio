"use client";

import { useState } from "react";
import { WordRise } from "./reveal";

type BlogPost = {
  title: string;
  description: string;
  date: string;
  url: string;
  source: "Medium" | "Notion";
  image?: string;
};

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
    image: "/images/websockets.png",
  },
  {
    title: "Why should you use TRPC in your typescript Project?",
    description: "To start with lets get to know what is TRPC? The full form is Typescript Remote Procedure Call. It is mainly used to provide type safety...",
    date: "Jan 23, 2023",
    url: "https://medium.com/@anirbanghosh060/why-should-you-use-trpc-in-your-typescript-project-3f3f15e13657",
    source: "Medium",
    image: "/images/trpc.png",
  },

  // Notion articles
  {
    title: "Solana CLI Guide",
    description: "A comprehensive guide to using the Solana Command Line Interface. Learn about wallet management, account operations, staking, and more in this detailed walkthrough.",
    date: "2023",
    url: "https://spiritual-motorcycle-e35.notion.site/Solana-Cli-1392088ba6ae8019b7ead0854e0f0e80",
    source: "Notion",
    image: "/images/solana.png",
  },
  {
    title: "DSA Article",
    description: "Deep dive into Data Structures and Algorithms with practical examples and implementation strategies. Perfect for interview preparation and coding challenges.",
    date: "2023",
    url: "https://spiritual-motorcycle-e35.notion.site/DSA-Article-15e2088ba6ae80708aa3e2b3b704372b",
    source: "Notion",
    image: "/images/dsa.png",
  },
  {
    title: "AWS Starter Kit",
    description: "Everything you need to know to get started with AWS. From setting up your first instance to understanding cloud architecture patterns and best practices.",
    date: "2023",
    url: "https://spiritual-motorcycle-e35.notion.site/AWS-starter-Kit-15c2088ba6ae80ee850fe24e1403850c",
    source: "Notion",
    image: "/images/aws.png",
  },
];

const badge: Record<BlogPost["source"], string> = {
  Medium: "bg-lime",
  Notion: "bg-bubble",
};

const MediumBlogCards = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const filteredPosts = blogPosts.filter((post) => activeFilter === "All" || post.source === activeFilter);

  return (
    <section className="wrap pb-8 pt-32 md:pt-44">
      <p className="eyebrow mb-4">Writing</p>
      <h1 className="display text-[18vw] leading-[0.82] md:text-[11rem]">
        <WordRise text="Articles &" />{" "}
        <span className="serif font-normal text-tomato">
          <WordRise text="guides" delay={0.12} />{" "}
        </span>
      </h1>

      <div className="mb-6 mt-14 flex gap-1.5" role="group" aria-label="Filter articles">
        {(["All", "Medium", "Notion"] as FilterOption[]).map((f) => (
          <button
            key={f}
            type="button"
            className="pill-btn"
            data-active={activeFilter === f}
            aria-pressed={activeFilter === f}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <ol key={activeFilter} className="border-t-2 border-ink">
        {filteredPosts.map((post) => (
          <li key={post.url} className="border-b-2 border-ink">
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-3 py-7 transition-colors hover:bg-ink hover:text-paper md:grid-cols-[8rem_1fr_auto] md:items-baseline md:gap-8 md:px-3"
            >
              <span className="font-mono text-xs text-ink-soft group-hover:text-paper/60">{post.date}</span>
              <span>
                <span className="block font-display text-3xl font-extrabold leading-[1] tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
                  {post.title}
                </span>
                <span className="mt-3 block max-w-2xl text-ink-soft group-hover:text-paper/70">{post.description}</span>
              </span>
              <span className="flex items-center gap-3">
                <span className={`rounded-full border-2 border-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[hsl(24_18%_8%)] ${badge[post.source]}`}>
                  {post.source}
                </span>
                <span className="text-xl transition-transform duration-300 group-hover:-rotate-45">→</span>
              </span>
            </a>
          </li>
        ))}
      </ol>

      {filteredPosts.length === 0 && <p className="py-12 text-center text-ink-soft">No {activeFilter} articles found.</p>}
    </section>
  );
};

export default MediumBlogCards;
