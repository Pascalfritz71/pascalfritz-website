"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import type { Hotspot } from "./Scene";

// Some browsers have WebGL switched off (e.g. hardware acceleration disabled on a work laptop).
// They get a short note instead of the 3D model; the rest of the page works as usual.
let webglCache: boolean | undefined;
function hasWebgl() {
  if (webglCache === undefined) {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      webglCache = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext(); // free the test context right away
    } catch {
      webglCache = false;
    }
  }
  return webglCache;
}
const subscribeNothing = () => () => {};

// three.js needs WebGL, so the scene only loads in the browser
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => null,
});

export function KartViewer(props: {
  modelUrl: string | null;
  modelRotation?: [number, number, number];
  hotspots: Hotspot[];
  loadingLabel: string;
  noWebglLabel: string;
  suspensionLabel: string;
}) {
  const { suspensionLabel, ...sceneProps } = props;
  const router = useRouter();
  const [playing, setPlaying] = useState(false);
  const webgl = useSyncExternalStore(subscribeNothing, hasWebgl, () => true);

  // Only draw frames while the viewer is on screen and no assembly popup covers it
  const behindPopup = /\/projects\/ekart\/[^/]+$/.test(usePathname());
  const box = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webgl) {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <p className="type-label max-w-xs text-center">{props.noWebglLabel}</p>
      </div>
    );
  }

  return (
    <div ref={box} className="absolute inset-0">
      <Scene
        {...sceneProps}
        running={onScreen && !behindPopup}
        onNavigate={(href) => router.push(href, { scroll: false })}
        suspensionPlaying={playing}
        onSuspensionDone={() => setPlaying(false)}
      />
      {props.modelUrl && (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          disabled={playing}
          aria-pressed={playing}
          className="absolute top-4 right-[11%] z-30 flex items-center gap-2 rounded-md border-[1.5px] border-fg bg-night/70 px-3.5 py-2 text-label font-[760] tracking-[0.04em] text-fg uppercase transition-colors hover:bg-fg hover:text-night disabled:cursor-default disabled:border-accent disabled:text-accent disabled:hover:bg-night/70"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 8c1.2 0 1.2-3 2.5-3S5 11 6.3 11 7.7 5 9 5s1.3 6 2.6 6S13.8 8 15 8" />
          </svg>
          {suspensionLabel}
        </button>
      )}
    </div>
  );
}
