import Image from "next/image";

/**
 * A picture with caption.
 * - Photos (.jpg) fill the frame and open full size on click.
 * - CAD renders and product shots (.png) are shown whole on white.
 * - Without `src` a hatched placeholder.
 */
export function Figure({
  src,
  caption,
  pendingLabel,
  sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw",
  aspect = "aspect-[4/3]",
  hideCaption = false,
}: {
  src?: string;
  caption: string;
  pendingLabel: string;
  sizes?: string;
  aspect?: string;
  /** The picture says it already (geometry drawings with a title): caption only for screen readers */
  hideCaption?: boolean;
}) {
  const isPhoto = !!src && /\.jpe?g$/i.test(src);

  const frame = (
    <div className={`relative ${aspect} overflow-hidden rounded-card ${src && !isPhoto ? "bg-[#f3f3f4]" : "bg-panel"}`}>
      {src ? (
        <Image
          src={src}
          alt={caption}
          fill
          sizes={sizes}
          className={
            isPhoto
              ? "object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
              : hideCaption
                ? "object-contain"
                : src.startsWith("/images/diagrams/")
                  ? "object-contain p-3"
                  : "object-contain p-3 mix-blend-multiply"
          }
        />
      ) : (
        <div className="hatch flex h-full items-center justify-center p-6">
          <span className="rounded-md bg-panel px-2 py-1 type-label">{pendingLabel}</span>
        </div>
      )}
    </div>
  );

  return (
    <figure>
      {isPhoto ? (
        <a
          href={src}
          target="_blank"
          rel="noopener"
          className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {frame}
        </a>
      ) : (
        frame
      )}
      <figcaption className={hideCaption ? "sr-only" : "mt-2 text-small text-fg-soft"}>{caption}</figcaption>
    </figure>
  );
}
