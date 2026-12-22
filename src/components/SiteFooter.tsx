import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { owner } from "@/content/portfolio";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer>
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-5 py-8 text-small text-fg-soft sm:px-8">
        <p>© 2026 {owner.name}</p>
        <ul className="flex flex-wrap gap-6 type-label">
          {owner.linkedin && (
            <li>
              <a href={owner.linkedin} className="hover:!text-fg" rel="me">LinkedIn</a>
            </li>
          )}
          <li>
            <Link href={`/${locale}/contact`} className="hover:!text-fg">{dict.nav.contact}</Link>
          </li>
          <li>
            <Link href={`/${locale}/privacy`} className="hover:!text-fg">{dict.footer.privacy}</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
