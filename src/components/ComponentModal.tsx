"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Popup for an assembly opened from the kart page.
 * Closes on a click beside the panel, on Escape and with the close button; all three go one step back
 * in the history, so the overview reappears exactly where it was and the browser's back button does the same.
 */
export function ComponentModal({ closeLabel, children }: { closeLabel: string; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const leaving = useRef(false);
  const pressedBeside = useRef(false);
  const active = useRef(false);

  // Open as a modal dialog: focus moves inside, the page behind is inert.
  // When the popup goes away, Next keeps it hidden for back/forward instead of removing it,
  // so it has to be closed here as well; afterwards focus returns to the tile or number that opened it.
  useEffect(() => {
    const d = dialog.current;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    active.current = true;
    leaving.current = false;
    if (d && !d.open) d.showModal();
    return () => {
      active.current = false;
      if (d?.open) d.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  // Previous/next swap the component inside the popup: start it at the top
  useEffect(() => {
    leaving.current = false;
    dialog.current?.scrollTo({ top: 0 });
  }, [pathname]);

  const close = () => {
    if (!active.current || leaving.current) return;
    leaving.current = true;
    router.back();
  };

  // The dialog covers the whole window; the panel sits inside it. A click that starts and ends
  // on the dialog itself (not on the panel, not on its scrollbar) is a click beside the popup.
  const isBeside = (e: React.MouseEvent<HTMLDialogElement> | React.PointerEvent<HTMLDialogElement>) =>
    e.target === e.currentTarget && e.clientX < e.currentTarget.clientWidth;

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`title-${pathname.split("/").pop()}`}
      onClose={close}
      onPointerDown={(e) => {
        pressedBeside.current = isBeside(e);
      }}
      onClick={(e) => {
        if (pressedBeside.current && isBeside(e)) close();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent px-2 pt-4 pb-10 text-fg backdrop:bg-[#1d1e22]/70 backdrop:backdrop-blur-[3px] sm:px-6 sm:pt-8 lg:px-10 lg:pt-12"
    >
      <div className="modal-panel relative mx-auto max-w-[68rem] overflow-x-clip rounded-stage bg-night shadow-[0_30px_90px_-20px_rgb(0_0_0/0.55)]">
        <div className="sticky top-0 z-20 flex h-0 items-start justify-end">
          <button
            type="button"
            onClick={close}
            className="mt-3 mr-3 flex items-center gap-2 rounded-md border-[1.5px] border-fg bg-night/85 px-3 py-2 text-label font-[760] tracking-[0.04em] text-fg uppercase backdrop-blur transition-colors hover:bg-fg hover:text-night sm:mr-4"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
            </svg>
            {closeLabel}
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
