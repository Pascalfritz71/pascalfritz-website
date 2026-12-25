import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { components, type KartComponent } from "@/content/components";
import { DesignSection, BuildSection } from "./ComponentPanels";
import { Chevron, Container } from "./ui";

/**
 * One assembly of the kart on its own page: the part cut out on the stage, its figures,
 * how it was designed (light), how it was built (dark), and the next assembly.
 */
export function ComponentDetail({ c, locale, dict, inModal = false }: { c: KartComponent; locale: Locale; dict: Dictionary; inModal?: boolean }) {
  const index = components.findIndex((x) => x.slug === c.slug);
  const previous = components[(index - 1 + components.length) % components.length];
  const next = components[(index + 1) % components.length];
  const kart = `/${locale}/projects/ekart`;

  if (inModal) {
    // Compact version inside the popup: previous/next swap the assembly without leaving the popup
    return (
      <>
        <section className="stage rounded-t-stage px-5 pt-14 pb-8 sm:px-10">
          <p className="type-label text-center">{dict.components.ofEight.replace("{n}", String(c.pos))}</p>
          <h2 id={`title-${c.slug}`} className="type-display mt-2 text-center text-[clamp(2.25rem,5vw,4rem)]">{c.name[locale]}</h2>
          <p className="mx-auto mt-3 max-w-[46ch] text-center text-fg-soft">{c.summary[locale]}</p>
          <div className="relative mx-auto mt-2 aspect-[1100/480] w-full">
            <Link href={`${kart}/${previous.slug}`} replace scroll={false} aria-label={`${dict.components.previous}: ${previous.name[locale]}`} className="arrow absolute top-1/2 left-0 z-10 -translate-y-1/2">
              <Chevron dir="left" />
            </Link>
            <Link href={`${kart}/${next.slug}`} replace scroll={false} aria-label={`${dict.components.next}: ${next.name[locale]}`} className="arrow absolute top-1/2 right-0 z-10 -translate-y-1/2">
              <Chevron dir="right" />
            </Link>
            <span aria-hidden className="floor-shadow absolute inset-x-[24%] bottom-[5%] h-[9%]" />
            <Image src={`/images/${c.slug}/cad-dark.webp`} alt={`CAD: ${c.name[locale]}`} fill sizes="(min-width: 1024px) 600px, 80vw" className="cutout object-contain px-[18%] py-[3%]" />
          </div>
          <dl className="mx-auto grid max-w-[40rem] grid-cols-2 gap-6 border-t border-line-strong pt-5">
            {c.highlights.map((h) => (
              <div key={h.label.en} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-small text-fg-soft">{h.label[locale]}</dt>
                <dd className="text-[1.5rem] leading-tight font-[800] uppercase [font-stretch:110%]">{h.value[locale]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="px-5 py-14 sm:px-10">
          <BuildSection c={c} locale={locale} dict={dict} />
        </div>
        <div className="theme-dark rounded-b-stage px-5 py-14 sm:px-10">
          <DesignSection c={c} locale={locale} dict={dict} />
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <Link href={`${kart}/${next.slug}`} replace scroll={false} className="flex items-center gap-3 font-[620]">
              <span className="arrow"><Chevron dir="right" /></span>
              {dict.components.nextLabel}: {next.pos} {next.name[locale]}
            </Link>
            <a href={`${kart}/${c.slug}`} className="link text-small text-fg-soft">{dict.components.openPage}</a>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <section className="stage -mt-16 overflow-hidden pt-16">
        {/* All eight assemblies as tabs */}
        <nav aria-label={dict.components.all} className="strip mx-auto mt-2 flex max-w-page gap-2 overflow-x-auto px-5 sm:px-8">
          {components.map((x) => (
            <Link
              key={x.slug}
              href={`${kart}/${x.slug}`}
              aria-current={x.slug === c.slug ? "page" : undefined}
              className={`shrink-0 rounded-full px-3.5 py-2 text-small font-[620] whitespace-nowrap transition-colors ${
                x.slug === c.slug ? "bg-fg text-night" : "border border-line-strong hover:border-fg"
              }`}
            >
              {x.pos} {x.name[locale]}
            </Link>
          ))}
        </nav>

        <div className="px-5 pt-10 text-center">
          <p className="type-label">{dict.components.ofEight.replace("{n}", String(c.pos))}</p>
          <h1 className="type-display mt-2">{c.name[locale]}</h1>
          <p className="mx-auto mt-4 max-w-[46ch] text-lead text-fg-soft">{c.summary[locale]}</p>
        </div>

        <div className="relative mx-auto aspect-[1100/520] w-[min(1100px,94%)]">
          <Link href={`${kart}/${previous.slug}`} aria-label={`${dict.components.previous}: ${previous.name[locale]}`} className="arrow absolute top-1/2 left-0 z-10 -translate-y-1/2">
            <Chevron dir="left" />
          </Link>
          <Link href={`${kart}/${next.slug}`} aria-label={`${dict.components.next}: ${next.name[locale]}`} className="arrow absolute top-1/2 right-0 z-10 -translate-y-1/2">
            <Chevron dir="right" />
          </Link>
          <span aria-hidden className="floor-shadow absolute inset-x-[24%] bottom-[7%] h-[9%]" />
          <Image
            src={`/images/${c.slug}/cad-dark.webp`}
            alt={`CAD: ${c.name[locale]}`}
            fill
            preload
            sizes="(min-width: 1024px) 620px, 70vw"
            className="cutout object-contain px-[22%] py-[4%]"
          />
        </div>

        <Container className="pb-14">
          <dl className="mx-auto grid max-w-[44rem] grid-cols-2 gap-6 border-t border-line-strong pt-5">
            {c.highlights.map((h) => (
              <div key={h.label.en} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-small text-fg-soft">{h.label[locale]}</dt>
                <dd className="text-[1.75rem] leading-tight font-[800] uppercase [font-stretch:110%]">{h.value[locale]}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <div className="py-24">
        <Container>
          <BuildSection c={c} locale={locale} dict={dict} />
        </Container>
      </div>

      <div className="theme-dark py-24">
        <Container>
          <DesignSection c={c} locale={locale} dict={dict} />
        </Container>
      </div>

      {/* Next assembly */}
      <section className="stage py-20">
        <Container>
          <Link href={`${kart}/${next.slug}`} className="group flex flex-wrap items-center justify-between gap-8 rounded-stage bg-white/35 p-7 sm:p-10">
            <div>
              <p className="type-label">{dict.components.nextLabel}</p>
              <p className="type-display mt-2 text-[clamp(2rem,4vw,3.5rem)]">
                {next.pos} {next.name[locale]}
              </p>
              <p className="mt-3 text-fg-soft">{next.plain[locale]}</p>
              <span className="mt-5 flex items-center gap-3 font-[620]">
                <span className="arrow"><Chevron dir="right" /></span>
                {dict.components.continue}
              </span>
            </div>
            <Image src={`/images/${next.slug}/cad-dark.webp`} alt="" width={640} height={640} sizes="260px" className="cutout h-60 w-auto max-w-full object-contain" />
          </Link>
          <p className="mt-8">
            <Link href={`${kart}#baugruppen`} className="link text-fg-soft">{dict.components.backToKart}</Link>
          </p>
        </Container>
      </section>
    </>
  );
}
