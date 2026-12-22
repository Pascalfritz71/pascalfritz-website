import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";

export default async function NotFound() {
  const { locale, dict } = await getDictionary();
  return (
    <div className="mx-auto max-w-page px-5 pt-16 pb-28 sm:px-8">
      <h1 className="type-display">{dict.notFound.title}</h1>
      <Link href={`/${locale}`} className="btn mt-8">
        {dict.notFound.back}
      </Link>
    </div>
  );
}
