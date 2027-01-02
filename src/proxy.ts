// Sends visitors without a language in the URL to the English version:
// /            -> /en
// /contact     -> /en/contact
import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  // 308 = permanent: otherwise Google keeps the address without a language as the main one
  return NextResponse.redirect(request.nextUrl, 308);
}

export const config = {
  // Skip Next.js internals and files with an extension (images, models, favicon)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
