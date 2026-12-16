"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "./theme-switch";

const navItems = [
  { href: "/blog", name: "Blog" },
  { href: "/projects", name: "Projects" },
  { href: "/contributions", name: "Open Source" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-4 z-50 mb-12 md:mb-16">
      <nav
        aria-label="Main"
        className="flex items-center justify-between rounded-full border border-border bg-background/70 py-2 pl-4 pr-2 shadow-sm sm:pl-5 sm:pr-3 backdrop-blur-xl"
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
          kekubhai
        </Link>
        <div className="flex items-center gap-0.5 text-[13px] sm:gap-1 sm:text-sm">
          {navItems.map(({ href, name }) => {
            const active = pathname?.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-2 py-1.5 transition-colors sm:px-3 ${
                  active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {name}
              </Link>
            );
          })}
          <span className="mx-1 h-4 w-px bg-border" />
          <ThemeSwitch />
        </div>
      </nav>
    </header>
  );
}
