import { alternates } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { getProject, projectHref, projects } from "@/content/projects";
import { VideoClip } from "@/components/VideoClip";
import { VideoEmbed } from "@/components/VideoEmbed";
import { Chevron, Container, Eyebrow, Stripes } from "@/components/ui";
import { imageSize } from "@/lib/imageSize";
import { CompcordeViewer } from "@/components/viewer/CompcordeViewer";

// One project besides the e-kart (which has its own pages): /en/projects/compcorde

export async function generateStaticParams() {
  return projects.filter((p) => p.page).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p?.page) return {};
  const { locale } = await getDictionary();
  return { title: p.name[locale], description: p.summary[locale], alternates: alternates(locale, `/projects/${slug}`) };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p?.page) notFound();
  const { locale, dict } = await getDictionary();
  const page = p.page;
  const heroSize = p.heroPhoto ? imageSize(p.heroPhoto.src) : null;
  const heroRatio = heroSize ? `${heroSize.width} / ${heroSize.height}` : "3 / 4";
  const i = projects.indexOf(p);
  const previous = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const category = p.category === "vehicle" ? dict.home.vehicles : dict.home.models;

  // with a 3D model the video sits next to the intro, so the model follows right after
  const introVideo = !!(page.viewer && page.video);
  const sideMedia = introVideo || !!page.clip;
  const galleryBlock = page.gallery && page.gallery.length > 0 && (
        <section className="py-24">
          <Container>
            <h2 className="type-h2">{dict.project.photos}</h2>
            <div className="mt-9 grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {page.gallery.map((ph) => (
                <figure key={ph.src}>
                  <a href={ph.src} target="_blank" rel="noopener" className="group relative block aspect-[4/3] overflow-hidden rounded-card">
                    <Image src={ph.src} alt={ph.caption[locale]} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none" />
                  </a>
                  <figcaption className="mt-2 text-small text-fg-soft">{ph.caption[locale]}</figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>
        );

  return (
    <>
      {/* The project cut out on the stage */}
      <section className="stage -mt-16 overflow-hidden pt-16">
        <Container className="pt-6">
          <Link href={`/${locale}#projekte`} className="link text-small text-fg-soft">{dict.project.all}</Link>
        </Container>
        <div className="px-5 pt-6 text-center">
          <p className="type-label">
            {category}
            {p.year && `, ${p.year[locale]}`}
          </p>
          <h1 className="type-display mt-2">{p.name[locale]}</h1>
          <p className="mx-auto mt-4 max-w-[42ch] text-lead text-fg-soft">{p.summary[locale]}</p>
        </div>
        <div className={`relative mx-auto w-[min(1100px,94%)] ${p.heroPhoto ? "aspect-[1100/700] max-sm:aspect-[4/5]" : "aspect-[1100/560]"}`}>
          <Link href={projectHref(previous.slug, locale)} aria-label={`${dict.home.previous}: ${previous.name[locale]}`} className="arrow absolute top-1/2 left-0 z-10 -translate-y-1/2">
            <Chevron dir="left" />
          </Link>
          <Link href={projectHref(next.slug, locale)} aria-label={`${dict.home.next}: ${next.name[locale]}`} className="arrow absolute top-1/2 right-0 z-10 -translate-y-1/2">
            <Chevron dir="right" />
          </Link>
          <Stripes width={240} bar={20} className="absolute right-[10%] bottom-[14%] max-md:hidden" />
          {!p.heroPhoto && <span aria-hidden className="floor-shadow absolute inset-x-[24%] bottom-[7%] h-[10%]" />}
          {p.heroPhoto ? (
            <div className="absolute inset-y-[3%] left-1/2 -translate-x-1/2 overflow-hidden rounded-card shadow-[0_24px_48px_-20px_rgb(0_0_0/0.45)]" style={{ aspectRatio: heroRatio }}>
              <Image src={p.heroPhoto.src} alt={p.heroPhoto.alt[locale]} fill preload sizes="(min-width: 1024px) 480px, 60vw" className="object-cover" />
            </div>
          ) : (
            <Image src={p.cutout} alt={p.cutoutAlt[locale]} fill preload sizes="(min-width: 1024px) 640px, 70vw" className="cutout object-contain px-[18%] py-[4%]" />
          )}
        </div>
        <Container className="pb-14">
          <dl className="mx-auto flex max-w-[44rem] flex-wrap justify-center gap-x-12 gap-y-4 border-t border-line-strong pt-5">
            {p.facts.map((f) => (
              <div key={f.label.en} className="flex flex-col-reverse text-center">
                <dt className="mt-1 text-small text-fg-soft">{f.label[locale]}</dt>
                <dd className="text-[1.75rem] leading-tight font-[800] [font-stretch:110%]">{f.value[locale]}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Intro and what makes it special, each next to a photo */}
      <section className="py-24">
        <Container className={sideMedia ? "grid items-start gap-10 lg:grid-cols-12 lg:gap-12" : ""}>
          <div className={sideMedia ? "lg:col-span-6" : ""}>
          <div className="max-w-[46rem] space-y-4 text-lead">
            {page.intro.map((line) => (
              <p key={line.en}>{line[locale]}</p>
            ))}
          </div>
          {page.links && (
            <ul className="mt-8 flex flex-wrap gap-3">
              {page.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} className="btn">
                    {l.label[locale]}
                    <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M5 11l6-6M6 5h5v5" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
          </div>
          {introVideo && page.video && (
            <figure className="lg:col-span-6">
              <VideoEmbed id={page.video.id} title={page.video.title} poster={page.video.poster} playLabel={dict.video.play} notice={dict.video.notice} />
              <figcaption className="mt-3 text-small text-fg-soft">
                {dict.video.by} <span className="font-[650] text-fg">{page.video.channel}</span>, {page.video.date[locale]}, {page.video.length} min.{" "}
                <a href={`https://www.youtube.com/watch?v=${page.video.id}`} className="link">
                  {dict.video.watchOn}
                </a>
              </figcaption>
            </figure>
          )}
          {page.clip && (
            <figure className="lg:col-span-6">
              <div className="overflow-hidden rounded-card">
                <VideoClip src={page.clip.src} poster={page.clip.poster} label={page.clip.caption[locale]} />
              </div>
              <figcaption className="mt-3 text-small text-fg-soft">{page.clip.caption[locale]}</figcaption>
            </figure>
          )}
          {page.highlights?.map((h, n) => (
            <div key={h.title.en} className={`mt-16 flex flex-wrap items-center gap-x-14 gap-y-7 ${sideMedia ? "lg:col-span-12 lg:mt-6" : ""} ${n % 2 ? "flex-row-reverse" : ""}`}>
              {h.image && <HighlightImage src={h.image} />}
              <div className="flex-[1_1_24rem]">
                <h2 className="type-h2 text-[clamp(1.5rem,2.4vw,2.125rem)]">{h.title[locale]}</h2>
                <p className="mt-4 text-fg-soft">{h.body[locale]}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* Interactive 3D model with the mechanisms */}
      {page.viewer && (
        <section className="stage py-20">
          <Container>
            <h2 className="type-h2">{page.viewer.title[locale]}</h2>
            <p className="mt-4 max-w-[62ch] text-fg-soft">{page.viewer.text[locale]}</p>
          </Container>
          <div className="mt-8">
            <CompcordeViewer
              steerLabel={page.viewer.steer[locale]}
              suspLabel={page.viewer.susp[locale]}
              steerNote={page.viewer.steerNote[locale]}
              suspNote={page.viewer.suspNote[locale]}
              hint={page.viewer.hint[locale]}
              loadingLabel={dict.kart.viewerLoading}
              noWebglLabel={dict.kart.viewerNoWebgl}
            />
          </div>
        </section>
      )}

      {/* With a 3D model, the photos follow it directly */}
      {page.viewer && galleryBlock}

      {/* Key data, response and video */}
      {(page.specs || page.features || page.stats || (page.video && !introVideo)) && (
        <section className="theme-dark py-24">
          <Container>
            {page.specs && (
              <>
                <h2 className="type-h2">{dict.project.facts}</h2>
                <dl className="mt-8 grid border-t border-line md:grid-cols-2 md:gap-x-12">
                  {page.specs.map((f) => (
                    <div key={f.label.en} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3.5 sm:grid-cols-[11rem_1fr]">
                      <dt className="text-fg-soft">{f.label[locale]}</dt>
                      <dd className="font-[560]">{f.value[locale]}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            {page.features && (
              <div className={page.specs ? "mt-16" : ""}>
                <h3 className="type-h3">{dict.project.features}</h3>
                <ul className="mt-6 grid gap-x-12 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {page.features.map((f) => (
                    <li key={f.en} className="flex gap-3">
                      <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{f[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {page.stats && (
              <div className={page.specs ? "mt-16" : ""}>
                <Eyebrow>
                  {dict.project.statsTitle}, {page.stats.asOf[locale]}
                </Eyebrow>
                <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
                  {page.stats.items.map((f) => (
                    <div key={f.label.en} className="flex flex-col-reverse justify-end border-t border-line-strong pt-4">
                      <dt className="mt-1 text-small text-fg-soft">{f.label[locale]}</dt>
                      <dd className="text-[1.75rem] leading-tight font-[800] [font-stretch:110%]">{f.value[locale]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {page.video && !introVideo && (
              <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-8">
                  <VideoEmbed id={page.video.id} title={page.video.title} poster={page.video.poster} playLabel={dict.video.play} notice={dict.video.notice} />
                </div>
                <div className="lg:col-span-4">
                  <p className="type-label">{dict.video.by}</p>
                  <p className="type-h3 mt-1">{page.video.channel}</p>
                  <p className="mt-3 text-fg-soft">{{ en: `“${page.video.title}”`, de: `„${page.video.title}“`, fr: `« ${page.video.title} »` }[locale]}</p>
                  <p className="mt-2 text-small text-fg-soft">
                    {page.video.date[locale]}, {page.video.length} min
                  </p>
                  <a href={`https://www.youtube.com/watch?v=${page.video.id}`} className="link mt-4 inline-block text-small">
                    {dict.video.watchOn}
                  </a>
                </div>
              </div>
            )}
          </Container>
        </section>
      )}

      {/* More photos */}
      {!page.viewer && galleryBlock}

      {/* Next project */}
      <section className="stage py-20">
        <Container>
          <Link href={projectHref(next.slug, locale)} className="group flex flex-wrap items-center justify-between gap-8 rounded-stage bg-white/35 p-7 sm:p-10">
            <div>
              <p className="type-label">{dict.project.nextProject}</p>
              <p className="type-display mt-2 text-[clamp(2rem,4vw,3.5rem)]">{next.name[locale]}</p>
              <p className="mt-3 max-w-[40ch] text-fg-soft">{next.summary[locale]}</p>
              <span className="mt-5 flex items-center gap-3 font-[620]">
                <span className="arrow"><Chevron dir="right" /></span>
                {dict.home.viewProject}
              </span>
            </div>
            <Image src={next.cutout} alt="" width={1100} height={800} sizes="360px" className="cutout h-56 w-auto max-w-full object-contain" />
          </Link>
        </Container>
      </section>
    </>
  );
}

/** A highlight photo in its own format, so portrait photos are not cut off */
function HighlightImage({ src }: { src: string }) {
  const size = imageSize(src);
  const portrait = size ? size.height > size.width : false;
  return (
    <div
      className={`relative overflow-hidden rounded-card ${portrait ? "mx-auto w-full max-w-[22rem] flex-[0_1_22rem]" : "flex-[1_1_26rem]"}`}
      style={{ aspectRatio: size ? `${size.width} / ${size.height}` : "4 / 3" }}
    >
      <Image src={src} alt="" fill sizes={portrait ? "(min-width: 1024px) 420px, 100vw" : "(min-width: 1024px) 560px, 100vw"} className="object-cover" />
    </div>
  );
}
