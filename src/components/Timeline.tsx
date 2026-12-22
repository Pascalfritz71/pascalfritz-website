import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { timeline } from "@/content/timeline";

export function Timeline({ locale }: { locale: Locale }) {
  return (
    <ol className="relative border-l-[1.5px] border-line-strong">
      {timeline.map((entry, i) => (
        <li
          key={i}
          className={`relative grid gap-1 pb-8 pl-7 last:pb-0 sm:grid-cols-[9rem_1fr_9rem] sm:gap-6 ${
            entry.upcoming ? "text-fg-soft" : ""
          }`}
        >
          <span
            aria-hidden
            className={`absolute top-[0.45rem] -left-[0.4rem] size-[0.7rem] rounded-full border-[1.5px] border-line-strong ${
              entry.upcoming ? "bg-night" : "border-cad bg-cad"
            }`}
          />
          <p className="type-label pt-0.5">{entry.when[locale] === "?" ? "" : entry.when[locale]}</p>
          <div>
            <h3 className="type-h3">{entry.title[locale]}</h3>
            <p className="prose-width mt-1 text-small text-fg-soft">{entry.body[locale]}</p>
          </div>
          {entry.image ? (
            <div className="relative mt-2 aspect-[4/3] w-36 overflow-hidden border border-line-strong bg-panel sm:mt-0">
              <Image src={entry.image} alt="" fill sizes="144px" className="object-cover" />
            </div>
          ) : (
            <span aria-hidden className="hidden sm:block" />
          )}
        </li>
      ))}
    </ol>
  );
}
