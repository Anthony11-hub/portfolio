"use client";

import { Menu, MoveUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import Sidebar from "./sidebar";

const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "Experience" },
  { href: "/#stack", label: "Stack" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b-[3px] border-ink bg-paper">
      <div className="page-container flex h-16 items-center justify-between gap-3">
        {/* wordmark */}
        <Link
          href="/"
          data-no-lift
          className="flex items-baseline gap-1 text-2xl font-extrabold lowercase tracking-tight text-ink"
        >
          anthony<span className="text-hero">.</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* section links */}
          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-[3px] border-ink bg-paper px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="mailto:tonycomputers6@gmail.com"
            className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-yellow px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-on-accent"
          >
            Email me
            <MoveUpRight className="size-3.5" strokeWidth={2.5} />
          </a>

          <AnimatedThemeToggler className="size-9" />

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="border-[3px] border-ink bg-soft p-2 text-ink md:hidden"
          >
            <Menu className="size-4" strokeWidth={2.5} />
          </button>
        </div>
      </div>
      {open && <Sidebar isOpen={open} onClose={() => setOpen(false)} />}
    </header>
  );
}
