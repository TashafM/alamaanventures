import type { Metadata } from "next";
import en from "@/dictionaries/en";
import ar from "@/dictionaries/ar";
import { site } from "@/site";

export const langs = ["en", "ar"] as const;
export type Lang = (typeof langs)[number];
export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);

export const serviceSlugs = ["business-consultancy", "company-formation", "real-estate"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export const getDict = (lang: Lang) => (lang === "ar" ? ar : en);

// Rendered at build time by app/og.png and app/og-ar.png route handlers.
const ogImages = {
  en: { url: "/og.png", width: 1200, height: 630, alt: `${site.name}: company formation, business consultancy and real estate in Saudi Arabia` },
  ar: { url: "/og-ar.png", width: 1200, height: 630, alt: `${site.nameAr}: تأسيس الشركات واستشارات الأعمال والعقارات في السعودية` },
};

/** Per-page metadata with canonical + hreflang alternates. `path` is "" or "/about/" etc. */
export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path || "/"}`,
      languages: { en: `/en${path || "/"}`, ar: `/ar${path || "/"}`, "x-default": `/en${path || "/"}` },
    },
    openGraph: {
      title,
      description,
      siteName: lang === "ar" ? site.nameAr : site.name,
      locale: lang === "ar" ? "ar_SA" : "en_US",
      type: "website",
      url: `/${lang}${path || "/"}`,
      images: [ogImages[lang]],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImages[lang]] },
  };
}

/** schema.org BreadcrumbList: Home first, then `[name, path]` pairs. */
export const breadcrumbLd = (lang: Lang, items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [[getDict(lang).nav.home, "/"], ...items].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${site.url}/${lang}${path}`,
  })),
});
