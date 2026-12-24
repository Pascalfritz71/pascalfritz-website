"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import type { Demo } from "./CompcordeScene";

let webglCache: boolean | undefined;
function hasWebgl() {
  if (webglCache === undefined) {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      webglCache = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webglCache = false;
    }
  }
  return webglCache;
}
const subscribeNothing = () => () => {};

const Scene = dynamic(() => import("./CompcordeScene"), { ssr: false, loading: () => null });

export function CompcordeViewer(props: {
  steerLabel: string;
  suspLabel: string;
  loadingLabel: string;
  noWebglLabel: string;
  hint: string;
  steerNote: string;
  suspNote: string;
}) {
  const [demo, setDemo] = useState<Demo>(null);
  const webgl = useSyncExternalStore(subscribeNothing, hasWebgl, () => true);
  const box = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const button = (which: Exclude<Demo, null>, label: string) => (
    <button
      type="button"
      onClick={() => setDemo(which)}
      disabled={demo !== null}
      aria-pressed={demo === which}
      className={`rounded-md border-[1.5px] px-3.5 py-2 text-label font-[760] tracking-[0.04em] uppercase transition-colors disabled:cursor-default ${
        demo === which ? "border-accent text-accent" : "border-fg text-fg hover:bg-fg hover:text-paper disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-fg"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {button("steer", props.steerLabel)}
        {button("susp", props.suspLabel)}
      </div>
      <div ref={box} className="relative mx-auto mt-4 h-[22rem] max-w-[72rem] sm:h-[32rem] lg:h-[36rem]">
        {webgl ? (
          <Scene demo={demo} onDone={() => setDemo(null)} running={onScreen} loadingLabel={props.loadingLabel} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <p className="type-label max-w-xs text-center">{props.noWebglLabel}</p>
          </div>
        )}
      </div>
      <p className="mx-auto mt-2 max-w-[60ch] px-5 text-center text-small text-fg-soft" aria-live="polite">
        {demo === "steer" ? props.steerNote : demo === "susp" ? props.suspNote : props.hint}
      </p>
    </div>
  );
}
