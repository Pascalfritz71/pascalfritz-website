import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import { home, owner, skills } from "@/content/portfolio";
import { projects, projectHref, type Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { Leaders } from "@/components/Leaders";
import { LineIcon } from "@/components/LineIcon";
import { Chevron, Container, Eyebrow, Stripes } from "@/components/ui";

function ProjectCard({ p, locale }: { p: Project; locale: Locale }) {
  return (
    <Link href={projectHref(p.slug, locale)} target="_blank" className="lift group flex h-full flex-col overflow-hidden rounded-card bg-panel">
      <span className="stage-tile relative block aspect-[16/10]">
        <Image src={p.cutout} alt={p.cutoutAlt[locale]} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="cutout object-contain p-[9%]" />
        {p.year && <span className="type-label absolute top-3 right-3.5">{p.year[locale]}</span>}
      </span>
      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="type-h3 text-[1.375rem]">{p.name[locale]}</span>
        <span className="mt-2 text-small text-fg-soft">{p.summary[locale]}</span>
        <span className="mt-auto flex items-end justify-between gap-4 pt-5">
          <span className="flex gap-7">
            {p.facts.slice(0, 2).map((f) => (
              <span key={f.label.en}>
                <span className="block text-[1.125rem] leading-tight font-[800] uppercase [font-stretch:110%]">{f.value[locale]}</span>
                <span className="block text-label text-fg-soft">{f.label[locale]}</span>
              </span>
            ))}
          </span>
          <span className="arrow">
            <Chevron dir="right" />
          </span>
        </span>
      </span>
    </Link>
  );
}

export default async function Home() {
  const { locale, dict } = await getDictionary();

  const kart = projects[0];
  const others = projects.slice(1);
  const newTab = { target: "_blank" } as const;

  return (
    <>
      {/* Hero: headline, one line about me, portrait */}
      <section className="stage -mt-16 overflow-hidden pt-16">
        <Container className="flex flex-wrap items-center gap-x-16 gap-y-10 pt-10 pb-16 sm:pt-14 sm:pb-20">
          <div className="min-w-0 flex-[1.4_1_30rem]">
            <Eyebrow>{home.eyebrow[locale]}</Eyebrow>
            <h1 className="type-display">{home.title[locale]}</h1>
            <p className="mt-6 max-w-[36rem] text-lead text-fg-soft">{home.lead[locale]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projekte" className="btn">{dict.home.viewProjects}</a>
              {owner.cv ? (
                <a href={owner.cv} className="btn-outline">{dict.home.cvPdf}</a>
              ) : (
                <Link href={`/${locale}/contact`} className="btn-outline">{dict.nav.contact}</Link>
              )}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[25rem] flex-[1_1_18rem]">
            <Stripes width={300} bar={24} className="absolute bottom-14 -left-24 max-sm:hidden" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-stage shadow-[0_30px_60px_rgb(0_0_0/0.18)]">
              <Image src={owner.portrait} alt={home.portraitAlt[locale]} fill preload sizes="(min-width: 640px) 400px, 90vw" className="object-cover" />
            </div>
          </div>
        </Container>
      </section>

      {/* The main project: the kart, large on the stage */}
      <section id="projekte" className="scroll-mt-16 pt-20 sm:pt-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="type-h2">{dict.home.projectsTitle}</h2>
            <p className="max-w-[40ch] text-fg-soft">{dict.home.projectsIntro}</p>
          </div>
          <Link href={projectHref(kart.slug, locale)} {...newTab} className="stage group relative mt-8 block overflow-hidden rounded-stage px-5 py-6 sm:px-9 sm:py-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="type-label !text-cad">{dict.home.mainProject}</p>
                <h3 className="type-display mt-2 text-[clamp(2rem,4.4vw,3.75rem)]">{kart.name[locale]}</h3>
                <p className="type-label mt-2">
                  {dict.home.vehicles}, {kart.year?.[locale]}
                </p>
              </div>
              <span className="arrow max-sm:hidden">
                <Chevron dir="right" />
              </span>
            </div>
            <div className="relative mx-auto aspect-[1100/600] w-full max-w-[1000px]">
              <Stripes width={260} bar={22} className="absolute right-[2%] bottom-[3%] max-md:hidden" />
              <span aria-hidden className="floor-shadow absolute inset-x-[22%] bottom-[7%] h-[10%]" />
              <Image
                src={kart.cutout}
                alt={kart.cutoutAlt[locale]}
                width={1100}
                height={790}
                sizes="(min-width: 1024px) 620px, 80vw"
                className="cutout absolute top-1/2 left-1/2 w-[60%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none max-md:w-[80%]"
              />
              <Leaders
                items={[
                  { value: kart.facts[0].value[locale], label: kart.facts[0].label[locale], x: 12, y: 36, tx: 26, ty: 52 },
                  { value: kart.facts[1].value[locale], label: kart.facts[1].label[locale], x: 86, y: 26, tx: 70, ty: 42 },
                  { value: kart.facts[2].value[locale], label: kart.facts[2].label[locale], x: 12, y: 80, tx: 28, ty: 74 },
                ]}
              />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
              <p className="max-w-[40rem]">{kart.summary[locale]}</p>
              <span className="btn">{dict.home.viewProject}</span>
            </div>
          </Link>
        </Container>
      </section>

      {/* The other projects as tiles */}
      <section className="pt-16 pb-28">
        <Container>
          <h2 className="type-h2">{dict.home.moreTitle}</h2>
          {(["vehicle", "model"] as const).map((cat) => (
            <div key={cat}>
              <h3 className="type-label mt-12">{cat === "vehicle" ? dict.home.vehicles : dict.home.models}</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {others
                  .filter((p) => p.category === cat)
                  .map((p) => (
                    <li key={p.slug}>
                      <ProjectCard p={p} locale={locale} />
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      {/* About me */}
      <section id="ueber-mich" className="theme-dark scroll-mt-16 py-24 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-center gap-x-16 gap-y-10">
            <div className="relative aspect-[4/3] flex-[1_1_26rem] overflow-hidden rounded-stage">
              <Image src={home.aboutPhoto} alt={home.aboutPhotoAlt[locale]} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="flex-[1_1_27rem]">
              <Eyebrow>{dict.home.aboutLabel}</Eyebrow>
              <h2 className="type-h2">{dict.home.aboutTitle}</h2>
              <p className="mt-5 text-lead">{home.about[locale]}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {owner.cv && <a href={owner.cv} className="btn">{dict.home.cvPdf}</a>}
                {owner.linkedin && (
                  <a href={owner.linkedin} className={owner.cv ? "btn-outline" : "btn"} rel="me">
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
          <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4">
            {home.figures.map((f) => (
              <div key={f.label.en} className="flex flex-col-reverse justify-end border-t border-line-strong pt-4">
                <dt className="mt-1 text-small text-fg-soft">{f.label[locale]}</dt>
                <dd className="text-[1.75rem] leading-tight font-[800] uppercase [font-stretch:110%]">{f.value[locale]}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <li key={s.title.en} className="rounded-card bg-panel p-5">
                <div className="flex items-center gap-2.5 text-accent">
                  <LineIcon name={s.icon} />
                  <h3 className="type-h3 text-[1.0625rem] text-fg">{s.title[locale]}</h3>
                </div>
                <p className="mt-2 text-small text-fg-soft">{s.detail[locale]}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Contact */}
      <section className="stage overflow-hidden py-24 sm:py-28">
        <Container className="flex flex-wrap items-center justify-between gap-10">
          <div className="flex-[1_1_28rem]">
            <h2 className="type-display text-[clamp(2.25rem,4.6vw,4.25rem)]">{dict.home.contactTitle}</h2>
            <p className="mt-4 max-w-[36rem] text-lead text-fg-soft">{dict.home.contactText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${locale}/contact`} className="btn">{dict.home.writeMe}</Link>
              {owner.linkedin && <a href={owner.linkedin} className="btn-outline" rel="me">LinkedIn</a>}
            </div>
          </div>
          <Stripes width={420} bar={36} className="-mr-20 max-md:hidden" />
        </Container>
      </section>
    </>
  );
}
