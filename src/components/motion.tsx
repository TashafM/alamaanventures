"use client";

import { animate, inView } from "motion";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Motion is on unless the user prefers reduced motion (flag set by an inline script in <head>). */
const motionOn = () => typeof document !== "undefined" && document.documentElement.hasAttribute("data-motion");

/**
 * Animates every `.reveal` element as it scrolls into view (fade + rise).
 * Siblings stagger automatically. One component for the whole site, so pages keep plain markup.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!motionOn()) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not([data-revealed])"));
    const stops = els.map((el) => {
      const siblings = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains("reveal"));
      const delay = (Math.max(siblings.indexOf(el), 0) % 6) * 0.09;
      return inView(
        el,
        () => {
          if (el.hasAttribute("data-revealed")) return;
          el.setAttribute("data-revealed", "");
          animate(el, { opacity: [0, 1], y: [32, 0] }, { duration: 0.9, delay, ease: EASE });
        },
        { amount: 0.15 },
      );
    });
    return () => stops.forEach((stop) => stop());
  }, [pathname]);

  return null;
}

/** Slow vertical drift of its content while the block scrolls past. Children should fill the box. */
export function Parallax({ children, range = 50 }: { children: React.ReactNode; range?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div style={reduce ? undefined : { y }} className="absolute -inset-y-[12%] inset-x-0">
        {children}
      </motion.div>
    </div>
  );
}

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/**
 * Counts a stat like "500+", "+12" or Arabic "+٥٠٠" up from 0 when it enters view, writing digits in the
 * same script as the source value. Server HTML keeps the real value.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    const parts = value.match(/^([^0-9٠-٩]*)([0-9٠-٩]+)(.*)$/);
    if (!parts || !ref.current || !motionOn()) return;
    const arabic = /[٠-٩]/.test(parts[2]);
    const fmt = (n: number) => (arabic ? String(n).replace(/[0-9]/g, (d) => AR_DIGITS[Number(d)]) : String(n));
    if (!seen) {
      ref.current.textContent = `${parts[1]}${fmt(0)}${parts[3]}`;
      return;
    }
    const target = Number(parts[2].replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d))));
    const controls = animate(0, target, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${parts[1]}${fmt(Math.round(v))}${parts[3]}`;
      },
    });
    return () => controls.stop();
  }, [seen, value]);

  return <span ref={ref}>{value}</span>;
}
