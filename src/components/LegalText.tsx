import type { L, Locale } from "@/i18n/config";

export function LegalText({
  page,
  locale,
}: {
  page: { title: L; sections: { title: L; body: L[] }[] };
  locale: Locale;
}) {
  return (
    <div className="mx-auto max-w-page px-5 pt-10 pb-24 sm:px-8 lg:pt-14">
      <h1 className="type-display">{page.title[locale]}</h1>
      <div className="prose-width mt-10 space-y-8">
        {page.sections.map((s) => (
          <section key={s.title.en}>
            <h2 className="type-h3">{s.title[locale]}</h2>
            <div className="mt-2 space-y-1 text-fg-soft">
              {s.body.map((line) => (
                <p key={line.en}>{line[locale]}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
