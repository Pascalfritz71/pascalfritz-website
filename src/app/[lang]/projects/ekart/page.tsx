import { alternates } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { L, Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { components } from "@/content/components";
import { problems } from "@/content/story";
import { timeline } from "@/content/timeline";
import { getProject, projectHref, projects } from "@/content/projects";
import { KartViewer } from "@/components/viewer/KartViewer";
import { VideoClip } from "@/components/VideoClip";
import { GlossaryText } from "@/components/GlossaryText";
import { Leaders } from "@/components/Leaders";
import { Chevron, Container, Eyebrow, Stripes } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  const p = getProject("ekart")!;
  return { title: p.name[locale], description: dict.kart.subtitle, alternates: alternates(locale, "/projects/ekart") };
}

/** One photo per solved problem, in the order of `problems` */
const problemImages: (string | L)[] = [
  "/images/drivetrain/fardriver.jpg",
  "/images/steering/column-mounts-cad.jpg",
  "/images/control-system/current-sensor.jpg",
  { en: "/images/drivetrain/datalog-v2-en.jpg", de: "/images/drivetrain/datalog-v2-de.jpg", fr: "/images/drivetrain/datalog-v2-fr.jpg" },
];
const problemImage = (i: number, locale: Locale) => {
  const img = problemImages[i];
  return typeof img === "string" ? img : img[locale];
};

export default async function KartPage() {
  const { locale, dict } = await getDictionary();
  const k = dict.kart;
  const base = projectHref("ekart", locale);
  const nextProject = projects[1];

  const hotspots = components.map((c) => ({
    slug: c.slug,
    pos: c.pos,
    name: c.name[locale],
    href: `${base}/${c.slug}`,
    position: c.hotspot,
    nodes: c.modelNodes,
  }));

  return (
    <>
      {/* Hero: the kart cut out on the stage, key figures on leader lines */}
      <section className="stage -mt-16 overflow-hidden pt-16">
        <div className="px-5 pt-8 text-center sm:pt-10">
          <h1 className="type-display mx-auto mt-3 max-w-[16ch]">{k.title}</h1>
          <p className="mx-auto mt-4 max-w-[40rem] text-lead text-fg-soft">{k.subtitle}</p>
        </div>
        <div className="relative mx-auto mt-2 aspect-[1180/640] w-[min(1180px,94%)]">
          <Link href={projectHref(projects[projects.length - 1].slug, locale)} aria-label={dict.home.previous} className="arrow absolute top-1/2 left-0 -translate-y-1/2 max-md:hidden">
            <Chevron dir="left" />
          </Link>
          <Link href={projectHref(nextProject.slug, locale)} aria-label={dict.home.next} className="arrow absolute top-1/2 right-0 -translate-y-1/2 max-md:hidden">
            <Chevron dir="right" />
          </Link>
          <Stripes width={260} bar={22} className="absolute right-[3%] bottom-[2%] max-md:hidden" />
          <span aria-hidden className="floor-shadow absolute inset-x-[26%] bottom-[9%] h-[9%]" />
          <Image
            src="/images/projects/ekart-v2.webp"
            alt={k.heroAlt}
            width={1253}
            height={991}
            preload
            sizes="(min-width: 1024px) 640px, 70vw"
            className="cutout absolute top-[52%] left-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2 max-md:w-[70%]"
          />
          <Leaders
            items={[
              { ...k.leaders[0], x: 18, y: 34, tx: 28, ty: 54 },
              { ...k.leaders[1], x: 80, y: 26, tx: 57, ty: 52 },
              { ...k.leaders[2], x: 80, y: 70, tx: 51, ty: 63 },
              { ...k.leaders[3], x: 18, y: 80, tx: 33, ty: 61 },
            ]}
          />
        </div>
        {/* Below 1280 px the figures sit below the kart instead of on leader lines */}
        <dl className="mx-auto grid max-w-[56rem] grid-cols-2 gap-4 px-5 md:grid-cols-4 md:text-center xl:hidden">
          {k.leaders.map((l) => (
            <div key={l.label}>
              <dd className="text-[1.375rem] leading-tight font-[800] [font-stretch:110%]">{l.value}</dd>
              <dt className="text-small text-fg-soft">{l.label}</dt>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap justify-center gap-3 px-5 pt-8 pb-16">
          <a href="#technik" className="btn">{k.techButton}</a>
          <a href="#video" className="btn-outline">{k.videoButton}</a>
        </div>
      </section>

      {/* The eight assemblies: 3D model and, right below, the tiles as its legend */}
      <section id="technik" className="theme-dark scroll-mt-16 bg-[radial-gradient(ellipse_at_50%_24%,#34363c_0%,#1d1e22_46%)] pt-24 pb-24">
        <Container>
          <Eyebrow>{k.overviewLabel}</Eyebrow>
        </Container>
        <div className="relative mx-auto mt-6 h-[24rem] max-w-[80rem] [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)] sm:h-[34rem] lg:h-[38rem]">
          <KartViewer
            modelUrl={site.modelUrl}
            modelRotation={site.modelRotation}
            hotspots={hotspots}
            loadingLabel={k.viewerLoading}
            noWebglLabel={k.viewerNoWebgl}
            suspensionLabel={k.suspensionButton}
          />
        </div>
        <p className="mt-2 px-5 text-center text-small text-fg-soft">{k.viewerHint}</p>
        <Container>
          <div id="baugruppen" className="mt-14 scroll-mt-24">
            <h2 className="type-h2">{k.partsTitle}</h2>
            <p className="mt-2 text-fg-soft">{k.partsIntro}</p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {components.map((c) => (
              <li key={c.slug}>
                <Link href={`${base}/${c.slug}`} scroll={false} className="lift group flex h-full flex-col overflow-hidden rounded-card border border-line-strong bg-panel transition-colors hover:border-accent focus-visible:border-accent">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-panel-hi">
                    <Image src={c.tilePhoto} alt="" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none" />
                    <span aria-hidden className="absolute top-2.5 left-2.5 flex size-8 items-center justify-center rounded-full bg-accent text-small font-[800] text-white">{c.pos}</span>
                  </span>
                  <span className="flex flex-1 flex-col p-3 sm:p-5">
                    <span className="type-h3 block text-[0.9375rem] hyphens-auto sm:text-[1.125rem]">
                      <span className="sr-only">{dict.parts.pos} {c.pos}: </span>
                      {c.name[locale]}
                    </span>
                    <span className="mt-1.5 block text-small leading-snug text-fg-soft max-sm:hidden">{c.plain[locale]}</span>
                    <span className="mt-auto flex items-center justify-between gap-2 pt-4 text-small font-[680] text-cad">
                      {k.openPart}
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Chevron dir="right" />
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* From idea to reality: one timeline, each stage with the skills it needed */}
      <section className="py-24">
        <Container>
          <h2 className="type-h2">{k.stepsTitle}</h2>
          <ol className="relative mt-12 space-y-12 before:absolute before:top-2 before:bottom-2 before:left-[0.3125rem] before:w-px before:bg-line md:before:left-[9.0625rem]">
            {timeline.map((e, i) => (
              <li key={e.title.en} className="relative grid gap-x-8 gap-y-4 pl-8 md:grid-cols-[7.5rem_minmax(0,1fr)_minmax(0,22rem)] md:pl-0">
                <span
                  aria-hidden
                  className={`absolute top-1 left-0 size-[0.6875rem] rounded-full ring-4 ring-[var(--color-night)] md:left-[8.75rem] ${i === timeline.length - 1 ? "bg-accent" : "bg-fg"}`}
                />
                <p className="type-label md:text-right">{e.when[locale]}</p>
                <div className="md:pl-8">
                  <h3 className="type-h3">{e.title[locale]}</h3>
                  <p className="mt-2 max-w-[60ch] text-fg-soft"><GlossaryText text={e.body[locale]} locale={locale} /></p>
                  {e.tags.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {e.tags.map((t) => (
                        <li key={t.en} className="rounded-md border border-line px-2 py-0.5 text-[0.8125rem] text-fg-soft">{t[locale]}</li>
                      ))}
                    </ul>
                  )}
                </div>
                {e.video && site.video ? (
                  <figure>
                    <div className="overflow-hidden rounded-card">
                      <VideoClip src={site.video.src} poster={site.video.poster} label={k.videoCaption} />
                    </div>
                    <figcaption className="mt-2 text-small text-fg-soft">{k.videoCaption}</figcaption>
                  </figure>
                ) : (
                  e.image && (
                    <div className="relative aspect-[3/2] overflow-hidden rounded-card">
                      <Image src={e.image} alt="" fill sizes="(min-width: 768px) 352px, 100vw" className="object-cover" />
                    </div>
                  )
                )}
              </li>
            ))}
          </ol>
          {site.powerVideo && (
            <figure id="video" className="mt-20 scroll-mt-24">
              <div className="overflow-hidden rounded-stage">
                <VideoClip src={site.powerVideo.src} poster={site.powerVideo.poster} label={k.powerVideoCaption} />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <strong className="text-[1.75rem] leading-tight font-[800] [font-stretch:110%]">{k.powerVideoTitle}</strong>
                <span className="text-fg-soft">{k.powerVideoCaption}</span>
              </figcaption>
            </figure>
          )}
        </Container>
      </section>

      {/* Problems solved, as four compact cards */}
      <section className="theme-dark py-24">
        <Container>
          <h2 className="type-h2">{k.problemsTitle}</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {problems.map((p, i) => (
              <li key={p.title.en} className="flex flex-col overflow-hidden rounded-card bg-panel sm:flex-row">
                <div className="relative aspect-[16/10] shrink-0 sm:aspect-auto sm:w-[38%]">
                  <Image src={problemImage(i, locale)} alt="" fill sizes="(min-width: 768px) 240px, 100vw" className="object-cover" />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="type-label !text-cad">{k.problem} {i + 1}</p>
                  <h3 className="type-h3 mt-1.5 text-[1.0625rem]">{p.title[locale]}</h3>
                  <p className="mt-2 text-small text-fg-soft"><GlossaryText text={p.problem[locale]} locale={locale} /></p>
                  <p className="mt-2 text-small">
                    <span className="type-label mr-1.5 !text-fg">{k.solution}:</span>
                    <GlossaryText text={p.solution[locale]} locale={locale} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Contact and the next project */}
      <section className="stage overflow-hidden py-24">
        <Container className="flex flex-wrap items-center gap-x-14 gap-y-10">
          <div className="flex-[1_1_26rem]">
            <h2 className="type-display text-[clamp(2.25rem,4vw,3.75rem)]">{k.ctaTitle}</h2>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/${locale}/contact`} className="btn">{dict.home.writeMe}</Link>
              <Link href={projectHref(nextProject.slug, locale)} className="btn-outline">
                {k.nextProject}: {nextProject.name[locale]}
              </Link>
            </div>
          </div>
          <Link href={projectHref(nextProject.slug, locale)} className="relative block flex-[1_1_24rem]" aria-label={`${k.nextProject}: ${nextProject.name[locale]}`}>
            <Stripes width={300} bar={26} className="absolute bottom-[8%] -left-[4%] max-sm:hidden" />
            <Image src={nextProject.cutout} alt="" width={1100} height={958} sizes="(min-width: 1024px) 460px, 90vw" className="cutout relative ml-auto w-[90%]" />
          </Link>
        </Container>
      </section>
    </>
  );
}
