import type { Lang } from "@/i18n";
import { site } from "@/site";

// Placeholder wordmark until the client supplies a logo file.
export function Logo({ lang, light = false }: { lang: Lang; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" aria-hidden="true" className="size-10 shrink-0">
        <rect width="40" height="40" rx="10" className="fill-navy-900" />
        <path d="M20 8 31 31h-5l-6-13.5L14 31H9Z" className="fill-gold-soft" />
        <path d="M14.5 26h11" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className={`text-[17px] font-extrabold tracking-[-0.02em] rtl:tracking-normal ${light ? "text-white" : "text-navy-900"}`}>
          {lang === "ar" ? site.nameAr : site.name}
        </span>
        {/* letter-spacing breaks Arabic joining, so only track the Latin line */}
        <span
          className={`text-[11px] font-semibold ${lang === "ar" ? "uppercase tracking-[0.18em]" : ""} ${light ? "text-gold-soft" : "text-gold"}`}
        >
          {lang === "ar" ? site.name : site.nameAr}
        </span>
      </span>
    </span>
  );
}
