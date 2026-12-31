// Languages of the site. English is the default, German and French come via the flags in the header.
// To add a language: add it here, in dictionaries.ts and in every `L` text.
export const locales = ["en", "de", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A text in every language of the site. */
export type L = Record<Locale, string>;

/** Pick the text for one language. */
export const t = (text: L, lang: Locale) => text[lang];
