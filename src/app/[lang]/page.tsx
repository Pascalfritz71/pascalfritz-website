import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import { alternates } from "@/lib/seo";
import { site } from "@/content/site";
import { defence, home, owner } from "@/content/portfolio";
import { projects, projectHref, type Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { Chevron, Container, Eyebrow, Stripes } from "@/components/ui";
import { Leaders } from "@/components/Leaders";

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
                <span className="block text-[1.125rem] leading-tight font-[800] [font-stretch:110%]">{f.value[locale]}</span>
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

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getDictionary();
  return { alternates: alternates(locale, "") };
}

export default async function Home() {
  const { locale, dict } = await getDictionary();
  const featured = projects.find((p) => p.banner) ?? projects[0];
  const banner = featured.banner;
  // Figures around the cut-out: the banner's own, or the project's facts on standard positions
  const spots = [
    { x: 22, y: 40, tx: 32, ty: 54 },
    { x: 78, y: 30, tx: 66, ty: 46 },
    { x: 78, y: 74, tx: 70, ty: 66 },
  ];
  const leaders = (banner?.leaders ?? featured.facts.slice(0, 3).map((f, i) => ({ ...f, ...spots[i] }))).map((l) => ({
    value: l.value[locale],
    label: l.label[locale],
    x: l.x,
    y: l.y,
    tx: l.tx,
    ty: l.ty,
  }));

  // Tells search engines who the page is about
  const person = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: owner.name,
      jobTitle: "Industrial Engineer",
      description: dict.meta.description,
      url: `${site.url}/${locale}`,
      image: `${site.url}${owner.portrait}`,
      ...(owner.linkedin && { sameAs: [owner.linkedin] }),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      {/* About me, kept short: who, what, portrait */}
      <section className="stage -mt-16 overflow-hidden pt-16">
        <Container className="flex flex-wrap items-center gap-x-14 gap-y-8 pt-8 pb-12 sm:pt-10 sm:pb-14">
          <div className="relative aspect-[4/5] w-44 shrink-0 overflow-hidden rounded-card border-4 border-[#f4f4f5] shadow-[0_18px_40px_rgb(0_0_0/0.2)] sm:w-64">
            <Image src={owner.portrait} alt={home.portraitAlt[locale]} fill preload sizes="(min-width: 640px) 256px, 176px" className="object-cover object-top" />
          </div>
          <div className="min-w-0 flex-[1_1_28rem]">
            <h1 className="type-display text-[clamp(2.25rem,4.4vw,4rem)]">{home.title[locale]}</h1>
            <p className="mt-3 text-lead text-fg-soft">{home.lead[locale]}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/${locale}/contact`} className="btn">{dict.nav.contact}</Link>
              {owner.cv && (
                <a href={owner.cv} target="_blank" className="btn-outline">
                  {dict.nav.cv}
                </a>
              )}
              {owner.linkedin && <a href={owner.linkedin} className="btn-outline" rel="me">LinkedIn</a>}
            </div>
          </div>
        </Container>
      </section>

      {/* Banner with the latest or largest project: cut out on the stage, figures on leader lines */}
      {banner && (
        <section className="stage overflow-hidden border-t border-line pt-12">
          <h2 className="type-h2 px-5 text-center text-[clamp(1.5rem,2.6vw,2.25rem)]">{featured.name[locale]}</h2>
          <Link
            href={projectHref(featured.slug, locale)}
            {...newTab}
            aria-label={`${dict.home.viewProject}: ${featured.name[locale]}`}
            className="group relative mx-auto mt-2 block aspect-[1180/640] w-[min(1180px,94%)]"
          >
            <Stripes width={260} bar={22} className="absolute right-[3%] bottom-[2%] max-md:hidden" />
            <span aria-hidden className="floor-shadow absolute inset-x-[26%] bottom-[9%] h-[9%]" />
            <Image
              src={featured.cutout}
              alt={featured.cutoutAlt[locale]}
              width={1253}
              height={991}
              preload
              sizes="(min-width: 1024px) 640px, 75vw"
              className="cutout absolute top-[52%] left-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none max-md:w-[72%]"
            />
            <Leaders items={leaders} />
          </Link>
          <dl className="mx-auto grid max-w-[56rem] grid-cols-2 gap-4 px-5 text-center md:grid-cols-4 xl:hidden">
            {leaders.map((l) => (
              <div key={l.label} className="flex flex-col-reverse">
                <dt className="text-small text-fg-soft">{l.label}</dt>
                <dd className="text-[1.375rem] leading-tight font-[800] [font-stretch:110%]">{l.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap justify-center gap-3 px-5 pt-8 pb-16">
            <Link href={projectHref(featured.slug, locale)} {...newTab} className="btn">{dict.home.viewProject}</Link>
            {banner.video && (
              <Link href={`/${locale}${banner.video}`} {...newTab} className="btn-outline">{dict.home.watchVideo}</Link>
            )}
          </div>
        </section>
      )}

      {/* All projects as tiles */}
      <section id="projekte" className="scroll-mt-16 py-24">
        <Container>
          <h2 className="type-h2">{dict.home.allProjects}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li key={p.slug}>
                <ProjectCard p={p} locale={locale} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Defence projects: confidential, so only placeholders */}
      <section className="theme-dark py-24">
        <Container>
          <h2 className="type-h2">{dict.home.defenceTitle}</h2>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {defence.tiles.map((t) => (
              <li key={t.image}>
                <Link href={`/${locale}/contact`} className="lift group flex h-full flex-col overflow-hidden rounded-card bg-panel">
                  <span className="hatch relative flex aspect-[16/10] items-center justify-center text-fg-soft">
                    <Image
                      src={t.image}
                      alt=""
                      width={t.width}
                      height={t.height}
                      sizes="(min-width: 1024px) 380px, 80vw"
                      className={`pointer-events-none select-none opacity-45 blur-[0.6px] ${t.width > t.height * 2 ? "w-[86%]" : "h-[80%] w-auto"}`}
                    />
                    <span className="absolute top-4 left-4 flex items-center gap-2 text-fg-soft">
                      <LockIcon />
                    </span>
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
            <li className="flex items-center sm:col-span-2 lg:col-span-1 lg:pl-6">
              <p className="max-w-[34ch] text-lead text-fg-soft">{dict.home.defenceIntro}</p>
            </li>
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
