"use client";

import { useEffect, useRef } from "react";

/** Muted, looping clip. Plays by itself unless the visitor prefers reduced motion. */
export function VideoClip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.pause();
    else video.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      controls
      preload="metadata"
      className="block aspect-video w-full bg-panel object-cover"
    />
  );
}
