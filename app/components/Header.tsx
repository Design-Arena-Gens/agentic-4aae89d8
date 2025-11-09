"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "#platform", label: "Platform" },
  { href: "#models", label: "Models" },
  { href: "#security", label: "Security" },
  { href: "#pricing", label: "Pricing" },
  { href: "#updates", label: "Updates" }
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-1/2 z-50 w-[min(1040px,90vw)] -translate-x-1/2 transition-all duration-200 ${
        scrolled ? "mt-4" : "mt-8"
      }`}
    >
      <nav
        className={`flex items-center justify-between gap-6 rounded-full border px-6 py-4 backdrop-blur-xl transition-all ${
          scrolled
            ? "border-white/15 bg-slate-900/88 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.9)]"
            : "border-white/10 bg-slate-900/50"
        }`}
      >
        <Link href="#" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400/80 via-teal-400 to-sky-500/80 shadow-lg shadow-emerald-500/40">
            <svg
              width={20}
              height={20}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-slate-900"
            >
              <path
                d="M12 3.5c4.694 0 8.5 3.806 8.5 8.5s-3.806 8.5-8.5 8.5-8.5-3.806-8.5-8.5S7.306 3.5 12 3.5Z"
                stroke="currentColor"
                strokeWidth={1.3}
              />
              <path
                d="M7 15.5c1.21-1.21 4.328-3.607 10.353-3.302"
                stroke="currentColor"
                strokeWidth={1.3}
                strokeLinecap="round"
              />
              <path
                d="M16.5 7.75c0 2.071-2.007 6.133-8.5 6.133"
                stroke="currentColor"
                strokeWidth={1.3}
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-300/70">
              OpenAI
            </span>
            <span className="text-lg font-semibold text-white">
              Visionary
            </span>
          </div>
        </Link>
        <div className="hidden items-center gap-6 text-sm font-medium text-white/80 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="https://platform.openai.com/docs"
            target="_blank"
            className="button-secondary"
          >
            Docs
          </Link>
          <Link href="#contact" className="button-primary">
            Launch Studio
          </Link>
        </div>
      </nav>
    </header>
  );
}
