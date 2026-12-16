"use client";

import React from "react";
import {
  FaXTwitter,
  FaGithub,
  FaInstagram,
  FaRss,
  FaLinkedinIn,
} from "react-icons/fa6";
import { TbMailFilled } from "react-icons/tb";
import { socialLinks } from "app/config";

const YEAR = new Date().getFullYear();
const MAIL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=anirbanghosh060@gmail.com&su=Hello&body=Hi%20Anirban,";

const socials = [
  { href: socialLinks.twitter, icon: FaXTwitter, label: "X / Twitter" },
  { href: socialLinks.github, icon: FaGithub, label: "GitHub" },
  { href: socialLinks.linkedin, icon: FaLinkedinIn, label: "LinkedIn" },
  { href: socialLinks.instagram, icon: FaInstagram, label: "Instagram" },
  { href: MAIL, icon: TbMailFilled, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden bg-ink text-paper">
      <div className="wrap pb-10 pt-20 md:pt-28">
        <p className="eyebrow !text-paper/60">Got an idea? A bug? A football match?</p>
        <a
          href={MAIL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 block"
          aria-label="Email Anirban"
        >
          <span className="display block text-[18vw] leading-[0.82] md:text-[13vw]">
            Let&rsquo;s{" "}
            <span className="serif font-normal text-lime transition-colors group-hover:text-tomato">
              build
            </span>
          </span>
          <span className="display block text-[18vw] leading-[0.82] md:text-[13vw]">
            something
            <span className="inline-block text-tomato transition-transform duration-500 group-hover:translate-x-4 group-hover:-rotate-12">
              ↗
            </span>
          </span>
        </a>

        <div className="mt-16 flex flex-col gap-8 border-t border-paper/15 pt-8 md:flex-row md:items-end md:justify-between">
          <ul className="flex flex-wrap gap-2">
            {socials.map(({ href, icon: Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-sm font-medium transition-colors hover:border-lime hover:bg-lime hover:text-[hsl(24_18%_8%)]"
                >
                  <Icon aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/rss.xml"
                className="flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-sm font-medium transition-colors hover:border-lime hover:bg-lime hover:text-[hsl(24_18%_8%)]"
              >
                <FaRss aria-hidden="true" /> RSS
              </a>
            </li>
          </ul>
          <div className="flex flex-col gap-1 text-right font-mono text-xs text-paper/50">
            <span>
              © {YEAR}{" "}
              <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-paper hover:text-lime">
                Kekubhai
              </a>{" "}
              · Anirban Ghosh
            </span>
            <span>Built with Next.js, three.js &amp; too much chai.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
