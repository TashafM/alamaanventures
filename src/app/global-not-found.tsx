import type { Metadata } from "next";
import { Almarai, Geist } from "next/font/google";
import en from "@/dictionaries/en";
import ar from "@/dictionaries/ar";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const almarai = Almarai({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap" });

export const metadata: Metadata = { title: `404 | ${en.notFound.title}`, robots: { index: false } };

// Any unmatched URL. Language is unknown here, so the page speaks both.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${geist.variable} ${almarai.variable} antialiased`}>
      <body className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-navy-900 px-5 text-center text-white">
        <div className="girih absolute inset-0" aria-hidden="true" />
        <main className="relative">
          <p className="font-display text-8xl font-bold text-gold-soft sm:text-9xl">404</p>
          <h1 className="mt-6 text-3xl font-semibold">{en.notFound.title}</h1>
          <p lang="ar" dir="rtl" className="mt-2 font-[family-name:var(--font-arabic)] text-2xl text-white/80">
            {ar.notFound.title}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- separate root layout, plain links are fine */}
            <a href="/en/" className="inline-flex min-h-12 items-center rounded-full bg-gold-soft px-7 font-bold text-navy-950 hover:bg-white">
              {en.notFound.back}
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- separate root layout, plain links are fine */}
            <a href="/ar/" lang="ar" dir="rtl" className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-7 font-[family-name:var(--font-arabic)] font-bold hover:border-white">
              {ar.notFound.back}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
