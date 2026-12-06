"use client";

import { useEffect, useRef, useState } from "react";
import { LOTTERY_EVENT } from "@/lib/lottery";
import { GiftIcon } from "@/components/open-lottery-button";

const SLICES = 8;
const SLICE_DEG = 360 / SLICES;
// 偶數格中獎、奇數格銘謝惠顧 → 中獎機率 50%
const isWinSlice = (i: number) => i % 2 === 0;
const WIN_COLORS = ["#c8102e", "#8e0b20"];
const CONFETTI_COLORS = ["#c8102e", "#ff3b4a", "#f4e8e2", "#3d0811", "#000000"];

type Result = { win: boolean; code?: string };
type Piece = {
  left: number;
  delay: number;
  duration: number;
  color: string;
  w: number;
};

function rand() {
  return crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += pick(chars.split(""));
  return `SALSA-${s}`;
}

function point(deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  return [r * Math.sin(rad), -r * Math.cos(rad)] as const;
}

function slicePath(i: number) {
  const c = i * SLICE_DEG;
  const [x1, y1] = point(c - SLICE_DEG / 2, 96);
  const [x2, y2] = point(c + SLICE_DEG / 2, 96);
  return `M0 0 L${x1} ${y1} A96 96 0 0 1 ${x2} ${y2} Z`;
}

export default function Lottery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pendingRef = useRef<Result | null>(null);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [confetti, setConfetti] = useState<Piece[]>([]);

  useEffect(() => {
    // 結果只存在這次頁面裡：重新整理頁面就能再抽一次
    const open = () => dialogRef.current?.showModal();
    window.addEventListener(LOTTERY_EVENT, open);
    return () => window.removeEventListener(LOTTERY_EVENT, open);
  }, []);

  const close = () => dialogRef.current?.close();

  const spin = () => {
    if (spinning || result) return;
    const win = rand() < 0.5;
    const target = pick(
      Array.from({ length: SLICES }, (_, i) => i).filter(
        (i) => isWinSlice(i) === win,
      ),
    );
    const desired = (360 - target * SLICE_DEG) % 360;
    const current = ((rotation % 360) + 360) % 360;
    let delta = desired - current;
    if (delta < 0) delta += 360;
    const jitter = (rand() - 0.5) * (SLICE_DEG * 0.6);

    pendingRef.current = win ? { win, code: makeCode() } : { win };
    setSpinning(true);
    setRotation(rotation + 360 * 6 + delta + jitter);
  };

  const onSpinEnd = () => {
    const r = pendingRef.current;
    if (!spinning || !r) return;
    pendingRef.current = null;
    setSpinning(false);
    setResult(r);
    if (r.win) {
      setConfetti(
        Array.from({ length: 48 }, () => ({
          left: rand() * 100,
          delay: rand() * 0.6,
          duration: 1.8 + rand() * 1.6,
          color: pick(CONFETTI_COLORS),
          w: 6 + rand() * 6,
        })),
      );
    }
  };

  return (
    <>
      {/* 浮動按鈕 */}
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(LOTTERY_EVENT))}
        aria-label="抽免費體驗課"
        className="pulse-ring fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border border-ember/70 bg-blood px-4 py-3 text-sm font-bold text-bone shadow-[0_0_30px_-4px_rgb(255_59_74/0.7)] transition hover:scale-105 hover:bg-ember sm:right-8 sm:bottom-8 sm:px-5 sm:py-3.5 sm:text-base"
      >
        <GiftIcon />
        <span className="sm:hidden">抽獎</span>
        <span className="hidden sm:inline">抽免費體驗課</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="lottery-title"
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-auto w-[min(26rem,calc(100%-2rem))] overflow-visible bg-transparent p-0 text-bone"
      >
        <div className="glass glass-shine relative overflow-hidden rounded-[2rem] bg-smoke/90 px-6 pt-8 pb-7 text-center">
          {/* 彩帶 */}
          {confetti.length > 0 && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
            >
              {confetti.map((p, i) => (
                <span
                  key={i}
                  className="confetti absolute -top-4 block rounded-sm"
                  style={
                    {
                      left: `${p.left}%`,
                      width: p.w,
                      height: p.w * 1.6,
                      background: p.color,
                      "--d": `${p.duration}s`,
                      "--delay": `${p.delay}s`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={close}
            aria-label="關閉"
            className="absolute top-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-bone/20 text-lg text-bone/80 transition hover:border-ember hover:bg-blood hover:text-bone"
          >
            ×
          </button>

          <p className="font-display text-base font-semibold tracking-wide text-ember italic">
            ¡Buena suerte!
          </p>
          <h2 id="lottery-title" className="mt-1 font-serif text-2xl font-black">
            幸運轉盤
          </h2>
          <p className="mt-2 text-sm text-bone/60">
            <span className="font-bold text-ember">50%</span>{" "}
            機會抽中 Salsa 體驗課免費券・重新整理頁面就能再抽
          </p>

          {/* 轉盤 */}
          <div className="relative mx-auto mt-6 aspect-square w-full max-w-[17rem]">
            {/* 指針 */}
            <svg
              viewBox="0 0 30 34"
              className="absolute -top-3 left-1/2 z-10 h-9 w-8 -translate-x-1/2 drop-shadow"
              aria-hidden
            >
              <path d="M15 34 L2 6 Q15 -4 28 6 Z" fill="#f4e8e2" />
              <circle cx="15" cy="11" r="4" fill="#c8102e" />
            </svg>

            <svg
              viewBox="-100 -100 200 200"
              className="h-full w-full drop-shadow-[0_0_30px_rgb(200_16_46/0.55)]"
              role="img"
              aria-label="轉盤：中獎與銘謝惠顧各佔一半"
            >
              <circle r="99" fill="#2a060d" stroke="#ff3b4a" strokeOpacity=".5" />
              <g
                className="wheel"
                style={{ transform: `rotate(${rotation}deg)` }}
                onTransitionEnd={onSpinEnd}
              >
                {Array.from({ length: SLICES }, (_, i) => {
                  const win = isWinSlice(i);
                  return (
                    <g key={i}>
                      <path
                        d={slicePath(i)}
                        fill={win ? WIN_COLORS[(i / 2) % 2] : "#0d0608"}
                        stroke="#2a060d"
                        strokeWidth="1.5"
                      />
                      <text
                        transform={`rotate(${i * SLICE_DEG}) translate(0 -64)`}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="10.5"
                        fontWeight="900"
                        fill={win ? "#f4e8e2" : "#ff3b4a"}
                      >
                        {win ? "免費體驗" : "銘謝惠顧"}
                      </text>
                    </g>
                  );
                })}
              </g>
              {/* 外圈燈泡 */}
              {Array.from({ length: 16 }, (_, i) => {
                const [x, y] = point(i * 22.5, 97);
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="2.2"
                    fill={i % 2 ? "#f4e8e2" : "#ff3b4a"}
                  />
                );
              })}
            </svg>

            <button
              type="button"
              onClick={spin}
              disabled={spinning || !!result}
              className="absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-ember bg-night font-black text-bone shadow-[0_0_24px_rgb(255_59_74/0.6)] transition enabled:hover:scale-105 enabled:hover:bg-blood disabled:cursor-not-allowed"
            >
              {spinning ? (
                <span className="text-sm">轉動中</span>
              ) : result ? (
                <span className="text-sm">已抽過</span>
              ) : (
                <>
                  <span className="text-xl leading-none">轉！</span>
                  <span className="mt-0.5 text-[10px] font-medium opacity-70">
                    SPIN
                  </span>
                </>
              )}
            </button>
          </div>

          {/* 結果 */}
          <div aria-live="polite" className="mt-6 min-h-[5.5rem]">
            {result?.win && (
              <div className="relative rounded-2xl border border-ember/60 bg-gradient-to-br from-blood to-wine p-5 text-left text-bone shadow-[0_0_40px_-8px_rgb(255_59_74/0.7)]">
                <span className="absolute top-1/2 -left-3 h-6 w-6 -translate-y-1/2 rounded-full bg-smoke" />
                <span className="absolute top-1/2 -right-3 h-6 w-6 -translate-y-1/2 rounded-full bg-smoke" />
                <p className="text-xs font-bold tracking-widest opacity-80">
                  恭喜中獎！
                </p>
                <p className="mt-1 font-serif text-xl font-black">Salsa 體驗課免費券</p>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-dashed border-bone/40 pt-3">
                  <span className="text-xs opacity-80">兌換碼</span>
                  <span className="rounded-lg bg-night px-3 py-1 font-mono font-bold tracking-wider text-ember">
                    {result.code}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed opacity-85">
                  請截圖保存，報名體驗課時出示此畫面。使用方式與期限依主辦單位公告為準。
                </p>
              </div>
            )}
            {result && !result.win && (
              <div className="rounded-2xl border border-dashed border-bone/20 bg-night/60 p-5">
                <p className="font-serif text-xl font-black">銘謝惠顧！</p>
                <p className="mt-1 text-sm text-bone/60">
                  這次沒抽中，但跳舞的快樂不用抽——
                  <a
                    href="#studios"
                    onClick={close}
                    className="font-bold text-ember underline underline-offset-4"
                  >
                    看看台北的教室
                  </a>
                </p>
              </div>
            )}
            {!result && !spinning && (
              <p className="pt-4 text-sm text-bone/50">按下中間的按鈕開始轉！</p>
            )}
          </div>

          {result && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 text-xs text-bone/50 underline underline-offset-4 hover:text-ember"
            >
              重新整理頁面，再抽一次 ↻
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
