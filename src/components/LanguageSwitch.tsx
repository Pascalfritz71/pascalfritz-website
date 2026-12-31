"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

const names: Record<Locale, string> = { en: "English", de: "Deutsch", fr: "Français" };

function Flag({ locale }: { locale: Locale }) {
  return (
    <svg aria-hidden viewBox="0 0 24 16" className="block h-full w-full" preserveAspectRatio="none">
      {locale === "de" && (
        <>
          <path d="M0 0H24V6H0Z" fill="#1a1a1a" />
          <path d="M0 5.33H24V11H0Z" fill="#d00" />
          <path d="M0 10.67H24V16H0Z" fill="#ffce00" />
        </>
      )}
      {locale === "fr" && (
        <>
          <path d="M0 0H8.5V16H0Z" fill="#002395" />
          <path d="M8 0H16V16H8Z" fill="#fff" />
          <path d="M16 0H24V16H16Z" fill="#ed2939" />
        </>
      )}
      {locale === "en" && (
        <>
          <path d="M0 0H24V16H0Z" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#fff" strokeWidth="3.2" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#c8102e" strokeWidth="1.2" />
          <path d="M12 0V16M0 8H24" stroke="#fff" strokeWidth="5.4" />
          <path d="M12 0V16M0 8H24" stroke="#c8102e" strokeWidth="3.2" />
        </>
      )}
    </svg>
  );
}

/** One flag per language, linking to the same page: /en/contact <-> /de/contact <-> /fr/contact */
export function LanguageSwitch({ label }: { label: string }) {
  const [, current, ...rest] = usePathname().split("/");
  return (
    <ul aria-label={label} className="flex items-center gap-1 sm:gap-1.5">
      {locales.map((l) => (
        <li key={l}>
          <Link
            href={["", l, ...rest].join("/")}
            hrefLang={l}
            lang={l}
            title={names[l]}
            aria-label={names[l]}
            aria-current={l === current ? "true" : undefined}
            className="group flex p-1"
          >
            <span
              className={`block h-4 w-6 overflow-hidden rounded-[3px] transition-opacity ${
                l === current ? "ring-2 ring-fg ring-offset-2 ring-offset-night" : "opacity-55 group-hover:opacity-100"
              }`}
            >
              <Flag locale={l} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
