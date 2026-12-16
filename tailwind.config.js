const { fontFamily } = require("tailwindcss/defaultTheme");

const c = (v) => `hsl(var(--${v}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["app/**/*.{ts,tsx,mdx}", "content/**/*.mdx"],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: c("paper"), 2: c("paper-2") },
        ink: { DEFAULT: c("ink"), soft: c("ink-soft") },
        tomato: c("tomato"),
        lime: c("lime"),
        bubble: c("bubble"),
        sun: c("sun"),
        // aliases so older markup keeps working
        background: c("paper"),
        foreground: c("ink"),
        primary: c("tomato"),
        "muted-foreground": c("ink-soft"),
        border: "hsl(var(--line))",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        display: ["var(--font-display)", ...fontFamily.sans],
        serif: ["var(--font-serif)", ...fontFamily.serif],
        mono: ["var(--font-mono)", ...fontFamily.mono],
      },
      borderRadius: {
        lg: "var(--radius)",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "hsl(var(--ink) / 0.85)",
            "--tw-prose-headings": "hsl(var(--ink))",
            "--tw-prose-links": "hsl(var(--ink))",
            "--tw-prose-bold": "hsl(var(--ink))",
            "--tw-prose-quotes": "hsl(var(--ink))",
            "--tw-prose-code": "hsl(var(--ink))",
            "--tw-prose-hr": "hsl(var(--line))",
            "--tw-prose-bullets": "hsl(var(--tomato))",
            "--tw-prose-counters": "hsl(var(--tomato))",
            a: { textDecorationColor: "hsl(var(--tomato))", textUnderlineOffset: "4px" },
          },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};
