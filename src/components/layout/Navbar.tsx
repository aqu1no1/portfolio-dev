"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import type { DictionaryKey } from "@/content/dictionary";
import { showProblemSolving } from "@/data/profile";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

const allLinks: { href: string; key: DictionaryKey }[] = [
  { href: "#unect", key: "nav_work" },
  { href: "#projects", key: "nav_projects" },
  { href: "#stack", key: "nav_stack" },
  { href: "#problem-solving", key: "nav_algo" },
  { href: "#road", key: "nav_road" },
  { href: "#recommendations", key: "nav_recommendations" },
  { href: "#contact", key: "nav_contact" },
  { href: "/setup", key: "nav_setup" },
];

const links = allLinks.filter((link) => link.href !== "#problem-solving" || showProblemSolving);

export function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const navLinks = links.map(({ href, key }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      className="text-[14px] text-muted transition-colors hover:text-ink"
    >
      {t[key]}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-black/80 backdrop-blur-md">
      <nav className="mx-auto flex min-h-[60px] max-w-[1208px] items-center justify-between gap-4 px-6">
        <Logo href="#top" />
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-[22px] lg:flex">{navLinks}</div>
          <span aria-hidden="true" className="hidden h-5 w-px bg-line-strong lg:block" />
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={t.nav_menu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center text-muted hover:text-ink lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-nav" className="flex flex-col gap-4 border-t border-line px-6 py-5 lg:hidden">
          {navLinks}
        </div>
      )}
    </header>
  );
}
