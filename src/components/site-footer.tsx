import Link from "next/link";
import { nav } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="mt-24 px-4 pb-6 sm:px-6">
      <div className="glass relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 pt-16 pb-8 sm:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-blood/40 blur-[100px]"
        />

        <div className="relative flex flex-col gap-8 border-b border-ember/15 pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-sm tracking-[0.3em] text-ember uppercase">
              — Fin —
            </p>
            <p className="flicker glow-text mt-4 font-display text-6xl leading-[0.9] font-semibold text-ember italic sm:text-8xl">
              ¡Vamos
              <br />a bailar!
            </p>
            <p className="mt-5 font-serif text-bone/70">
              回到人類最原始的快樂——跳舞。
            </p>
          </div>
          <Link
            href="/#studios"
            className="group inline-flex items-center gap-3 self-start rounded-full bg-blood px-6 py-3 font-bold text-bone shadow-[0_0_30px_-6px_rgb(255_59_74/0.7)] transition hover:bg-ember md:self-auto"
          >
            找台北的教室
            <span className="transition group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="relative grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="font-display text-3xl font-semibold text-ember italic">
              Salsa
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-bone/55">
              一份給初學者的騷莎舞入門：它從哪裡來、有哪些風格、怎麼踏出第一步，以及在台北可以去哪裡跳。
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm tracking-[0.25em] text-bone/40 uppercase">
              Páginas
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-bone/70 transition hover:text-ember"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative flex flex-col gap-3 border-t border-ember/15 pt-6 text-xs text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Salsa 騷莎舞入門 · 運動請依自身狀況量力而為</p>
          <a href="#top" className="transition hover:text-ember">
            回到頂端 ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
