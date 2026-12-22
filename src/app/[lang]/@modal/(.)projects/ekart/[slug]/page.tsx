import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { components, getComponent } from "@/content/components";
import { ComponentDetail } from "@/components/ComponentDetail";

// A click on a tile or on a number in the 3D viewer lands here: the assembly as a popup
// over the kart page. A reload or a shared link shows the full page instead.

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getComponent(slug);
  if (!c) return {};
  const { locale } = await getDictionary();
  return { title: `${c.name[locale]} | E-Kart`, description: c.plain[locale] };
}

export default async function ComponentPopup({ params }: Props) {
  const { slug } = await params;
  const c = getComponent(slug);
  if (!c) notFound();
  const { locale, dict } = await getDictionary();
  return <ComponentDetail c={c} locale={locale} dict={dict} inModal />;
}
