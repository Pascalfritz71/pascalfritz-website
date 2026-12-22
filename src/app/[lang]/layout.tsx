import type { Metadata } from "next";
import localFont from "next/font/local";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/content/site";
import { owner } from "@/content/portfolio";
import "../globals.css";

// Archivo as a variable font: weight 100–900 and width 62–125 %, upright and italic
const archivo = localFont({
  src: [
    { path: "../../fonts/archivo-wdth.woff2", style: "normal" },
    { path: "../../fonts/archivo-wdth-italic.woff2", style: "italic" },
  ],
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { dict, locale } = await getDictionary();
  return {
    title: { default: dict.meta.title, template: `%s | ${dict.meta.title}` },
    description: dict.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    metadataBase: new URL(site.url),
    openGraph: {
      type: "website",
      locale,
      siteName: owner.name,
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
  };
}

export default async function RootLayout({ children, modal }: LayoutProps<"/[lang]">) {
  const { locale, dict } = await getDictionary();

  return (
    <html lang={locale} className={archivo.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-night"
        >
          {dict.nav.skip}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main id="main" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} />
        {/* Assembly popup when a tile or a number in the 3D viewer was clicked */}
        {modal}
      </body>
    </html>
  );
}
