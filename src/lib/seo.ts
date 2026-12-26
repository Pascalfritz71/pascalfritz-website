// Address of a page in every language, for search engines.
import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { components } from "@/content/components";
import { projects } from "@/content/projects";

/** `path` without the language, e.g. "/projects/ekart"; "" is the home page */
export const alternates = (locale: Locale, path: string): NonNullable<Metadata["alternates"]> => ({
  canonical: `/${locale}${path}`,
  languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/${defaultLocale}${path}` },
});

/** Every page that should be found in a search */
export const indexedPaths = [
  "",
  "/projects/ekart",
  ...components.map((c) => `/projects/ekart/${c.slug}`),
  ...projects.filter((p) => p.page).map((p) => `/projects/${p.slug}`),
  "/contact",
];
