import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { privacy } from "@/content/legal";
import { LegalText } from "@/components/LegalText";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: privacy.title[locale], robots: { index: false } };
}

export default async function PrivacyPage() {
  return <LegalText page={privacy} locale={await getLocale()} />;
}
