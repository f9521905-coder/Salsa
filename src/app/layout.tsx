import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Geist_Mono,
  Noto_Sans_TC,
  Noto_Serif_TC,
} from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Lottery from "@/components/lottery";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const notoSerifTC = Noto_Serif_TC({
  variable: "--font-noto-serif-tc",
  weight: ["600", "900"],
  subsets: ["latin"],
  preload: false,
});

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salsa Dance｜認識騷莎舞",
  description:
    "騷莎舞的起源、風格、基本舞步與好處，加上台北上課據點，給想開始跳舞的你。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${cormorant.variable} ${notoSerifTC.variable} ${notoSansTC.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col font-sans">
        {/* 紅霧與聚光 */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div
            data-parallax-scroll
            style={{ "--ps": 0.08 } as React.CSSProperties}
            className="absolute top-[-35%] left-1/2 h-[80vh] w-[70vw] -translate-x-1/2 rounded-full bg-blood/30 blur-[140px]"
          />
          <div data-parallax-scroll
            style={{ "--ps": 0.12 } as React.CSSProperties} className="absolute inset-0">
            <div className="glow absolute top-[35%] left-[-20%] h-[60vh] w-[60vh] rounded-full bg-blood/25 blur-[120px]" />
          </div>
          <div data-parallax-scroll
            style={{ "--ps": 0.05 } as React.CSSProperties} className="absolute inset-0">
            <div
              className="glow absolute right-[-15%] bottom-[-20%] h-[70vh] w-[70vh] rounded-full bg-wine/70 blur-[120px]"
              style={{ animationDelay: "-9s" }}
            />
          </div>
        </div>
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <Lottery />
      </body>
    </html>
  );
}
