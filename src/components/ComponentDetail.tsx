import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { components, type KartComponent } from "@/content/components";
import { BuildSection, DesignSection, LeadSection } from "./ComponentPanels";
import { DriveSchematic } from "./DriveSchematic";
import { HubDesign, HubParts } from "./ControlHub";
import { ControlSchematic } from "./ControlSchematic";
import { TabStrip } from "./TabStrip";
import { Chevron, Container } from "./ui";

const stageImage = (c: KartComponent) => c.hero ?? `/images/${c.slug}/cad-dark.webp`;

/** Long German names have one very long word: cap the size so that word fits the width (`room` in vw) */
const titleSize = (name: string, max: string, room: number) => ({
  fontSize: `min(${max}, ${(room / (Math.max(...name.split(" ").map((w) => w.length)) * 0.8)).toFixed(2)}vw)`,
});

/**
 * One assembly of the kart on its own page: the part cut out on the stage, its figures,
 * how it was designed (light), how it was built (dark), and the next assembly.
 */
export function ComponentDetail({ c, locale, dict, inModal = false }: { c: KartComponent; locale: Locale; dict: Dictionary; inModal?: boolean }) {
  const index = components.findIndex((x) => x.slug === c.slug);
  const previous = components[(index - 1 + components.length) % components.length];
  const next = components[(index + 1) % components.length];
  const kart = `/${locale}/projects/ekart`;
  // The control hub has the wiring diagram first and its own design body: precharge, protection, drive modes
  const hub = c.slug === "control-system";
  // The drivetrain is drawn instead of rendered
  const drawn = c.slug === "drivetrain";
  // With a lead picture and no design decisions the page is: lead, then build on dark
  const leadOnly = !!c.lead && c.concept.decisions.length === 0;
  // Pages without build steps go from the stage straight to the design
  const hasBuild = c.build.steps.length > 0;
  const hasLight = hub || !!c.lead || hasBuild;
  const stage = "absolute inset-x-0 top-[4%] mx-auto";
  // On phones the drawing uses the full width, so the arrows move below it
  const arrowPos = drawn ? "max-sm:bottom-3 sm:top-[36%] sm:-translate-y-1/2" : "top-1/2 -translate-y-1/2";

  if (inModal) {
    // Compact version inside the popup: previous/next swap the assembly without leaving the popup
    return (
      <>
        <section className="stage rounded-t-stage px-5 pt-14 pb-8 sm:px-10">
          <h2 id={`title-${c.slug}`} className="type-display text-center" style={titleSize(c.name[locale], "clamp(2.25rem, 5vw, 4rem)", 84)}>{c.name[locale]}</h2>
          {hub ? (
          <div className="mx-auto mt-8 grid w-full grid-cols-2 items-center gap-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-6">
            <Link href={`${kart}/${previous.slug}`} replace scroll={false} aria-label={`${dict.components.previous}: ${previous.name[locale]}`} className="arrow order-2 sm:order-1">
              <Chevron dir="left" />
            </Link>
            <div className="order-1 col-span-2 overflow-x-auto rounded-card sm:order-2 sm:col-span-1">
              <ControlSchematic locale={locale} />
            </div>
            <Link href={`${kart}/${next.slug}`} replace scroll={false} aria-label={`${dict.components.next}: ${next.name[locale]}`} className="arrow order-3 justify-self-end">
              <Chevron dir="right" />
            </Link>
          </div>
          ) : (
          <div className={`relative mx-auto mt-2 aspect-[1100/480] w-full ${drawn ? "max-sm:aspect-[1100/720]" : ""}`}>
            <Link href={`${kart}/${previous.slug}`} replace scroll={false} aria-label={`${dict.components.previous}: ${previous.name[locale]}`} className={`arrow absolute left-0 z-10 ${arrowPos}`}>
              <Chevron dir="left" />
            </Link>
            <Link href={`${kart}/${next.slug}`} replace scroll={false} aria-label={`${dict.components.next}: ${next.name[locale]}`} className={`arrow absolute right-0 z-10 ${arrowPos}`}>
              <Chevron dir="right" />
            </Link>
            {!drawn && <span aria-hidden className="floor-shadow absolute inset-x-[24%] bottom-[5%] h-[9%]" />}
            {drawn ? <DriveSchematic locale={locale} className={`${stage} w-full sm:w-[78%]`} /> : <Image src={stageImage(c)} alt={c.name[locale]} fill sizes="(min-width: 1024px) 600px, 80vw" className="cutout object-contain px-[18%] py-[3%]" />}
          </div>
          )}
          {c.highlights.length > 0 && (
          <dl className="mx-auto grid max-w-[40rem] grid-cols-2 gap-6 border-t border-line-strong pt-5">
            {c.highlights.map((h) => (
              <div key={h.label.en} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-small text-fg-soft">{h.label[locale]}</dt>
                <dd className="text-[1.5rem] leading-tight font-[800] [font-stretch:110%]">{h.value[locale]}</dd>
              </div>
            ))}
          </dl>
          )}
        </section>
        {hasLight && <div className="px-5 py-14 sm:px-10">
          {hub && <HubParts locale={locale} />}
          <LeadSection c={c} locale={locale} dict={dict} />
          {!leadOnly && hasBuild && <BuildSection c={c} locale={locale} dict={dict} />}
        </div>}
        <div className="theme-dark rounded-b-stage px-5 py-14 sm:px-10">
          {leadOnly ? (
            <BuildSection c={c} locale={locale} dict={dict} numbered={false} />
          ) : (
            <DesignSection c={c} locale={locale} dict={dict} numbered={hasBuild}>{hub && <HubDesign locale={locale} />}</DesignSection>
          )}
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
        <TabStrip label={dict.components.all}>
          {components.map((x) => (
            <Link
              key={x.slug}
              href={`${kart}/${x.slug}`}
              aria-current={x.slug === c.slug ? "page" : undefined}
              className={`shrink-0 rounded-full px-3.5 py-2 text-small font-[620] whitespace-nowrap transition-colors ${
                x.slug === c.slug ? "bg-fg text-night" : "border border-line-strong hover:border-fg"
              }`}
            >
              <span className={x.slug === c.slug ? "" : "text-cad"}>{x.pos}</span>&ensp;{x.name[locale]}
            </Link>
          ))}
        </TabStrip>

        <div className="px-5 pt-10 text-center">
          <h1 className="type-display mx-auto max-w-page" style={titleSize(c.name[locale], "var(--text-display)", 90)}>{c.name[locale]}</h1>
        </div>

        {hub ? (
          <div className="mx-auto mt-8 grid w-[min(1240px,94%)] grid-cols-2 items-center gap-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-6">
            <Link href={`${kart}/${previous.slug}`} aria-label={`${dict.components.previous}: ${previous.name[locale]}`} className="arrow order-2 sm:order-1">
              <Chevron dir="left" />
            </Link>
            <div className="order-1 col-span-2 overflow-x-auto rounded-card sm:order-2 sm:col-span-1">
              <ControlSchematic locale={locale} />
            </div>
            <Link href={`${kart}/${next.slug}`} aria-label={`${dict.components.next}: ${next.name[locale]}`} className="arrow order-3 justify-self-end">
              <Chevron dir="right" />
            </Link>
          </div>
          ) : (
        <div className={`relative mx-auto aspect-[1100/520] w-[min(1100px,94%)] ${drawn ? "mt-8 max-sm:aspect-[1100/720]" : ""}`}>
          <Link href={`${kart}/${previous.slug}`} aria-label={`${dict.components.previous}: ${previous.name[locale]}`} className={`arrow absolute left-0 z-10 ${arrowPos}`}>
            <Chevron dir="left" />
          </Link>
          <Link href={`${kart}/${next.slug}`} aria-label={`${dict.components.next}: ${next.name[locale]}`} className={`arrow absolute right-0 z-10 ${arrowPos}`}>
            <Chevron dir="right" />
          </Link>
          {!drawn && <span aria-hidden className="floor-shadow absolute inset-x-[24%] bottom-[7%] h-[9%]" />}
          {drawn ? <DriveSchematic locale={locale} className={`${stage} w-full sm:w-[80%]`} /> : (
          <Image
            src={stageImage(c)}
            alt={c.name[locale]}
            fill
            preload
            sizes="(min-width: 1024px) 620px, 70vw"
            className="cutout object-contain px-[22%] py-[4%]"
          />
          )}
        </div>
        )}

        <Container className="pb-14">
          {c.highlights.length > 0 && (
          <dl className="mx-auto grid max-w-[44rem] grid-cols-2 gap-6 border-t border-line-strong pt-5">
            {c.highlights.map((h) => (
              <div key={h.label.en} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-small text-fg-soft">{h.label[locale]}</dt>
                <dd className="text-[1.75rem] leading-tight font-[800] [font-stretch:110%]">{h.value[locale]}</dd>
              </div>
            ))}
          </dl>
          )}
        </Container>
      </section>

      {hasLight && <div className="py-24">
        <Container>
          {hub && <HubParts locale={locale} />}
          <LeadSection c={c} locale={locale} dict={dict} />
          {!leadOnly && hasBuild && <BuildSection c={c} locale={locale} dict={dict} />}
        </Container>
      </div>}

      <div className="theme-dark py-24">
        <Container>
          {leadOnly ? (
            <BuildSection c={c} locale={locale} dict={dict} numbered={false} />
          ) : (
            <DesignSection c={c} locale={locale} dict={dict} numbered={hasBuild}>{hub && <HubDesign locale={locale} />}</DesignSection>
          )}
        </Container>
      </div>

      {/* Next assembly */}
      <section className="stage py-20">
        <Container>
          <Link href={`${kart}/${next.slug}`} className="group flex flex-wrap items-center md:flex-nowrap justify-between gap-8 rounded-stage bg-white/35 p-7 sm:p-10">
            <div>
              <p className="type-label">{dict.components.nextLabel}</p>
              <p className="type-display mt-2" style={titleSize(next.name[locale], "clamp(2rem, 3.4vw, 3rem)", 70)}>
                <span className="text-accent">{next.pos}</span>&ensp;{next.name[locale]}
              </p>
              <p className="mt-3 text-fg-soft">{next.plain[locale]}</p>
              <span className="mt-5 flex items-center gap-3 font-[620]">
                <span className="arrow"><Chevron dir="right" /></span>
                {dict.components.continue}
              </span>
            </div>
            {next.slug === "drivetrain" ? <DriveSchematic locale={locale} labels={false} className="w-full max-w-xs md:w-[21rem] md:max-w-none md:shrink-0" /> : <Image src={stageImage(next)} alt="" width={640} height={640} sizes="340px" className="cutout h-52 w-full max-w-xs object-contain md:h-60 md:w-[21rem] md:max-w-none md:shrink-0" />}
          </Link>
          <p className="mt-8">
            <Link href={`${kart}#baugruppen`} className="link text-fg-soft">{dict.components.backToKart}</Link>
          </p>
        </Container>
      </section>
    </>
  );
}
