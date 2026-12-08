"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import type { Lang } from "@/i18n";
import type { Dict } from "@/dictionaries/en";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Header({ lang, nav }: { lang: Lang; nav: Dict["nav"] }) {
  const pathname = usePathname();
  // Menu is "open" only for the path it was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  // Hide on scroll down, reveal on scroll up; add a shadow once the page has scrolled.
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160);
    setScrolled(y > 8);
  });

  // Every page opens on a dark photo hero, so the header sits transparent over it until scrolled or the menu opens.
  const solid = scrolled || open;

  const other: Lang = lang === "en" ? "ar" : "en";
  const switchHref = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`);

  const links = [
    { href: `/${lang}/`, label: nav.home },
    { href: `/${lang}/#services`, label: nav.services },
    { href: `/${lang}/about/`, label: nav.about },
    { href: `/${lang}/contact/`, label: nav.contact },
  ];
  const trim = (p: string) => p.replace(/\/+$/, "");
  const isActive = (href: string) => !href.includes("#") && trim(pathname) === trim(href);

  const langLink = (
    <Link
      href={switchHref}
      hrefLang={other}
      lang={other}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors ${solid ? "text-navy-700 hover:bg-line/60 hover:text-navy-900" : "text-white/90 hover:bg-white/10 hover:text-white"}`}
    >
      <Icon name="globe" className="size-4" />
      {other === "ar" ? "العربية" : "English"}
    </Link>
  );

  return (
    <motion.header
      animate={{ y: hidden && !open && !reduce ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${solid ? "border-line/80 bg-white/90 backdrop-blur" : "border-transparent bg-transparent"} ${scrolled ? "shadow-lg shadow-navy-900/5" : ""}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:rounded focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        {nav.skip}
      </a>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link href={`/${lang}/`} aria-label="Al Amaan Ventures" className="shrink-0">
          <Logo lang={lang} light={!solid} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${solid ? "text-navy-700 hover:text-navy-900 aria-[current=page]:text-navy-900" : "text-white/85 hover:text-white aria-[current=page]:text-white"}`}
            >
              {isActive(l.href) && (
                <motion.span layoutId="nav-active" className={`absolute inset-0 -z-10 rounded-full ${solid ? "bg-sand" : "bg-white/15"}`} transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
              )}
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {langLink}
          <Link
            href={`/${lang}/contact/`}
            className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold transition-colors ${solid ? "bg-navy-900 text-white hover:bg-brand" : "bg-gold-soft text-navy-950 hover:bg-white"}`}
          >
            {nav.cta}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? nav.close : nav.menu}
          className={`inline-flex size-11 items-center justify-center rounded-full transition-colors lg:hidden ${solid ? "text-navy-900 hover:bg-line/60" : "text-white hover:bg-white/10"}`}
        >
          <Icon name={open ? "x" : "menu"} className="size-6" />
        </button>
      </div>

      <AnimatePresence initial={false}>
      {open && (
        <motion.nav
          id="mobile-menu"
          aria-label="Mobile"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border-t border-line bg-white px-5 lg:hidden"
        >
          <ul className="flex flex-col pt-2">
            {links.map((l, i) => (
              <motion.li
                key={l.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpenOn(null)}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="flex min-h-12 items-center border-b border-line/70 text-base font-medium text-navy-900 aria-[current=page]:text-gold"
                >
                  {l.label}
                </Link>
              </motion.li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-3 pb-6">
            {langLink}
            <Link
              href={`/${lang}/contact/`}
              className="inline-flex min-h-11 items-center rounded-full bg-navy-900 px-5 text-sm font-semibold text-white"
            >
              {nav.cta}
            </Link>
          </div>
        </motion.nav>
      )}
      </AnimatePresence>
    </motion.header>
  );
}
