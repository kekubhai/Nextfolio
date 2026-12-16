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

function SocialLink({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
    >
      <Icon />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
      <small className="text-sm text-muted-foreground">
        © {YEAR}{" "}
        <a
          className="font-medium text-foreground hover:text-primary"
          href={socialLinks.twitter}
          target="_blank"
          rel="noopener noreferrer"
        >
          Kekubhai
        </a>
      </small>
      <div className="flex gap-2 text-base">
        <SocialLink href={socialLinks.twitter} icon={FaXTwitter} label="X" />
        <SocialLink href={socialLinks.github} icon={FaGithub} label="GitHub" />
        <SocialLink href={socialLinks.instagram} icon={FaInstagram} label="Instagram" />
        <SocialLink href={socialLinks.linkedin} icon={FaLinkedinIn} label="LinkedIn" />
        <SocialLink
          href="https://mail.google.com/mail/?view=cm&fs=1&to=anirbanghosh060@gmail.com&su=Hello&body=Hi%20Anirban,"
          icon={TbMailFilled}
          label="Email"
        />
        <a
          href="/rss.xml"
          aria-label="RSS"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
        >
          <FaRss />
        </a>
      </div>
    </footer>
  );
}
