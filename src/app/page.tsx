import {
  basicCount,
  faqs,
  startTips,
  steps,
  studios,
  styles,
  type Family,
} from "@/lib/content";
import Image from "next/image";
import OpenLotteryButton, { GiftIcon } from "@/components/open-lottery-button";
import handsPhoto from "@/assets/salsa-hands.jpg";
import socialPhoto from "@/assets/salsa-social.jpg";
import crowdPhoto from "@/assets/salsa-crowd.jpg";
import OriginMap from "@/components/origin-map";

const districtTone = [
  "bg-blood text-bone",
  "bg-ember text-night",
  "border border-ember text-ember",
  "bg-bone text-night",
];

function Label({ no, children }: { no: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs tracking-[0.3em] text-bone/50 uppercase">
      <span className="font-display text-2xl tracking-normal text-ember normal-case italic">
        {no}
      </span>
      <span className="h-px w-10 bg-gradient-to-r from-ember to-transparent" />
      {children}
    </p>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 h-4 w-4 shrink-0 text-ember"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function FamilyIcon({ family }: { family: Family }) {
  return family === "circular" ? (
    <svg viewBox="0 0 80 80" className="h-20 w-20 shrink-0" aria-hidden>
      <circle cx="40" cy="40" r="28" fill="none" stroke="#f4e8e2" strokeOpacity=".2" strokeDasharray="2 5" />
      <path d="M40 12a28 28 0 0 1 26 18" fill="none" stroke="#ff3b4a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="12" r="6" fill="#f4e8e2" />
      <circle cx="40" cy="68" r="6" fill="#c8102e" />
    </svg>
  ) : (
    <svg viewBox="0 0 80 80" className="h-20 w-20 shrink-0" aria-hidden>
      <line x1="8" y1="40" x2="72" y2="40" stroke="#f4e8e2" strokeOpacity=".2" strokeDasharray="2 5" />
      <path d="M24 30 L56 30" stroke="#ff3b4a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="14" cy="40" r="6" fill="#f4e8e2" />
      <circle cx="66" cy="40" r="6" fill="#c8102e" />
    </svg>
  );
}

/** 旋轉印章 */
function Seal() {
  return (
    <div className="relative h-28 w-28">
      <svg viewBox="0 0 100 100" className="spin-slow h-full w-full" aria-hidden>
        <defs>
          <path id="seal-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <circle cx="50" cy="50" r="49" fill="#0a0507" stroke="#ff3b4a" strokeOpacity=".6" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="#ff3b4a" strokeOpacity=".25" />
        <text fontSize="10.5" fontWeight="700" fill="#ff3b4a">
          <textPath href="#seal-circle" textLength="236" lengthAdjust="spacing">
            MEDIANOCHE · SALSA ·
          </textPath>
        </text>
      </svg>
      <Sparkle className="absolute inset-0 m-auto h-7 w-7 text-ember drop-shadow-[0_0_10px_#ff3b4a]" />
    </div>
  );
}

const marqueeA = ["Son Cubano", "Mambo", "Casino", "Rueda", "On1", "On2", "Caleña", "Clave 3-2"];
const marqueeB = ["踏三步", "停一拍", "轉一圈", "看著舞伴", "跟著鼓聲", "再來一次"];

function Marquee({
  words,
  className,
  reverse = false,
  drift,
}: {
  words: string[];
  className: string;
  reverse?: boolean;
  drift?: number;
}) {
  return (
    <div
      data-parallax-x={drift === undefined ? undefined : ""}
      style={drift === undefined ? undefined : ({ "--px": drift } as React.CSSProperties)}
      className={`overflow-hidden py-4 ${className}`}
    >
      <div
        className={`marquee-track flex w-max gap-8 whitespace-nowrap ${reverse ? "reverse" : ""}`}
      >
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            {w}
            <Sparkle className="h-4 w-4 opacity-70" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main id="top">
      {/* ───────── Hero ───────── */}
      <section className="relative mx-auto max-w-6xl px-4 pt-36 sm:px-6 lg:pt-44">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Label no="∗">
              <span className="hidden sm:inline">Una noche de salsa · </span>
              午夜騷莎
            </Label>
            <h1
              data-parallax
              style={{ "--p": -0.12 } as React.CSSProperties}
              className="mt-6"
            >
              <span className="flicker glow-text block font-display text-[clamp(6.5rem,20vw,15rem)] leading-[0.8] font-semibold tracking-tight text-ember italic">
                Salsa
              </span>
            </h1>
            <blockquote className="mt-10">
              <p className="font-serif text-[clamp(1.6rem,3.2vw,2.5rem)] leading-[1.6] font-black">
                <span className="inline-block">我們不需要認識，</span>
                <span className="inline-block">不需要講話，</span>
                <br />
                <span className="inline-block">
                  <span className="glow-text text-ember">牽到手</span>
                  就能完成一首舞。
                </span>
              </p>
              <div aria-hidden className="my-6 flex items-center gap-3">
                <span className="h-px w-14 bg-gradient-to-r from-ember to-transparent" />
                <Sparkle className="h-3.5 w-3.5 text-ember drop-shadow-[0_0_10px_#ff3b4a]" />
              </div>
              <p className="font-serif text-lg font-semibold text-bone/70 sm:text-xl">
                回到人類最原始的快樂——
                <span className="glow-text ml-1 text-ember">「跳舞」</span>
              </p>
            </blockquote>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#steps"
                className="rounded-full bg-blood px-7 py-3.5 font-bold text-bone shadow-[0_0_34px_-6px_rgb(255_59_74/0.8)] transition hover:bg-ember"
              >
                從基本步開始 →
              </a>
              <OpenLotteryButton className="flex items-center gap-2 rounded-full border border-bone/25 px-6 py-3.5 font-bold text-bone transition hover:border-ember hover:text-ember">
                <GiftIcon />
                抽免費體驗課
              </OpenLotteryButton>
            </div>
          </div>

          {/* 主視覺照片 + 節拍卡 */}
          <aside className="relative mx-auto mb-12 w-full max-w-md lg:col-span-5 lg:mb-0 lg:max-w-none">
            <figure className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-ember/30 shadow-[0_0_90px_-25px_rgb(255_59_74/0.85)]">
              <div data-parallax style={{ "--p": -0.1 } as React.CSSProperties} className="absolute inset-x-0 -inset-y-[12%]">
                <Image
                  src={handsPhoto}
                  alt="一對舞者在林間小路上牽著手轉圈"
                  fill
                  preload
                  sizes="(min-width: 1024px) 460px, (min-width: 448px) 448px, 100vw"
                  placeholder="blur"
                  className="object-cover object-[48%_50%] contrast-125 grayscale transition duration-1000 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="absolute inset-0 bg-blood opacity-55 mix-blend-multiply transition duration-1000 group-hover:opacity-15" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-transparent" />
              <figcaption className="absolute top-4 left-5 text-[10px] tracking-wider text-bone/45 sm:top-auto sm:right-5 sm:bottom-4 sm:left-auto">
                Photo · Scott Broome / Unsplash
              </figcaption>
            </figure>

            <div data-parallax style={{ "--p": 0.2 } as React.CSSProperties} className="absolute -top-10 -right-3 z-10 sm:-right-8 lg:-right-2 xl:-right-8">
              <Seal />
            </div>

            <div data-parallax style={{ "--p": 0.12 } as React.CSSProperties} className="glass glass-shine absolute -bottom-12 -left-3 z-10 w-48 -rotate-3 rounded-2xl bg-night/40 p-3 sm:-left-10 sm:w-60 sm:p-4">
              <div className="flex items-center justify-between">
                <p className="font-display text-base italic">
                  Ritmo <span className="font-sans text-[11px] not-italic text-bone/45">· 節拍</span>
                </p>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-ember">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember shadow-[0_0_8px_#ff3b4a]" />
                  ON1
                </span>
              </div>
              <ol className="mt-3 grid grid-cols-4 gap-1.5 sm:gap-2">
                {basicCount.map(({ n }, i) => {
                  const rest = n === 4 || n === 8;
                  return (
                    <li
                      key={n}
                      style={{ "--i": i } as React.CSSProperties}
                      className={`flex aspect-square items-center justify-center rounded-lg border font-display text-xl font-semibold sm:text-2xl ${
                        rest
                          ? "border-dashed border-bone/15 text-bone/25"
                          : "beat"
                      }`}
                    >
                      {n}
                    </li>
                  );
                })}
              </ol>
              <p className="mt-3 text-[11px] text-bone/55">踏三步、停一拍。</p>
            </div>
          </aside>
        </div>
      </section>

      {/* 交叉跑馬燈 */}
      <div aria-hidden className="relative mt-28 h-40">
        <div className="absolute inset-x-[-20%] top-6 rotate-2">
          <Marquee
            words={marqueeB}
            reverse
            drift={-0.25}
            className="border-y border-ember/40 bg-night font-serif text-2xl font-black text-ember/80"
          />
        </div>
        <div className="absolute inset-x-[-20%] top-8 -rotate-2 shadow-[0_0_60px_-10px_rgb(200_16_46/0.8)]">
          <Marquee
            words={marqueeA}
            drift={0.25}
            className="bg-blood font-display text-4xl font-semibold text-bone italic"
          />
        </div>
      </div>

      {/* ───────── 01 起源 ───────── */}
      <section id="origin" className="mx-auto max-w-6xl px-4 py-28 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Label no="01">Origen · 起源</Label>
            <h2 className="mt-6 font-serif text-4xl sm:text-5xl leading-tight font-black">
              從哈瓦那到{" "}
              <span className="glow-text inline-block font-display font-semibold text-ember italic">
                New York
              </span>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-bone/60">
            Salsa 不是某天突然被發明的舞，而是近百年來，音樂跟著加勒比海的移民一路遷徙、混合，在一個個夜晚裡慢慢釀出來的。
          </p>
        </div>
        <div className="mt-12">
          <OriginMap />
        </div>
      </section>

      {/* ───────── 02 風格 ───────── */}
      <section id="styles" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Label no="02">Estilos · 風格</Label>
            <h2 className="mt-6 font-serif text-4xl sm:text-5xl font-black">
              一種音樂，<span className="red-line inline-block">兩種路線</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-bone/60">
            各地風格可以粗分成兩類：繞著彼此轉的「圓形」，和在一條直線上來回的「線性」。
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {(
            [
              ["circular", "Circular", "圓形移動", "兩人像繞著同一個圓心旋轉，位置不斷交換。"],
              ["linear", "Linear", "線性移動", "舞伴在一條想像的直線（slot）上，一來一往。"],
            ] as const
          ).map(([family, en, zh, text]) => (
            <div
              key={family}
              className="glass glass-shine flex items-center gap-6 rounded-3xl p-7"
            >
              <FamilyIcon family={family} />
              <div>
                <p className="font-display text-3xl font-semibold italic">{en}</p>
                <p className="mt-1 text-sm font-bold text-ember">{zh}</p>
                <p className="mt-2 text-sm leading-relaxed text-bone/60">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <ul className="mt-10">
          {styles.map((s, i) => (
            <li
              key={s.name}
              className="group grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-b border-ember/10 px-3 py-7 transition hover:bg-blood/10 lg:grid-cols-[3rem_1.3fr_0.9fr_2fr] lg:items-baseline"
            >
              <span className="font-display text-lg text-bone/30 italic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-3xl font-semibold transition group-hover:translate-x-2 group-hover:text-ember group-hover:italic">
                {s.name}
              </h3>
              <p className="col-start-2 flex items-center gap-2 text-sm text-bone/50 lg:col-start-auto">
                <span
                  className={`h-2 w-2 rounded-full ${
                    s.family === "circular"
                      ? "border border-ember"
                      : "bg-ember shadow-[0_0_8px_#ff3b4a]"
                  }`}
                />
                {s.origin} · {s.family === "circular" ? "圓形" : "線性"}
              </p>
              <p className="col-start-2 leading-relaxed text-bone/65 lg:col-start-auto">
                {s.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── 03 舞步 ───────── */}
      <section id="steps" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <Label no="03">Pasos · 舞步</Label>
        <h2 className="mt-6 font-serif text-4xl sm:text-5xl font-black">
          先學會
          <span className="glow-text font-display font-semibold text-ember italic"> uno </span>
          基本步
        </h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <article className="glass glass-shine rounded-[2rem] p-8 sm:p-10 lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-4xl font-semibold italic">Basic Step</h3>
              <span className="font-mono text-xs text-ember">領舞者 · On1</span>
            </div>
            <p className="mt-3 text-bone/60">
              所有動作都從這裡長出來。跟舞者（follower）的腳步左右相反、前後對稱。
            </p>
            <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {basicCount.map(({ n, foot }) => {
                const rest = n === 4 || n === 8;
                return (
                  <li
                    key={n}
                    className={`rounded-xl p-4 ${
                      rest
                        ? "border border-dashed border-bone/10"
                        : n < 4
                          ? "bg-gradient-to-br from-blood to-wine shadow-[0_0_24px_-8px_rgb(255_59_74/0.7)]"
                          : "border border-ember/40 bg-night/60"
                    }`}
                  >
                    <span className={`font-display text-4xl font-semibold ${rest ? "text-outline" : ""}`}>
                      {n}
                    </span>
                    <p className={`mt-1 text-sm ${rest ? "text-bone/30" : "text-bone/80"}`}>
                      {foot}
                    </p>
                  </li>
                );
              })}
            </ol>
          </article>

          <div className="lg:col-span-5">
            <p className="font-display text-lg text-ember italic">Siguiente — 接下來可以學</p>
            <ul className="mt-3 divide-y divide-ember/10">
              {steps.map((s) => (
                <li key={s.name} className="py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-bold">
                      {s.name}
                      <span className="ml-2 text-sm font-normal text-bone/45">{s.zh}</span>
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-ember/80">
                      {s.level} / {s.style}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-bone/60">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── 04 好處 ───────── */}
      <section id="benefits" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <Label no="04">Beneficios · 好處</Label>
        <h2 className="mt-6 max-w-2xl font-serif text-4xl sm:text-5xl leading-tight font-black">
          流汗、動腦，
          <span className="red-line inline-block">順便交朋友。</span>
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-6">
          <article className="group relative min-h-[24rem] overflow-hidden rounded-[2rem] border border-ember/40 shadow-[0_0_60px_-20px_rgb(255_59_74/0.8)] md:col-span-4 md:row-span-2">
            <div data-parallax style={{ "--p": -0.1 } as React.CSSProperties} className="absolute inset-x-0 -inset-y-[12%]">
              <Image
                src={socialPhoto}
                alt="兩位舞者在戶外舞會上笑著跳 Salsa"
                fill
                sizes="(min-width: 768px) 720px, 100vw"
                placeholder="blur"
                className="object-cover object-[50%_25%] contrast-125 grayscale transition duration-1000 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
            <div className="absolute inset-0 bg-blood opacity-55 mix-blend-multiply transition duration-1000 group-hover:opacity-15" />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-8 sm:p-10">
              <p className="text-xs tracking-[0.3em] text-ember uppercase">心肺耐力</p>
              <p className="mt-3 font-serif text-2xl font-black sm:text-3xl">
                每週
                <span className="mx-2 font-display text-4xl font-semibold text-ember italic sm:text-5xl">
                  150
                </span>
                分鐘
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-bone/80">
                WHO 建議成人每週至少進行 150 分鐘中等強度的身體活動。
                一晚社交舞會跳上幾首，就是很實在的有氧運動。
              </p>
            </div>
            <p className="absolute right-5 bottom-4 text-[10px] tracking-wider text-bone/45">
              Photo · Ryan Snaadt / Unsplash
            </p>
          </article>

          <article className="rounded-[2rem] bg-bone p-7 text-night md:col-span-2">
            <h3 className="font-serif text-xl font-black">腦力與記憶</h3>
            <p className="mt-3 text-sm leading-relaxed text-night/75">
              記舞步、聽節拍、隨時反應。一項追蹤長者的研究發現，常跳舞的人失智風險較低。
            </p>
          </article>

          <article className="glass rounded-[2rem] p-7 md:col-span-2">
            <h3 className="font-serif text-xl font-black">平衡與協調</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/60">
              旋轉、重心轉換，一直在練身體的平衡感。
            </p>
          </article>

          {(
            [
              ["Social", "社交", "舞會上和不同的人跳舞，自然就認識新朋友。"],
              ["Calma", "紓壓", "音樂一下，很難再想著工作。"],
              ["Música", "音樂感", "慢慢聽得出 clave、conga 各自在做什麼。"],
            ] as const
          ).map(([en, t, d]) => (
            <article
              key={t}
              className="group rounded-[2rem] border border-ember/15 p-7 transition hover:border-ember/50 hover:bg-blood/10 md:col-span-2"
            >
              <p className="font-display text-sm text-ember italic">{en}</p>
              <h3 className="mt-1 font-serif text-2xl font-black">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/60">{d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── 入門 ───────── */}
      <section id="start" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="glass glass-shine overflow-hidden rounded-[2.5rem]">
          <figure className="group relative aspect-[16/10] overflow-hidden sm:aspect-[21/9]">
            <div data-parallax style={{ "--p": -0.1 } as React.CSSProperties} className="absolute inset-x-0 -inset-y-[12%]">
              <Image
                src={crowdPhoto}
                alt="街頭社交舞會上，一群人笑著跳 Salsa"
                fill
                sizes="(min-width: 1152px) 1104px, 100vw"
                placeholder="blur"
                className="object-cover object-[45%_35%] contrast-125 grayscale transition duration-1000 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
            <div className="absolute inset-0 bg-blood opacity-55 mix-blend-multiply transition duration-1000 group-hover:opacity-15" />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
            <figcaption className="absolute top-4 right-6 text-[10px] tracking-wider text-bone/45">
              Photo · Kyle Hinkson / Unsplash
            </figcaption>
            <h2 className="absolute bottom-6 left-6 font-serif text-4xl font-black sm:bottom-10 sm:left-12 sm:text-5xl">
              第一次跳，
              <span className="glow-text font-display font-semibold text-ember italic">
                así se empieza
              </span>
            </h2>
          </figure>
          <ol className="grid gap-10 px-6 pt-10 pb-14 sm:grid-cols-2 sm:px-12 lg:grid-cols-4">
            {startTips.map((t, i) => (
              <li key={t.title}>
                <span className="text-outline font-display text-7xl leading-none font-semibold italic">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-serif text-lg font-black">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/60">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 05 台北教室 ───────── */}
      <section id="studios" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Label no="05">Dónde bailar · 台北教室</Label>
            <h2 className="mt-6 font-serif text-4xl sm:text-5xl font-black">
              在台北，<span className="red-line inline-block">去哪裡跳？</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-bone/60">
            這幾間都有開給初學者的 Salsa 課，一個人去也沒問題。
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {studios.map((s) => (
            <article
              key={s.name}
              className="glass glass-shine group flex flex-col rounded-[2rem] p-7 transition duration-500 hover:border-ember/50 hover:shadow-[0_0_50px_-15px_rgb(255_59_74/0.7)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${districtTone[s.tone]}`}>
                  {s.district}
                </span>
                <span className="font-display text-base text-bone/40 italic">{s.en}</span>
              </div>
              <h3 className="mt-5 font-serif text-2xl font-black">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bone/60">{s.note}</p>

              <div className="mt-5 space-y-2 text-sm">
                <p className="flex gap-2">
                  <PinIcon />
                  <span>{s.address}</span>
                </p>
                {s.transit && <p className="pl-6 text-bone/50">{s.transit}</p>}
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-ember/25 px-3 py-1 text-xs text-bone/75"
                  >
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex gap-3 pt-7">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-blood px-5 py-2.5 text-sm font-bold transition hover:bg-ember"
                >
                  {s.linkLabel} ↗
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-bone/20 px-5 py-2.5 text-sm font-bold transition hover:border-ember hover:text-ember"
                >
                  地圖 ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* 抽獎橫幅 */}
        <div className="relative mt-8 flex flex-col items-start gap-6 overflow-hidden rounded-[2rem] border border-ember/40 bg-gradient-to-r from-wine via-night to-wine p-8 shadow-[0_0_60px_-20px_rgb(255_59_74/0.8)] sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <Sparkle className="absolute -right-10 -bottom-12 h-48 w-48 text-blood/40" />
          <div className="relative">
            <p className="font-display text-lg text-ember italic">¿Te atreves?</p>
            <p className="mt-1 font-serif text-2xl font-black sm:text-3xl">
              敢不敢試試手氣？抽一張<span className="glow-text text-ember">免費體驗券</span>
            </p>
            <p className="mt-2 text-sm text-bone/55">50% 中獎機率，每次重新整理頁面都能再抽一次。</p>
          </div>
          <OpenLotteryButton className="pulse-ring relative flex shrink-0 items-center gap-2 rounded-full bg-blood px-7 py-3.5 font-bold text-bone transition hover:bg-ember">
            <GiftIcon />
            馬上抽獎
          </OpenLotteryButton>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-bone/35">
          開課時間、費用請以各教室最新公告為準。
        </p>
      </section>

      {/* ───────── 06 問答 ───────── */}
      <section id="faq" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label no="06">Preguntas · 問答</Label>
            <h2 className="mt-6 font-serif text-4xl sm:text-5xl font-black">常見問題</h2>
          </div>
          <div className="lg:col-span-8">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group border-b border-ember/15 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium transition hover:text-ember">
                  {f.q}
                  <span className="relative h-4 w-4 shrink-0 text-ember">
                    <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-px bg-current transition group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-bone/60">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
