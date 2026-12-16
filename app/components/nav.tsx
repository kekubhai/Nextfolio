"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeSwitch } from "./theme-switch";

const navItems = [
  { href: "/projects", name: "Work" },
  { href: "/contributions", name: "Open Source" },
  { href: "/blog", name: "Writing" },
];

export function Navbar() {
  const pathname = usePathname();
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main"
        className="wrap pointer-events-auto flex items-center justify-between gap-4 py-4"
      >
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-full bg-ink p-1.5 text-paper sm:pr-4"
          aria-label="kekubhai, home"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-tomato font-display text-sm font-extrabold text-[hsl(24_18%_8%)] transition-transform duration-300 group-hover:rotate-[360deg]">
            a
          </span>
          <span className="hidden font-display text-[15px] font-bold tracking-tight sm:inline">kekubhai</span>
        </Link>

        <div className="flex min-w-0 items-center gap-0.5 rounded-full border-2 border-ink bg-paper/80 p-1 backdrop-blur-md sm:gap-1">
          {navItems.map(({ href, name }) => {
            const active = pathname?.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-semibold transition-colors sm:px-3.5 sm:text-sm ${
                  active ? "bg-ink text-paper" : "text-ink hover:bg-ink/10"
                }`}
              >
                {name}
              </Link>
            );
          })}
          <span className="hidden items-center gap-1.5 px-2 font-mono text-[11px] text-ink-soft md:flex" title="My local time (Kolkata)">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-tomato" />
            CCU {time}
          </span>
          <ThemeSwitch />
        </div>
      </nav>
    </header>
  );
}
