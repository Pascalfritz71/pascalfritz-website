"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

/** Links to the same page in the other language: /en/contact <-> /de/contact */
export function LanguageSwitch({ label, ariaLabel }: { label: string; ariaLabel: string }) {
  const pathname = usePathname();
  const [, current, ...rest] = pathname.split("/");
  const other: Locale = locales.find((l) => l !== current) ?? locales[0];
  const href = ["", other, ...rest].join("/");

  return (
    <Link href={href} hrefLang={other} lang={other} aria-label={ariaLabel} className="type-label transition-colors hover:!text-fg">
      {label}
    </Link>
  );
}
