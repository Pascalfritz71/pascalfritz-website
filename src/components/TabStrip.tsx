"use client";

import { useEffect, useRef } from "react";

/** Tabs of the eight assemblies. On narrow screens the strip scrolls so the current tab is in view. */
export function TabStrip({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const strip = ref.current;
    const tab = strip?.querySelector<HTMLElement>("[aria-current]");
    if (strip && tab) strip.scrollLeft = tab.offsetLeft - strip.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
  }, []);
  return (
    <nav ref={ref} aria-label={label} className="strip mx-auto mt-2 flex max-w-page gap-2 overflow-x-auto px-5 sm:px-8 xl:max-w-[88rem] xl:flex-wrap xl:justify-center xl:gap-1.5">
      {children}
    </nav>
  );
}
