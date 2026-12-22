import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { components, getComponent } from "@/content/components";
import { ComponentDetail } from "@/components/ComponentDetail";

// One assembly of the kart: /en/projects/ekart/frame

export async function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/ekart/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getComponent(slug);
  if (!c) return {};
  const { locale } = await getDictionary();
  return { title: `${c.name[locale]} | E-Kart`, description: c.plain[locale] };
}

export default async function ComponentPage({ params }: PageProps<"/[lang]/projects/ekart/[slug]">) {
  const { slug } = await params;
  const c = getComponent(slug);
  if (!c) notFound();
  const { locale, dict } = await getDictionary();
  return <ComponentDetail c={c} locale={locale} dict={dict} />;
}
