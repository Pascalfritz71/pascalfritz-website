"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Header link that marks the page you are on */
export function NavLink({
  href,
  exact = false,
  children,
}: {
  href: string;
  exact?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = exact ? pathname === href : pathname.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`link ${active ? "font-[620] text-cad decoration-cad" : ""}`}
    >
      {children}
    </Link>
  );
}
