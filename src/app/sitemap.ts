import type { MetadataRoute } from "next";
import { langs, serviceSlugs } from "@/i18n";
import { site } from "@/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about/", "/contact/", ...serviceSlugs.map((s) => `/services/${s}/`)];
  const lastModified = new Date(); // build time: every deploy republishes every page
  return paths.flatMap((p) =>
    langs.map((lang) => ({
      url: `${site.url}/${lang}${p}`,
      lastModified,
      alternates: { languages: Object.fromEntries(langs.map((l) => [l, `${site.url}/${l}${p}`])) },
    })),
  );
}
