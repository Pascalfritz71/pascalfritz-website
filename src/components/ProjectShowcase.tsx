"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Chevron, Stripes } from "./ui";
import { LineIcon } from "./LineIcon";

export type ShowcaseItem = {
  slug: string;
  name: string;
  meta: string;
  summary: string;
  href: string;
  cutout: string;
  cutoutAlt: string;
  facts: { value: string; label: string }[];
};

const factIcons = ["bolt", "spring", "cad"];

/**
 * The big stage on the home page: one project at a time, cut out on the studio background,
 * with round arrows to step through and a strip of thumbnails below.
 */
export function ProjectShowcase({
  items,
  labels,
}: {
  items: ShowcaseItem[];
  labels: { of: string; previous: string; next: string; highlights: string; viewProject: string };
}) {
  const [index, setIndex] = useState(0);
  const p = items[index];
  const go = (step: number) => setIndex((i) => (i + step + items.length) % items.length);

  return (
    <div>
      <div
        className="stage relative overflow-hidden rounded-stage px-5 py-6 sm:px-9 sm:py-8"
        aria-roledescription="carousel"
        aria-label={labels.highlights}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="type-display text-[clamp(1.875rem,3.4vw,3rem)]">{p.name}</h3>
            <p className="type-label mt-2">{p.meta}</p>
          </div>
          <p className="type-label" aria-live="polite">
            {index + 1} {labels.of} {items.length}
          </p>
        </div>

        <div className="mt-1 flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className="arrow max-sm:hidden">
            <Chevron dir="left" />
          </button>
          <div className="relative mx-auto aspect-[820/520] w-full max-w-[820px]">
            <Stripes width={240} bar={20} className="absolute right-[-6%] bottom-[14%] max-sm:hidden" />
            <span aria-hidden className="floor-shadow absolute inset-x-[14%] bottom-[5%] h-[12%]" />
            <Image
              key={p.slug}
              src={p.cutout}
              alt={p.cutoutAlt}
              fill
              sizes="(min-width: 1024px) 700px, 90vw"
              className="cutout object-contain p-[3%] motion-safe:animate-[fade-in_300ms_ease-out]"
              preload={index === 0}
            />
          </div>
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className="arrow max-sm:hidden">
            <Chevron dir="right" />
          </button>
        </div>

        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div className="max-w-[40rem]">
            <p>{p.summary}</p>
            <p className="type-label mt-4 !text-fg">{labels.highlights}</p>
            <ul className="mt-2.5 flex flex-wrap gap-x-7 gap-y-2.5">
              {p.facts.map((f, i) => (
                <li key={f.label} className="flex items-center gap-2.5">
                  <LineIcon name={factIcons[i % factIcons.length]} />
                  <span>
                    <b className="font-[700]">{f.value}</b> <span className="text-fg-soft">{f.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <Link href={p.href} className="btn">
            {labels.viewProject}
          </Link>
        </div>
      </div>

      {/* All projects as thumbnails: tap to show on the stage */}
      <ul className="strip mt-5 flex gap-3.5 overflow-x-auto pb-1">
        {items.map((item, i) => (
          <li key={item.slug} className="shrink-0">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              className="group block w-40 text-left sm:w-44"
            >
              <span
                className={`stage-tile relative block h-24 rounded-[0.625rem] transition-shadow sm:h-[6.5rem] ${
                  i === index ? "shadow-[inset_0_0_0_2px_var(--color-accent)]" : "group-hover:shadow-[inset_0_0_0_2px_var(--color-line-strong)]"
                }`}
              >
                <Image src={item.cutout} alt="" fill sizes="176px" className="object-contain p-[10%]" />
              </span>
              <span className={`type-label mt-2 block ${i === index ? "!text-cad" : "!text-fg"}`}>{item.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
