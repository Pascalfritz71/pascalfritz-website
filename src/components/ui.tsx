// Small building blocks of the design: retro stripes, the round arrow, section labels.

/** Three slanted stripes in red, orange and cream: the one ornament of the site */
export function Stripes({ width = 220, bar = 22, className = "" }: { width?: number; bar?: number; className?: string }) {
  return (
    <div aria-hidden className={`flex -skew-x-[28deg] flex-col gap-[5px] ${className}`} style={{ width }}>
      <span className="block bg-stripe-1" style={{ height: bar }} />
      <span className="block bg-stripe-2" style={{ height: bar }} />
      <span className="block bg-stripe-3" style={{ height: bar }} />
    </div>
  );
}

/** Chevron inside the round orange arrow */
export function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d={dir === "left" ? "M14 6l-6 6 6 6" : "M10 6l6 6-6 6"} />
    </svg>
  );
}

/** Small orange label above a heading */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="type-label mb-3 !text-cad">{children}</p>;
}

/** Content width with the page padding */
export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-page px-5 sm:px-8 ${className}`}>{children}</div>;
}
