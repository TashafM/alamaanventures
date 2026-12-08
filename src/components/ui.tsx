import Image from "next/image";
import Link from "next/link";
import type { Lang, ServiceSlug } from "@/i18n";
import type { Dict } from "@/dictionaries/en";
import { photos, site, waLink } from "@/site";
import { Icon, type IconName } from "./Icon";
import { Parallax } from "./motion";

export const serviceIcons: Record<ServiceSlug, IconName> = {
  "business-consultancy": "briefcase",
  "company-formation": "building",
  "real-estate": "key",
};

// Arabic must never get letter-spacing (it breaks letter joining).
export const eyebrowCls =
  "inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-gold rtl:tracking-normal rtl:text-sm before:h-px before:w-8 before:bg-current";

export const displayCls = "font-display font-semibold tracking-[-0.02em] text-balance rtl:leading-[1.4] rtl:tracking-normal";

/**
 * Real photo when `photos[key].src` is set in site.ts, otherwise a styled, labelled placeholder.
 * `parallax` makes the image drift on scroll. Inside a `group` (e.g. a card) the image zooms on hover.
 */
export function Photo({
  id,
  alt,
  className = "",
  priority = false,
  parallax = false,
}: {
  id: string;
  alt: string;
  className?: string;
  priority?: boolean;
  parallax?: boolean;
}) {
  const p = photos[id];
  const img = p?.src ? (
    <Image
      src={p.src}
      alt={alt}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 50vw, 100vw"
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
    />
  ) : null;
  return (
    <div className={`relative overflow-hidden bg-navy-800 ${className}`}>
      {img && parallax ? (
        <Parallax>{img}</Parallax>
      ) : img ? (
        img
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0 bg-linear-to-br from-navy-800 via-brand/70 to-navy-950">
          <div className="girih absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-linear-to-t from-navy-950/80 to-transparent p-4 pt-10 text-xs text-white/75" dir="ltr">
            <Icon name="image" className="size-4 shrink-0" />
            <span>Stock photo: {p?.hint ?? id}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`reveal max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`${eyebrowCls} ${light ? "text-gold-soft!" : ""} ${center ? "after:h-px after:w-8 after:bg-current" : ""}`}>{eyebrow}</p>}
      <h2 className={`mt-4 text-4xl sm:text-5xl ${displayCls} ${light ? "text-white" : "text-navy-900"}`}>{title}</h2>
      {subtitle && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-slate-300" : "text-muted"}`}>{subtitle}</p>}
    </div>
  );
}

/** Photo-topped service card. `large` spans two columns in the bento grid. */
export function ServiceCard({
  lang,
  slug,
  service,
  more,
  index,
  large = false,
}: {
  lang: Lang;
  slug: ServiceSlug;
  service: { title: string; short: string };
  more: string;
  index?: number;
  large?: boolean;
}) {
  return (
    <Link
      href={`/${lang}/services/${slug}/`}
      className={`reveal group relative flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line transition-shadow duration-300 hover:shadow-2xl hover:shadow-navy-900/10 ${large ? "lg:col-span-2 lg:flex-row" : ""}`}
    >
      <Photo id={slug} alt={service.title} className={`aspect-16/10 ${large ? "lg:aspect-auto lg:w-1/2" : ""}`} />
      <div className={`relative flex grow flex-col p-8 ${large ? "lg:w-1/2 lg:p-12" : ""}`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-soft">
            <Icon name={serviceIcons[slug]} className="size-6" />
          </span>
          {index !== undefined && <span className="font-display text-4xl text-sand-dark">0{index + 1}</span>}
        </div>
        <h3 className={`mt-6 text-2xl text-navy-900 ${large ? "lg:text-3xl" : ""} ${displayCls}`}>{service.title}</h3>
        <p className="mt-3 grow leading-relaxed text-muted">{service.short}</p>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-gold">
          {more}
          <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5" />
        </span>
      </div>
    </Link>
  );
}

export function CTA({ t }: { t: Dict }) {
  return (
    <section className="px-5 py-24 lg:px-8">
      <div className="reveal relative mx-auto grid max-w-7xl items-center gap-12 overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 sm:px-12 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-16">
        <div className="girih absolute inset-0" aria-hidden="true" />
        <div className="absolute -bottom-40 -start-20 size-96 rounded-full bg-gold-soft/15 blur-3xl" aria-hidden="true" />

        {/* Pitch */}
        <div className="relative">
          <h2 className={`text-4xl text-white sm:text-5xl ${displayCls}`}>{t.cta.title}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-300">{t.cta.subtitle}</p>
          <p className="mt-8 text-sm text-slate-400">
            {t.cta.emailAlt}{" "}
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(t.contact.emailSubject)}`}
              className="font-semibold text-gold-soft underline decoration-gold-soft/40 underline-offset-4 hover:decoration-gold-soft"
            >
              {site.email}
            </a>
          </p>
        </div>

        {/* Chat-style picker: each reply opens WhatsApp with that message prefilled. No JS. */}
        <div className="relative overflow-hidden rounded-3xl bg-paper shadow-2xl shadow-black/30">
          <div className="flex items-center gap-3 bg-white px-5 py-4 ring-1 ring-line">
            <span className="relative inline-flex size-11 items-center justify-center rounded-full bg-navy-900 text-gold-soft">
              <Icon name="shield" className="size-5" />
              <span className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full bg-[#25D366] ring-2 ring-white" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="font-bold text-navy-900">{t.cta.advisor}</p>
              <p className="text-sm text-muted">{t.cta.status}</p>
            </div>
            <Icon name="whatsapp" className="ms-auto size-6 text-[#25D366]" />
          </div>

          <div className="girih-dark space-y-3 px-5 py-6 sm:px-6">
            <p className="max-w-[85%] rounded-2xl rounded-ss-sm bg-white px-4 py-3 text-navy-900 shadow-sm">{t.cta.greeting}</p>
            <ul className="flex flex-col items-end gap-2 pt-2" aria-label={t.cta.whatsapp}>
              {t.cta.options.map((o) => (
                <li key={o.label}>
                  <a
                    href={waLink(o.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-2 rounded-2xl rounded-se-sm bg-[#d9fdd3] px-4 py-2.5 font-semibold text-navy-900 shadow-sm ring-1 ring-[#25D366]/20 transition-[background-color,box-shadow] hover:bg-[#c3f5bb] hover:shadow-md"
                  >
                    {o.label}
                    <Icon name="arrow" className="size-4 text-[#128c4a] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Structured data. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function WhatsAppFab({ label, message }: { label: string; message: string }) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 end-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
    >
      <Icon name="whatsapp" className="size-7" />
    </a>
  );
}

/** Inner-page hero. With `photo`, the image fills the background under a dark overlay. */
export function PageHero({ eyebrow, title, subtitle, photo }: { eyebrow: string; title: string; subtitle: string; photo?: string }) {
  return (
    <section className={`relative overflow-hidden bg-navy-900 px-5 lg:px-8 ${photo ? "flex min-h-[70svh] items-end" : ""}`}>
      {photo ? (
        <>
          <div className="absolute inset-0" aria-hidden="true">
            <Photo id={photo} alt="" priority parallax className="h-full" />
          </div>
          {/* black overlay: solid wash + heavier gradient behind the text side for legibility */}
          <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" aria-hidden="true" />
          <div className="absolute inset-0 bg-linear-to-r from-black/50 to-transparent rtl:bg-linear-to-l" aria-hidden="true" />
        </>
      ) : (
        <div className="girih absolute inset-0" aria-hidden="true" />
      )}
      <div className={`relative mx-auto w-full max-w-7xl ${photo ? "pt-40 pb-16 sm:pb-24" : "py-20 sm:py-24"}`}>
        <div className="max-w-3xl animate-rise">
          <p className={`${eyebrowCls} text-gold-soft!`}>{eyebrow}</p>
          <h1 className={`mt-5 text-5xl text-white sm:text-6xl lg:text-7xl ${displayCls}`}>{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
