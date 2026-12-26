import { alternates } from "@/lib/seo";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { ContactForm } from "@/components/ContactForm";
import { owner } from "@/content/portfolio";
import { Stripes } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  return { title: dict.contact.title, description: dict.contact.intro, alternates: alternates(locale, "/contact") };
}

export default async function ContactPage() {
  const { locale, dict } = await getDictionary();

  return (
    <div className="stage -mt-16 overflow-hidden pt-16 pb-24">
      <div className="mx-auto grid max-w-page gap-10 px-5 pt-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-16">
        <div className="lg:col-span-5">
          <h1 className="type-display">{dict.contact.title}</h1>
          <p className="mt-5 max-w-[36ch] text-lead text-fg-soft">{dict.contact.intro}</p>
          <p className="mt-6">
            <a href={`mailto:${owner.email}`} className="link">{owner.email}</a>
          </p>
          {owner.linkedin && (
            <p className="mt-2">
              <a href={owner.linkedin} className="link" rel="me">
                {dict.contact.linkedin}
              </a>
            </p>
          )}
          <Stripes width={300} bar={24} className="mt-14 ml-6 max-lg:hidden" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-stage bg-white/40 p-6 sm:p-8">
            <ContactForm t={dict.contact} privacyHref={`/${locale}/privacy`} />
          </div>
        </div>
      </div>
    </div>
  );
}
