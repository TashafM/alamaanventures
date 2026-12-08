import Link from "next/link";
import { serviceSlugs, type Lang } from "@/i18n";
import type { Dict } from "@/dictionaries/en";
import { site } from "@/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Footer({ lang, t }: { lang: Lang; t: Dict }) {
  const heading = "text-sm font-bold text-white";
  const link = "text-slate-300 transition-colors hover:text-gold-soft";
  return (
    <footer className="bg-navy-950 px-5 pt-16 pb-8 text-sm lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo lang={lang} light />
          <p className="mt-5 max-w-xs leading-relaxed text-slate-400">{t.footer.tagline}</p>
        </div>
        <div>
          <h2 className={heading}>{t.footer.quickLinks}</h2>
          <ul className="mt-4 space-y-3">
            <li><Link className={link} href={`/${lang}/`}>{t.nav.home}</Link></li>
            <li><Link className={link} href={`/${lang}/about/`}>{t.nav.about}</Link></li>
            <li><Link className={link} href={`/${lang}/contact/`}>{t.nav.contact}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t.footer.servicesTitle}</h2>
          <ul className="mt-4 space-y-3">
            {serviceSlugs.map((s) => (
              <li key={s}>
                <Link className={link} href={`/${lang}/services/${s}/`}>{t.services[s].title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t.footer.contactTitle}</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li>
              <a className={`${link} inline-flex items-center gap-2`} href={`mailto:${site.email}`}>
                <Icon name="mail" className="size-4 shrink-0" /> {site.email}
              </a>
            </li>
            <li>
              <a className={`${link} inline-flex items-center gap-2`} href={`tel:${site.phone.replace(/\s/g, "")}`}>
                <Icon name="phone" className="size-4 shrink-0" /> <span dir="ltr">{site.phone}</span>
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <Icon name="pin" className="size-4 shrink-0" /> {lang === "ar" ? site.addressAr : site.addressEn}
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-6 text-slate-500">
        © {new Date().getFullYear()} {lang === "ar" ? site.nameAr : site.name}. {t.footer.rights}
      </div>
    </footer>
  );
}
