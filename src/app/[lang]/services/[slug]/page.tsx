import type { Metadata } from "next";
import { breadcrumbLd, getDict, pageMeta, serviceSlugs, type Lang, type ServiceSlug } from "@/i18n";
import { site } from "@/site";
import { Icon } from "@/components/Icon";
import { CTA, JsonLd, PageHero, SectionHeading, ServiceCard, eyebrowCls } from "@/components/ui";

export const dynamicParams = false;
export const generateStaticParams = () => serviceSlugs.map((slug) => ({ slug }));

type Props = PageProps<"/[lang]/services/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Lang; slug: ServiceSlug };
  const seo = getDict(lang).seo.services[slug];
  return pageMeta(lang, `/services/${slug}/`, seo.title, seo.description);
}

export default async function ServicePage({ params }: Props) {
  const { lang, slug } = (await params) as { lang: Lang; slug: ServiceSlug };
  const t = getDict(lang);
  const s = t.services[slug];
  const p = t.servicePage;
  const seo = t.seo.services[slug];
  const url = `${site.url}/${lang}/services/${slug}/`;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: seo.title,
      serviceType: s.title,
      description: seo.description,
      url,
      areaServed: { "@type": "Country", name: "Saudi Arabia" },
      provider: { "@type": "ProfessionalService", name: site.name, url: `${site.url}/${lang}/` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: s.title,
        itemListElement: s.offerings.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.title, description: o.desc } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    breadcrumbLd(lang, [[s.title, `/services/${slug}/`]]),
  ];

  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={seo.title} title={s.title} subtitle={s.short} photo={slug} />

      {/* Intro + offerings */}
      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className={eyebrowCls}>{p.offeringsTitle}</p>
            <p className="mt-5 text-lg leading-relaxed text-navy-700">{s.intro}</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {s.offerings.map((o) => (
              <li key={o.title} className="reveal rounded-2xl border border-line bg-white p-7">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <Icon name="check" className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy-900">{o.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{o.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="bg-sand px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={p.processTitle} />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.process.map((step, i) => (
              <li key={step.title} className="border-s-2 border-gold/40 ps-6">
                <span className="text-sm font-bold text-gold" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-navy-900">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ: native <details>, no JS */}
      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading center title={p.faqTitle} />
          <div className="mt-12 divide-y divide-line rounded-2xl border border-line bg-white">
            {s.faqs.map((f) => (
              <details key={f.q} className="group px-6 py-5 sm:px-8">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Icon name="plus" className="size-5 shrink-0 text-gold transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="bg-sand px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-navy-900">{p.otherServices}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {serviceSlugs
              .filter((x) => x !== slug)
              .map((x) => (
                <ServiceCard key={x} lang={lang} slug={x} service={t.services[x]} more={t.servicesSection.learnMore} />
              ))}
          </div>
        </div>
      </section>

      <CTA t={t} />
    </>
  );
}
