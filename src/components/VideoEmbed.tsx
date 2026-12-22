"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * YouTube video that loads only after a click, so nothing goes to Google before the visitor decides.
 * Before the click: a local photo, a play button and a short note.
 */
export function VideoEmbed({
  id,
  title,
  poster,
  playLabel,
  notice,
}: {
  id: string;
  title: string;
  poster: string;
  playLabel: string;
  notice: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-card bg-panel">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex size-full flex-col items-center justify-center gap-4 p-6 text-center"
        >
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover opacity-45" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10" />
          <span
            aria-hidden
            className="relative flex size-16 items-center justify-center rounded-full border-2 border-fg bg-night/60 transition-colors group-hover:border-accent group-hover:text-accent sm:size-20"
          >
            <svg viewBox="0 0 24 24" className="ml-1 size-7 sm:size-8" fill="currentColor">
              <path d="M7 4.5v15l12.5-7.5z" />
            </svg>
          </span>
          <span className="relative text-small font-[620]">{playLabel}</span>
          <span className="relative max-w-md text-label text-fg-soft">{notice}</span>
        </button>
      )}
    </div>
  );
}
