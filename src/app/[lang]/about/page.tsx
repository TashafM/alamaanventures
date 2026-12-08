import type { Metadata } from "next";
import { breadcrumbLd, getDict, pageMeta, type Lang } from "@/i18n";
import { Icon } from "@/components/Icon";
import { CTA, JsonLd, PageHero, Photo, SectionHeading, displayCls, eyebrowCls } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);
  return pageMeta(lang, "/about/", t.seo.about.title, t.seo.about.description);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);
  const a = t.about;

  return (
    <>
      <JsonLd data={breadcrumbLd(lang, [[t.nav.about, "/about/"]])} />
      <PageHero eyebrow={t.nav.about} title={a.title} subtitle={a.subtitle} photo="about" />

      {/* The name + story */}
      <section className="px-5 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          {/* Dictionary-entry card */}
          <figure className="reveal relative self-start overflow-hidden rounded-3xl bg-sand p-10 sm:p-12">
            <div className="girih-dark absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <p className={eyebrowCls}>{a.nameLabel}</p>
              <p lang="ar" dir="rtl" className="mt-6 font-(family-name:--font-naskh) text-8xl leading-[1.3] font-bold text-navy-900 sm:text-9xl">
                {a.nameWord}
              </p>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3 text-muted">
                <span dir="ltr" className="text-xl italic">
                  {a.nameTranslit}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-sm">{a.nameType}</span>
              </p>
              <div className="my-6 h-px bg-navy-900/15" />
              <figcaption className="text-2xl font-semibold text-navy-900">{a.nameMeaning}</figcaption>
            </div>
          </figure>

          <div className="reveal">
            <h2 className={`text-4xl text-navy-900 sm:text-5xl ${displayCls}`}>{a.storyTitle}</h2>
            <p className="mt-8 text-xl leading-relaxed text-navy-900">{a.story[0]}</p>
            {a.story.slice(1).map((p) => (
              <p key={p} className="mt-6 text-lg leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* At a glance: fact sheet */}
      <section className="bg-sand px-5 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Photo id="office" alt={a.glanceTitle} parallax className="reveal aspect-4/5 rounded-[2rem] sm:aspect-4/3 lg:aspect-4/5" />
          <div className="reveal">
            <h2 className={`text-4xl text-navy-900 sm:text-5xl ${displayCls}`}>{a.glanceTitle}</h2>
            <dl className="mt-10 divide-y divide-navy-900/10 border-y border-navy-900/10">
              {a.glance.map((g) => (
                <div key={g.label} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="text-sm font-semibold text-muted">{g.label}</dt>
                  <dd className="font-semibold text-navy-900">{g.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="relative overflow-hidden bg-navy-900 px-5 py-24 sm:py-32 lg:px-8">
        <div className="girih absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-0">
          {[
            { label: a.missionTitle, body: a.mission },
            { label: a.visionTitle, body: a.vision },
          ].map((x, i) => (
            <div key={x.label} className={`reveal ${i === 0 ? "lg:pe-16" : "lg:border-s lg:border-white/15 lg:ps-16"}`}>
              <h2 className={`${eyebrowCls} text-gold-soft!`}>{x.label}</h2>
              <p className={`mt-6 text-3xl leading-snug text-white sm:text-4xl ${displayCls}`}>{x.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Principles: editorial numbered list */}
      <section className="px-5 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={`reveal text-4xl text-navy-900 sm:text-5xl lg:text-7xl lg:leading-[1.02] lg:font-bold ${displayCls}`}>{a.valuesTitle}</h2>
          </div>
          <ol className="border-t border-navy-900/10">
            {a.values.map((v, i) => (
              <li key={v.title} className="reveal grid gap-4 border-b border-navy-900/10 py-10 sm:grid-cols-[5rem_1fr]">
                <span className="text-4xl font-semibold text-gold" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold text-navy-900">{v.title}</h3>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{v.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership: two profile cards, portrait placeholder until real photos arrive */}
      <section className="bg-sand px-5 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={a.teamTitle} subtitle={a.teamSubtitle} />
          <ul className="mt-14 grid gap-8 lg:grid-cols-2">
            {a.team.map((m) => (
              <li key={m.role} className="reveal overflow-hidden rounded-[2rem] bg-white ring-1 ring-line sm:flex">
                {/* Portrait placeholder */}
                <div
                  role="img"
                  aria-label={m.name}
                  className="relative flex aspect-4/5 items-end justify-center overflow-hidden bg-navy-900 sm:w-[42%] sm:shrink-0"
                >
                  <div className="girih absolute inset-0" aria-hidden="true" />
                  <Icon name="user" className="relative size-40 translate-y-6 text-white/10" />
                </div>

                <div className="flex grow flex-col p-8 sm:p-10">
                  <p className="text-sm font-semibold text-gold">{m.role}</p>
                  <h3 className={`mt-3 text-3xl text-navy-900 ${displayCls}`}>{m.name}</h3>
                  <div className="my-6 h-px w-12 bg-gold/50" />
                  <p className="grow leading-relaxed text-muted">{m.bio}</p>
                  {m.linkedin && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} on LinkedIn`}
                      className="mt-8 inline-flex size-11 items-center justify-center self-start rounded-full ring-1 ring-line text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
                    >
                      <Icon name="linkedin" className="size-5" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Vision 2030 */}
      <section className="px-5 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <p className={eyebrowCls}>{a.v2030Label}</p>
            <h2 className={`mt-4 text-4xl text-navy-900 sm:text-5xl ${displayCls}`}>{a.v2030Title}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{a.v2030Body}</p>
          </div>
          <ul className="reveal flex flex-wrap gap-3">
            {a.sectors.map((s) => (
              <li key={s} className="rounded-full bg-white px-5 py-3 font-semibold text-navy-900 ring-1 ring-line">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA t={t} />
    </>
  );
}
