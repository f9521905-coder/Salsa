"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { nav } from "@/lib/content";
import { openLottery } from "@/lib/lottery";
import { GiftIcon } from "@/components/open-lottery-button";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-500 ${
          scrolled || open ? "glass glass-shine" : "border border-transparent"
        }`}
      >
        <div className="flex h-14 items-center justify-between pr-2 pl-5">
          <Link href="/#top" className="flex items-baseline gap-2.5">
            <span className="font-display text-3xl leading-none font-semibold text-ember italic">
              Salsa
            </span>
            <span className="font-serif text-[11px] tracking-[0.35em] text-bone/50">
              騷莎舞
            </span>
          </Link>

          <nav aria-label="主選單" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="group relative flex items-baseline gap-1.5 text-bone/70 transition hover:text-bone"
                  >
                    <span className="font-display text-xs text-ember italic">
                      {n.no}
                    </span>
                    {n.label}
                    <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-ember shadow-[0_0_8px_#ff3b4a] transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openLottery}
              className="hidden items-center gap-2 rounded-full border border-ember/60 bg-blood/20 px-4 py-2.5 text-sm font-bold text-bone transition hover:bg-blood hover:shadow-[0_0_24px_rgb(255_59_74/0.6)] sm:flex"
            >
              <GiftIcon className="h-4 w-4" />
              抽免費體驗課
            </button>
            <button
              type="button"
              aria-label={open ? "關閉選單" : "開啟選單"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative h-10 w-10 lg:hidden"
            >
              <span
                className={`absolute top-1/2 right-2.5 left-2.5 h-px bg-bone transition ${
                  open ? "rotate-45" : "-translate-y-1"
                }`}
              />
              <span
                className={`absolute top-1/2 right-2.5 left-2.5 h-px bg-bone transition ${
                  open ? "-rotate-45" : "translate-y-1"
                }`}
              />
            </button>
          </div>
        </div>

        {open && (
          <nav
            aria-label="行動版選單"
            className="border-t border-ember/15 lg:hidden"
          >
            <ul className="grid gap-1 p-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 rounded-xl px-3 py-3 font-serif text-xl font-semibold transition hover:bg-blood/20"
                  >
                    <span className="font-display text-sm text-ember italic">
                      {n.no}
                    </span>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
