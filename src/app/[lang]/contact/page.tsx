import type { Metadata } from "next";
import { breadcrumbLd, getDict, pageMeta, type Lang } from "@/i18n";
import { site, waLink } from "@/site";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd, PageHero, Photo, displayCls, eyebrowCls } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);
  return pageMeta(lang, "/contact/", t.seo.contact.title, t.seo.contact.description);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const lang = (await params).lang as Lang;
  const c = getDict(lang).contact;
  const nav = getDict(lang).nav;

  const channels: { icon: IconName; label: string; desc: string; value: string; href: string; external?: boolean; ltr?: boolean; badge?: string }[] = [
    { icon: "whatsapp", label: c.whatsappLabel, desc: c.whatsappDesc, value: c.whatsappValue, href: waLink(c.waMessage), external: true, badge: c.fastest },
    { icon: "phone", label: c.phoneLabel, desc: c.phoneDesc, value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}`, ltr: true },
    { icon: "mail", label: c.emailLabel, desc: c.emailDesc, value: site.email, href: `mailto:${site.email}?subject=${encodeURIComponent(c.emailSubject)}`, ltr: true },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(lang, [[nav.contact, "/contact/"]])} />
      <PageHero eyebrow={nav.contact} title={c.title} subtitle={c.subtitle} photo="contact" />

      {/* Channels, next steps alongside */}
      <section className="relative overflow-hidden bg-sand px-5 lg:px-8">
        <div className="girih-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-14 py-20 sm:py-28 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="reveal">
            <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
              {channels.map((ch) => (
                <li key={ch.label}>
                  <a
                    href={ch.href}
                    {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-5 py-6 transition-colors"
                  >
                    <span
                      className={`inline-flex size-14 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 ${ch.icon === "whatsapp" ? "bg-[#25D366] text-white" : "bg-navy-900 text-gold-soft"}`}
                    >
                      <Icon name={ch.icon} className="size-6" />
                    </span>
                    <span className="min-w-0 grow">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-lg font-semibold text-navy-900">{ch.label}</span>
                        {ch.badge && (
                          <span className="rounded-full bg-[#25D366]/15 px-2.5 py-0.5 text-xs font-bold text-[#0f7a3d]">{ch.badge}</span>
                        )}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">{ch.desc}</span>
                      <span dir={ch.ltr ? "ltr" : undefined} className="mt-1 block font-semibold break-all text-gold sm:hidden">
                        {ch.value}
                      </span>
                    </span>
                    <span dir={ch.ltr ? "ltr" : undefined} className="hidden font-semibold text-navy-900 sm:block">
                      {ch.value}
                    </span>
                    <Icon
                      name="arrow"
                      className="size-5 shrink-0 text-gold transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* What happens next */}
          <aside className="reveal self-start rounded-[2rem] bg-navy-900 p-8 text-white shadow-2xl shadow-navy-900/20 sm:p-10">
            <h2 className={`${eyebrowCls} text-gold-soft!`}>{c.nextLabel}</h2>
            <ol className="mt-8">
              {c.next.map((s, i) => (
                <li key={s.title} className="relative flex gap-5 pb-9 last:pb-0">
                  {/* connector line */}
                  {i < c.next.length - 1 && <span className="absolute start-5 top-12 bottom-1 w-px bg-white/15" aria-hidden="true" />}
                  <span className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-soft font-bold text-navy-950">
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-300">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* Prep checklist + office */}
      <section className="px-5 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-2">
          <div className="reveal flex flex-col rounded-[2rem] bg-white p-8 ring-1 ring-line sm:p-12 lg:sticky lg:top-28">
            <h2 className={`text-3xl text-navy-900 sm:text-4xl ${displayCls}`}>{c.prepTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{c.prepIntro}</p>
            <ul className="mt-8 space-y-4">
              {c.prep.map((p) => (
                <li key={p} className="flex gap-4">
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <Icon name="check" className="size-4" />
                  </span>
                  <span className="text-navy-900">{p}</span>
                </li>
              ))}
            </ul>
            <a
              href={waLink(c.prepMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-13 items-center justify-center gap-2 self-start rounded-full bg-navy-900 px-7 font-bold text-white transition-colors hover:bg-brand"
            >
              <Icon name="whatsapp" className="size-5" />
              {c.prepButton}
            </a>
          </div>

          <div className="reveal overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
            <Photo id="office" alt={c.officeTitle} className="aspect-16/9" />
            <div className="p-8 sm:p-12">
              <p className={eyebrowCls}>{c.officeLabel}</p>
              <h2 className={`mt-3 text-3xl text-navy-900 ${displayCls}`}>{c.officeTitle}</h2>
              <p className="mt-4 flex gap-3 text-lg text-navy-900">
                <Icon name="pin" className="mt-1 size-5 shrink-0 text-gold" />
                {lang === "ar" ? site.addressAr : site.addressEn}
              </p>

              <h3 className="mt-8 text-sm font-semibold text-muted">{c.hoursTitle}</h3>
              <dl className="mt-3 divide-y divide-line border-y border-line">
                {c.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4 py-3">
                    <dt className="text-navy-900">{h.day}</dt>
                    <dd className="font-semibold text-navy-900">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-muted">{c.appointment}</p>

              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-navy-900/20 px-6 font-bold text-navy-900 transition-colors hover:border-navy-900"
              >
                {c.map}
                <Icon name="arrow" className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
