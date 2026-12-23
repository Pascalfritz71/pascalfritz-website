import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import { defence, home, owner } from "@/content/portfolio";
import { projects, projectHref, type Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { Chevron, Container, Eyebrow, Stripes } from "@/components/ui";

const newTab = { target: "_blank" } as const;

function ProjectCard({ p, locale }: { p: Project; locale: Locale }) {
  return (
    <Link href={projectHref(p.slug, locale)} {...newTab} className="lift group flex h-full flex-col overflow-hidden rounded-card bg-panel">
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

function LockIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="10.5" width="14" height="10" rx="1.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
      <path d="M12 14.5v2.5" />
    </svg>
  );
}

export default async function Home() {
  const { locale, dict } = await getDictionary();
  const featured = projects.find((p) => p.banner) ?? projects[0];
  const banner = featured.banner;

  return (
    <>
      {/* About me, kept short: who, what, portrait */}
      <section className="stage -mt-16 overflow-hidden pt-16">
        <Container className="flex flex-wrap items-center gap-x-14 gap-y-8 pt-8 pb-12 sm:pt-10 sm:pb-14">
          <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-full shadow-[0_14px_30px_rgb(0_0_0/0.18)] sm:w-36">
            <Image src={owner.portrait} alt={home.portraitAlt[locale]} fill preload sizes="144px" className="object-cover object-top" />
          </div>
          <div className="min-w-0 flex-[1_1_28rem]">
            <h1 className="type-display text-[clamp(2rem,4vw,3.5rem)]">{home.title[locale]}</h1>
            <p className="mt-4 max-w-[40rem] text-lead text-fg-soft">{home.lead[locale]}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {owner.cv && <a href={owner.cv} className="btn">{dict.home.cvPdf}</a>}
            <Link href={`/${locale}/contact`} className={owner.cv ? "btn-outline" : "btn"}>{dict.nav.contact}</Link>
            {owner.linkedin && <a href={owner.linkedin} className="btn-outline" rel="me">LinkedIn</a>}
          </div>
        </Container>
      </section>

      {/* Banner with the latest or largest project, full width like a car maker's home page */}
      {banner && (
        <section className="theme-dark relative isolate flex min-h-[34rem] items-end overflow-hidden sm:min-h-[44rem] lg:h-[min(52rem,88vh)]">
          <Image src={banner.image} alt={banner.alt[locale]} fill preload sizes="100vw" className="-z-10 object-cover object-[50%_60%]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(18_19_22/0.94)_0%,rgb(18_19_22/0.72)_34%,rgb(18_19_22/0.12)_66%,rgb(18_19_22/0)_100%)] max-sm:bg-[linear-gradient(to_top,rgb(18_19_22/0.95)_0%,rgb(18_19_22/0.82)_55%,rgb(18_19_22/0.2)_85%)]" />
          <Container className="w-full pb-12 text-center sm:pb-16">
            <p className="type-label !text-paper">{dict.home.latest}</p>
            <h2 className="type-display mt-2 text-[clamp(2.5rem,6vw,5.5rem)] text-paper">{featured.name[locale]}</h2>
            <p className="mx-auto mt-3 max-w-[40rem] text-lead text-paper/85">{featured.summary[locale]}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href={projectHref(featured.slug, locale)} {...newTab} className="btn !border-paper !bg-paper !text-ink">
                {dict.home.viewProject}
              </Link>
              {banner.video && (
                <Link href={`/${locale}${banner.video}`} {...newTab} className="btn-outline !border-paper !text-paper hover:!bg-paper hover:!text-ink">
                  {dict.home.watchVideo}
                </Link>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* All projects as tiles */}
      <section id="projekte" className="scroll-mt-16 py-24">
        <Container>
          <h2 className="type-h2">{dict.home.allProjects}</h2>
          {(["vehicle", "model"] as const).map((cat) => (
            <div key={cat}>
              <h3 className="type-label mt-10">{cat === "vehicle" ? dict.home.vehicles : dict.home.models}</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {projects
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

      {/* Defence projects: confidential, so only placeholders */}
      <section className="theme-dark py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="type-h2">{dict.home.defenceTitle}</h2>
            <p className="max-w-[44ch] text-fg-soft">{dict.home.defenceIntro}</p>
          </div>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: defence.count }, (_, i) => (
              <li key={i}>
                <Link href={`/${locale}/contact`} className="lift group flex h-full flex-col overflow-hidden rounded-card bg-panel">
                  <span className="hatch relative flex aspect-[16/10] items-center justify-center text-fg-soft">
                    <LockIcon />
                  </span>
                  <span className="flex flex-1 items-end justify-between gap-4 p-5 sm:p-6">
                    <span>
                      <span className="type-h3 block text-[1.25rem]">{dict.home.defenceTile}</span>
                      <span className="mt-1.5 block text-small text-fg-soft">{dict.home.defenceNote}</span>
                    </span>
                    <span className="arrow" aria-label={dict.home.defenceAsk}>
                      <Chevron dir="right" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Contact */}
      <section className="stage overflow-hidden py-24 sm:py-28">
        <Container className="flex flex-wrap items-center justify-between gap-10">
          <div className="flex-[1_1_28rem]">
            <Eyebrow>{dict.nav.contact}</Eyebrow>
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
