import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { owner } from "@/content/portfolio";
import { LanguageSwitch } from "./LanguageSwitch";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const base = `/${locale}`;
  return (
    // Stays at the top while scrolling; the page shows through slightly blurred
    <header className="sticky top-0 z-40 bg-night/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Link href={base} className="text-[1.125rem] leading-none font-[820] uppercase [font-stretch:112%]">
          {owner.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 sm:gap-7">
          <ul className="hidden items-center gap-7 md:flex">
            <li><Link href={`${base}#projekte`} className="type-label transition-colors hover:!text-fg">{dict.nav.projects}</Link></li>
            <li><Link href={`${base}#ueber-mich`} className="type-label transition-colors hover:!text-fg">{dict.nav.about}</Link></li>
            <li><Link href={`${base}/contact`} className="type-label transition-colors hover:!text-fg">{dict.nav.contact}</Link></li>
          </ul>
          <LanguageSwitch label={dict.nav.switchTo} ariaLabel={dict.nav.switchLabel} />
          {owner.cv ? (
            <a href={owner.cv} className="rounded-md bg-fg px-3.5 py-2 text-label font-[760] tracking-[0.04em] text-night uppercase">
              {dict.nav.cv}
            </a>
          ) : (
            <Link href={`${base}/contact`} className="rounded-md bg-fg px-3.5 py-2 text-label font-[760] tracking-[0.04em] text-night uppercase md:hidden">
              {dict.nav.contact}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
