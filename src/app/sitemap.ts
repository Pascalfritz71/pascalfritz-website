import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { site } from "@/content/site";
import { indexedPaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexedPaths.flatMap((path) =>
    locales.map((l) => ({
      url: `${site.url}/${l}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${site.url}/${x}${path}`])) },
    })),
  );
}
