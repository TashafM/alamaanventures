import Link from "next/link";
import type { Metadata } from "next";
import { getDict, isLang, pageMeta, serviceSlugs, type Lang } from "@/i18n";
import { waLink } from "@/site";
import { Icon, type IconName } from "@/components/Icon";
import { CountUp } from "@/components/motion";
import { CTA, Photo, SectionHeading, ServiceCard, displayCls, eyebrowCls } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const t = getDict(lang as Lang);
  return { ...pageMeta(lang as Lang, "", t.seo.home.title, t.seo.home.description), title: { absolute: t.seo.home.title } };
}

const whyIcons: IconName[] = ["shield", "users", "receipt", "languages"];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) return null;
  const t = getDict(lang);

  return (
    <>
      {/* Hero: full-bleed photo under a black overlay. Exactly one screen tall; content centred below the header. */}
      <section className="relative flex h-svh min-h-[560px] items-center overflow-hidden bg-navy-950 px-5 lg:px-8">
        <div className="absolute inset-0" aria-hidden="true">
          <Photo id="hero" alt="" priority parallax className="h-full" />
        </div>
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/20 to-transparent rtl:bg-linear-to-l" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-7xl pt-18">
          <div className="max-w-3xl">
            <p className={`${eyebrowCls} text-gold-soft! animate-rise`}>{t.hero.eyebrow}</p>
            <h1 className={`mt-6 text-4xl leading-[1.08] text-white animate-rise [animation-delay:80ms] sm:text-5xl lg:text-6xl ${displayCls}`}>
              {t.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 animate-rise [animation-delay:160ms]">{t.hero.subtitle}</p>

            <div className="mt-10 flex flex-col gap-3 animate-rise [animation-delay:240ms] sm:flex-row">
              <a
                href={waLink(t.contact.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-gold-soft px-8 font-bold text-navy-950 transition-colors hover:bg-white"
              >
                {t.hero.primary}
              </a>
              <Link
                href="#services"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/30 px-8 font-bold text-white transition-colors hover:bg-white/10"
              >
                {t.hero.secondary}
                <Icon name="arrow" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-navy-900 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 lg:flex-row lg:gap-10 lg:px-8">
          <p className="shrink-0 px-5 text-sm font-semibold text-gold-soft lg:px-0">{t.trust.title}</p>

          {/* Marquee: list rendered twice, track slides by exactly one copy (-50%) and loops.
              Track is forced LTR so the loop math is the same in Arabic. Pauses on hover; off for reduced motion. */}
          <div className="w-full overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div dir="ltr" className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center gap-12 pe-12">
                  {t.trust.items.map((x) => (
                    <li key={x} className="flex items-center gap-12 text-lg font-semibold whitespace-nowrap text-white/85">
                      {x}
                      <span className="size-1.5 rotate-45 bg-gold-soft" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services bento */}
      <section id="services" className="scroll-mt-20 px-5 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={t.servicesSection.eyebrow} title={t.servicesSection.title} />
            <p className="reveal max-w-md text-lg leading-relaxed text-muted">{t.servicesSection.subtitle}</p>
          </div>
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {serviceSlugs.map((s, i) => (
              <ServiceCard key={s} lang={lang} slug={s} index={i} large={i === 0} service={t.services[s]} more={t.servicesSection.learnMore} />
            ))}
          </div>
        </div>
      </section>

      {/* Why us + stats, dark */}
      <section className="relative overflow-hidden bg-navy-900 px-5 py-24 sm:py-32 lg:px-8">
        <div className="girih absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="reveal relative">
            <Photo id="why" alt={t.why.title} parallax className="aspect-4/5 rounded-[2rem] sm:aspect-4/3 lg:aspect-4/5" />
            <dl className="absolute inset-x-4 -bottom-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-2xl sm:inset-x-8">
              {t.stats.map((s) => (
                <div key={s.label} className="bg-white p-5 sm:p-6">
                  <dt className="text-sm text-muted">{s.label}</dt>
                  <dd className="mt-1 font-display text-3xl font-semibold text-navy-900 sm:text-4xl" dir="ltr">
                    <CountUp value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="pt-8 lg:pt-0">
            <SectionHeading light eyebrow={t.why.eyebrow} title={t.why.title} />
            <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {t.why.items.map((item, i) => (
                <div key={item.title} className="reveal">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold-soft/15 text-gold-soft ring-1 ring-gold-soft/30">
                    <Icon name={whyIcons[i]} className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-300">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How we work: the real formation route, minimal */}
      <section className="bg-sand px-5 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading center eyebrow={t.process.eyebrow} title={t.process.title} />

          {/* rail behind the nodes: vertical on mobile, horizontal on desktop */}
          <ol className="relative mt-16 grid gap-10 before:absolute before:start-6 before:top-6 before:bottom-6 before:w-px before:bg-gold/35 lg:grid-cols-5 lg:gap-6 lg:before:inset-x-[10%] lg:before:top-6 lg:before:bottom-auto lg:before:h-px lg:before:w-auto">
            {t.process.steps.map((s, i) => (
              <li key={s.title} className="reveal relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-lg font-semibold text-gold shadow-sm ring-1 ring-gold/30">
                  {i + 1}
                </span>
                <div className="pt-2.5 lg:pt-0">
                  <h3 className="text-lg font-semibold text-navy-900 lg:mt-6">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{s.tags.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="reveal mt-14 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 py-2.5 ps-3 pe-5 font-semibold text-white">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-gold-soft text-navy-950">
                <Icon name="check" className="size-4" />
              </span>
              {t.process.finish}
            </span>
          </p>
        </div>
      </section>

      <CTA t={t} />
    </>
  );
}
