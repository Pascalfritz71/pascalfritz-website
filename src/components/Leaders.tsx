/**
 * Figures on thin leader lines pointing at a spot on the vehicle picture.
 * x/y: where the label sits, tx/ty: the point it points at, all in % of the box. Shown from 1280 px; narrower screens show the figures as a row below the picture instead.
 */
export function Leaders({ items }: { items: { value: string; label: string; x: number; y: number; tx: number; ty: number }[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 max-xl:hidden">
      <svg className="absolute inset-0 size-full overflow-visible">
        {items.map((l) => {
          const right = l.x > 50;
          return (
            <g key={l.label}>
              <line x1={`${right ? l.x - 1 : l.x + 1}%`} y1={`${l.y}%`} x2={`${l.tx}%`} y2={`${l.ty}%`} stroke="currentColor" strokeWidth="1" />
              <circle cx={`${l.tx}%`} cy={`${l.ty}%`} r="4" className="fill-accent" />
            </g>
          );
        })}
      </svg>
      {items.map((l) => {
        const right = l.x > 50;
        return (
          <div
            key={l.label}
            className={`absolute -translate-y-1/2 ${right ? "text-left" : "-translate-x-full text-right"}`}
            style={{ left: `${l.x}%`, top: `${l.y}%` }}
          >
            <div className="text-[1.625rem] leading-tight font-[800] whitespace-nowrap uppercase [font-stretch:110%]">{l.value}</div>
            <div className="text-small whitespace-nowrap text-fg-soft">{l.label}</div>
          </div>
        );
      })}
    </div>
  );
}
