import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import { site, keyFigures, skills } from "@/content/site";
import { about } from "@/content/about";
import { components } from "@/content/components";
import { problems } from "@/content/story";
import { timeline } from "@/content/timeline";
import { getProject, projectHref, projects } from "@/content/projects";
import { KartViewer } from "@/components/viewer/KartViewer";
import { VideoClip } from "@/components/VideoClip";
import { GlossaryText } from "@/components/GlossaryText";
import { LineIcon } from "@/components/LineIcon";
import { Leaders } from "@/components/Leaders";
import { Chevron, Container, Eyebrow, Stripes } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  const p = getProject("ekart")!;
  return { title: p.name[locale], description: dict.kart.subtitle };
}

/** Pictures for "From idea to reality", in the order of dict.kart.steps */
const stepImages = [
  "/images/workshop/kart-cad.jpg",
  "/images/workshop/pascal-welding.jpg",
  "/images/control-system/electronics-box.jpg",
  "/images/workshop/kart-finished-rear.jpg",
];
/** One photo per skill card on the kart page, in order: CAD, kinematics, fabrication, high voltage, embedded, testing */
const skillImages = [
  "/images/workshop/kart-cad.jpg",
  "/images/front-suspension/overview.jpg",
  "/images/frame/welding-table.jpg",
  "/images/workshop/battery-work.jpg",
  "/images/control-system/electronics-plate.jpg",
  "/video/drift-poster.jpg",
];
/** One photo per solved problem, in the order of `problems` */
const problemImages = [
  "/images/control-system/overview.jpg",
  "/images/steering/column-and-tie-rods.jpg",
  "/images/control-system/crimping.jpg",
  "/images/drivetrain/motor-in-frame.jpg",
];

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
  const plainSkills = skills.filter((s) => !s.points);
  const aiSkill = skills.find((s) => s.points);

  return (
    <>
      {/* Hero: the kart cut out on the stage, key figures on leader lines */}
      <section className="stage -mt-16 overflow-hidden pt-16">
        <div className="px-5 pt-8 text-center sm:pt-10">
          <p className="type-label">{k.eyebrow}</p>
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
              <dd className="text-[1.375rem] leading-tight font-[800] uppercase [font-stretch:110%]">{l.value}</dd>
              <dt className="text-small text-fg-soft">{l.label}</dt>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap justify-center gap-3 px-5 pt-8 pb-16">
          <a href="#technik" className="btn">{k.techButton}</a>
          <a href="#video" className="btn-outline">{k.videoButton}</a>
        </div>
      </section>

      {/* About the project, test-drive video, key figures */}
      <section className="theme-dark py-24">
        <Container>
          <div className="flex flex-wrap items-center gap-x-16 gap-y-10">
            <div className="flex-[1_1_27rem]">
              <Eyebrow>{k.aboutLabel}</Eyebrow>
              <p className="text-lead">{about.text[locale]}</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-small text-fg-soft">
                {about.goals.map((g) => (
                  <li key={g.en} className="flex items-center gap-2">
                    <span aria-hidden className="size-2 rounded-full bg-accent" />
                    {g[locale]}
                  </li>
                ))}
              </ul>
            </div>
            {site.video && (
              <figure id="video" className="flex-[1_1_30rem] scroll-mt-24">
                <div className="overflow-hidden rounded-card">
                  <VideoClip src={site.video.src} poster={site.video.poster} label={k.videoCaption} />
                </div>
                <figcaption className="mt-2 text-small text-fg-soft">{k.videoCaption}</figcaption>
              </figure>
            )}
          </div>
          <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-3 lg:grid-cols-6">
            {keyFigures.map((f) => (
              <div key={f.label.en} className="flex flex-col-reverse justify-end border-t border-line-strong pt-4">
                <dt className="mt-1 text-small text-fg-soft">
                  {f.label[locale]}
                  {f.note && `, ${f.note[locale]}`}
                </dt>
                <dd className="text-[1.5rem] leading-tight font-[800] uppercase [font-stretch:110%]">{f.value[locale]}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* From idea to reality */}
      <section className="py-24">
        <Container>
          <h2 className="type-h2">{k.stepsTitle}</h2>
          <ol className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {k.steps.map((step, i) => (
              <li key={step.title}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-card">
                  <Image src={stepImages[i]} alt="" fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <p className="type-label mt-4 !text-cad">{k.step} {i + 1}</p>
                <h3 className="type-h3 mt-1">{step.title}</h3>
                <p className="mt-1 text-small text-fg-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 3D model with numbered assemblies */}
      <section id="technik" className="theme-dark scroll-mt-16 bg-[radial-gradient(ellipse_at_50%_58%,#34363c_0%,#1d1e22_62%)] pt-24 pb-14">
        <Container>
          <Eyebrow>{k.overviewLabel}</Eyebrow>
          <h2 className="type-h2">{k.overviewTitle}</h2>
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
        <p className="mt-2 text-center text-small text-fg-soft">{k.viewerHint}</p>
      </section>

      {/* The eight assemblies */}
      <section id="baugruppen" className="scroll-mt-16 py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="type-h2">{k.partsTitle}</h2>
            <p className="max-w-[36ch] text-fg-soft">{k.partsIntro}</p>
          </div>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {components.map((c) => (
              <li key={c.slug}>
                <Link href={`${base}/${c.slug}`} scroll={false} className="lift group flex h-full flex-col overflow-hidden rounded-card bg-panel">
                  <span className="stage-tile relative block aspect-[4/3]">
                    <Image src={`/images/${c.slug}/cad-dark.webp`} alt="" fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="cutout object-contain px-[18%] py-[10%]" />
                    <span className="type-label absolute top-3 left-3.5 !text-cad">{c.pos}</span>
                    <span className="absolute right-3 bottom-3 block aspect-[4/3] w-[30%] overflow-hidden rounded-md border-[3px] border-panel">
                      <Image src={c.tilePhoto} alt="" fill sizes="90px" className="object-cover" />
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-4 sm:p-5">
                    <span className="type-h3 text-[1rem]">
                      <span className="sr-only">{dict.parts.pos} {c.pos}: </span>
                      {c.name[locale]}
                    </span>
                    <span className="mt-1.5 text-small text-fg-soft">{c.plain[locale]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Skills, each next to a photo */}
      <section className="pb-24">
        <Container>
          <h2 className="type-h2">{k.skillsTitle}</h2>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {plainSkills.map((s, i) => (
              <li key={s.title.en} className="overflow-hidden rounded-card bg-panel">
                <div className="relative aspect-[3/2]">
                  <Image src={skillImages[i]} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2.5 text-accent">
                    <LineIcon name={s.icon} />
                    <h3 className="type-h3 text-[1.0625rem] text-fg">{s.title[locale]}</h3>
                  </div>
                  <p className="mt-2 text-small text-fg-soft"><GlossaryText text={s.detail[locale]} locale={locale} /></p>
                </div>
              </li>
            ))}
          </ul>
          {aiSkill && (
            <div className="theme-dark mt-6 flex flex-wrap overflow-hidden rounded-card">
              <div className="relative min-h-80 flex-[1_1_24rem]">
                <Image src="/images/workshop/firmware-code.jpg" alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
              <div className="flex-[1.2_1_27rem] p-7 sm:p-10">
                <h3 className="type-h2 text-[clamp(1.5rem,2.4vw,2rem)]">{k.aiTitle}</h3>
                <p className="mt-3 text-fg-soft">{k.aiIntro}</p>
                <ul className="mt-4 space-y-2">
                  {aiSkill.points!.map((point) => (
                    <li key={point.en} className="flex gap-3">
                      <span aria-hidden className="mt-[0.6rem] size-2 shrink-0 rounded-full bg-accent" />
                      <span><GlossaryText text={point[locale]} locale={locale} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Problems solved, picture and text side by side */}
      <section className="theme-dark py-24">
        <Container>
          <h2 className="type-h2">{k.problemsTitle}</h2>
          {problems.map((p, i) => (
            <div key={p.title.en} className={`mt-16 flex flex-wrap items-center gap-x-14 gap-y-7 ${i % 2 ? "flex-row-reverse" : ""}`}>
              <div className="relative aspect-[16/10] flex-[1_1_26rem] overflow-hidden rounded-card">
                <Image src={problemImages[i]} alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
              <div className="flex-[1_1_25rem]">
                <p className="type-label !text-cad">{k.problem} {i + 1}</p>
                <h3 className="type-h2 mt-2 text-[clamp(1.5rem,2.2vw,1.875rem)]">{p.title[locale]}</h3>
                <p className="mt-4 text-fg-soft"><GlossaryText text={p.problem[locale]} locale={locale} /></p>
                <p className="mt-3">
                  <span className="type-label mr-2 !text-fg">{k.solution}:</span>
                  <GlossaryText text={p.solution[locale]} locale={locale} />
                </p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* Timeline as a strip of photo cards */}
      <section className="py-24">
        <Container>
          <h2 className="type-h2">{k.timelineTitle}</h2>
        </Container>
        <ol className="strip mt-9 flex snap-x gap-4 overflow-x-auto px-[max(1.25rem,calc((100%-77.5rem)/2+2rem))] scroll-px-[max(1.25rem,calc((100%-77.5rem)/2+2rem))]">
          {timeline.map((e, i) => (
            <li key={e.title.en} className="w-[18rem] shrink-0 snap-start overflow-hidden rounded-card bg-panel">
              <div className="relative aspect-[4/3]">
                <Image src={e.image ?? "/images/workshop/kart-cad.jpg"} alt="" fill sizes="288px" className="object-cover" />
              </div>
              <div className="p-5">
                <p className={`type-label ${i === timeline.length - 1 ? "!text-cad" : ""}`}>
                  {e.when[locale] === "?" ? `${k.stage} ${i + 1}` : e.when[locale]}
                </p>
                <h3 className="type-h3 mt-1.5 text-[1.125rem]">{e.title[locale]}</h3>
                <p className="mt-1.5 text-small text-fg-soft">{e.body[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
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
