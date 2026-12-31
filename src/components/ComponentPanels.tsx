// The two halves of a component page: how it was designed and how it was built.
import type React from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { KartComponent } from "@/content/components";
import { Drawing } from "./Drawing";
import { Figure } from "./Figure";
import { GlossaryText } from "./GlossaryText";

const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat({ en: "en-GB", de: "de-DE", fr: "fr-FR" }[locale], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));

function SectionHeading({ title, tone, numbered = true }: { title: string; tone: "cad" | "build"; numbered?: boolean }) {
  return (
    <div>
      {numbered && <p className="type-label mb-3 !text-cad">{tone === "cad" ? "02" : "01"}</p>}
      <h2 className="type-h2">{title}</h2>
    </div>
  );
}

function Figures({ figures, locale, dict }: { figures: KartComponent["concept"]["figures"]; locale: Locale; dict: Dictionary }) {
  if (figures.length === 0) return null;
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {figures.map((f) =>
        f.wide ? (
          <div key={f.caption.en} className="sm:col-span-2 lg:col-span-3">
            <Figure
              src={f.srcByLang?.[locale] ?? f.src}
              caption={f.caption[locale]}
              pendingLabel={dict.component.photoPending}
              aspect="aspect-[45/28]"
              sizes="(min-width: 1024px) 1200px, 100vw"
            />
          </div>
        ) : (
          <Figure key={f.caption.en} src={f.srcByLang?.[locale] ?? f.src} caption={f.caption[locale]} pendingLabel={dict.component.photoPending} />
        ),
      )}
    </div>
  );
}

/** Specs and the skills the component needed */
function PartAside({ c, locale, dict }: { c: KartComponent; locale: Locale; dict: Dictionary }) {
  return (
    <aside className="space-y-8">
      <dl className="overflow-hidden rounded-card bg-panel">
        {c.specs.map((s) => (
          <div key={s.label.en} className="border-b border-line px-3 py-2.5 last:border-b-0">
            <dt className="type-label">{s.label[locale]}</dt>
            <dd className="mt-0.5 text-small font-[540]">{s.value[locale]}</dd>
          </div>
        ))}
      </dl>
      <div>
        <h3 className="type-label">{dict.component.skills}</h3>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {c.skills.map((s) => (
            <li key={s.en} className="rounded-full border border-line-strong px-3 py-1 text-label">
              {s[locale]}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

/** The one picture that explains the part, large, with the specs beside it */
export function LeadSection({ c, locale, dict }: { c: KartComponent; locale: Locale; dict: Dictionary }) {
  if (!c.lead) return null;
  return (
    <section aria-labelledby="lead">
      <h2 id="lead" className="type-h2">{c.lead.title[locale]}</h2>
      <p className="prose-width mt-3 text-fg-soft"><GlossaryText text={c.lead.body[locale]} locale={locale} /></p>
      <div className="mt-8 grid gap-10 xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-12">
        <div>
          {c.lead.figures?.map((f) => (
            <Figure key={f.caption.en} src={f.srcByLang?.[locale] ?? f.src} caption={f.caption[locale]} pendingLabel={dict.component.photoPending} aspect={f.aspect} hideCaption sizes="(min-width: 1024px) 860px, 100vw" />
          ))}
        </div>
        <PartAside c={c} locale={locale} dict={dict} />
      </div>
    </section>
  );
}

/** Design: where the part sits, the decisions behind it, drawings, specs */
export function DesignSection({ c, locale, dict, numbered = true, children }: { c: KartComponent; locale: Locale; dict: Dictionary; numbered?: boolean; children?: React.ReactNode }) {
  const main = c.designImage;
  return (
    <section aria-labelledby="design">
      <div id="design" className="scroll-mt-6">
        <SectionHeading title={dict.components.design} tone="cad" numbered={numbered} />
      </div>
      <div className="mt-8 grid gap-10 xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-12">
        <div>
          {children}
          {main && (
            <div className="mb-8 max-w-3xl">
              <Figure src={main.srcByLang?.[locale] ?? main.src} caption={main.caption[locale]} pendingLabel={dict.component.photoPending} aspect="aspect-[16/9]" sizes="(min-width: 1024px) 768px, 100vw" />
            </div>
          )}
          <div className="space-y-10">
            {!children && c.concept.decisions.map((d) => (
              <section
                key={d.title.en}
                className={`border-t border-line-strong pt-5 ${
                  !d.figures ? "prose-width" : d.figures.length > 1 ? "grid gap-6" : "grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10"
                }`}
              >
                <div className={d.figures && d.figures.length > 1 ? "prose-width" : ""}>
                  <h3 className="type-h3">{d.title[locale]}</h3>
                  <p className="mt-1.5 text-fg-soft"><GlossaryText text={d.body[locale]} locale={locale} /></p>
                </div>
                {d.figures && (
                  <div className={`grid gap-4 ${d.figures.length > 1 ? "sm:grid-cols-2" : d.figures[0].aspect === "aspect-[5/6]" ? "max-w-sm" : ""}`}>
                    {d.figures.map((f) => f.drawing ? (
                      <Drawing key={f.caption.en} name={f.drawing} locale={locale} alt={f.caption[locale]} />
                    ) : (
                      <Figure
                        key={f.caption.en}
                        src={f.srcByLang?.[locale] ?? f.src}
                        caption={f.caption[locale]}
                        pendingLabel={dict.component.photoPending}
                        aspect={f.aspect ?? "aspect-[4/3]"}
                        hideCaption={!!f.srcByLang}
                        sizes={(d.figures?.length ?? 0) > 1 ? "(min-width: 1024px) 480px, 50vw" : "(min-width: 1024px) 560px, 100vw"}
                      />
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
        <PartAside c={c} locale={locale} dict={dict} />
      </div>
      <Figures figures={children ? [] : c.concept.figures} locale={locale} dict={dict} />
    </section>
  );
}

/** Build: the fabrication steps in order, with photos */
export function BuildSection({ c, locale, dict, numbered = true }: { c: KartComponent; locale: Locale; dict: Dictionary; numbered?: boolean }) {
  return (
    <section aria-labelledby="build">
      <div id="build" className="scroll-mt-6">
        <SectionHeading title={dict.components.build} tone="build" numbered={numbered} />
      </div>
      <ol className="relative mt-8">
        {c.build.steps.map((s, i) => (
          <li key={s.title.en} className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 gap-y-5 pb-10 last:pb-0 md:grid-cols-[2.25rem_minmax(0,1fr)_minmax(0,24rem)] md:gap-x-8">
            {i < c.build.steps.length - 1 && (
              <span aria-hidden className="absolute top-9 bottom-0 left-[1.0625rem] w-[1.5px] bg-line" />
            )}
            <span
              aria-hidden
              className="flex size-[2.125rem] items-center justify-center rounded-full border-[1.5px] border-accent text-small font-[700] text-cad"
            >
              {i + 1}
            </span>
            <div className="prose-width pt-1">
              {s.date && (
                <p className="type-label">
                  <time dateTime={s.date}>{formatDate(s.date, locale)}</time>
                </p>
              )}
              <h3 className="type-h3">{s.title[locale]}</h3>
              <p className="mt-1.5 text-fg-soft"><GlossaryText text={s.body[locale]} locale={locale} /></p>
            </div>
            {s.figure && (
              <div className="col-start-2 md:col-start-3">
                <Figure src={s.figure.src} caption={s.figure.caption[locale]} pendingLabel={dict.component.photoPending} aspect="aspect-[3/2]" sizes="(min-width: 768px) 384px, 90vw" />
              </div>
            )}
          </li>
        ))}
      </ol>
      <Figures figures={c.build.figures} locale={locale} dict={dict} />
    </section>
  );
}
