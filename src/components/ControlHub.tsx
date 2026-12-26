// Page body of the 12 V control hub: wiring diagram, precharge step by step, protection.
import type { L, Locale } from "@/i18n/config";
import { hub } from "@/content/controlHub";

const HV = "#ff5a1f";

/** Voltage at the controller rises while the charging current falls. Schematic. */
function PrechargeChart({ locale }: { locale: Locale }) {
  const W = 560;
  const H = 300;
  const x0 = 30;
  const x1 = 540;
  const y0 = 250;
  const y1 = 40;
  // step boundaries in fractions of the width: check, precharge, connect, ready
  const s = [0, 0.16, 0.62, 0.74, 1];
  const X = (f: number) => x0 + f * (x1 - x0);
  const Y = (v: number) => y0 - v * (y0 - y1);
  const pts = (f: (u: number) => number) =>
    Array.from({ length: 121 }, (_, i) => {
      const u = i / 120;
      return `${X(u).toFixed(1)} ${Y(f(u)).toFixed(1)}`;
    }).join(" L");
  const tau = 0.1;
  const volt = (u: number) => (u < s[1] ? 0 : u < s[3] ? 0.92 * (1 - Math.exp(-(u - s[1]) / tau)) : 0.97);
  const curr = (u: number) => (u < s[1] ? 0 : u < s[3] ? 0.8 * Math.exp(-(u - s[1]) / tau) : 0.02);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={hub.chart.voltage[locale]}>
      <rect width={W} height={H} rx={16} fill="#f6f6f7" />
      {[1, 3].map((i) => (
        <g key={i}>
          <line x1={X(s[i])} y1={y1 - 10} x2={X(s[i])} y2={y0} stroke="#cfd1d6" strokeWidth={1.5} strokeDasharray="4 5" />
        </g>
      ))}
      <text x={(X(s[1]) + X(s[2])) / 2} y={y1 - 14} textAnchor="middle" fontSize={15} fontWeight={800} fill="#26272b">{hub.chart.precharge[locale]}</text>
      <text x={X(s[3])} y={y1 - 14} textAnchor="middle" fontSize={15} fontWeight={800} fill="#26272b">{hub.chart.closed[locale]}</text>
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke="#26272b" strokeWidth={2} />
      <path d={`M${pts(curr)}`} fill="none" stroke="#26272b" strokeWidth={3} />
      <path d={`M${pts(volt)}`} fill="none" stroke={HV} strokeWidth={4} />
      <text x={X(0.36)} y={Y(0.66)} fontSize={15} fontWeight={700} fill={HV}>{hub.chart.voltage[locale]}</text>
      <text x={X(0.36)} y={Y(0.2)} fontSize={15} fontWeight={700} fill="#26272b">{hub.chart.current[locale]}</text>
      <text x={x1} y={y0 + 24} textAnchor="end" fontSize={13} fill="#6b6e75">{hub.chart.time[locale]} →</text>
      <text x={x0} y={y0 + 24} fontSize={13} fill="#6b6e75">{hub.chart.note[locale]}</text>
    </svg>
  );
}

function ProtectionIcon({ name }: { name: (typeof hub.protections)[number]["icon"] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="size-8 text-accent">
      {name === "stop" && (<><circle cx="16" cy="16" r="12" {...common} /><circle cx="16" cy="16" r="6" fill="currentColor" /></>)}
      {name === "bolt" && <path d="M18 3 L7 18 h8 l-2 11 L25 13 h-8 z" {...common} />}
      {name === "weld" && (<><rect x="4" y="11" width="24" height="12" rx="6" {...common} /><path d="M11 11 V7 M21 11 V7 M13 17 h6" {...common} /></>)}
      {name === "pulse" && <path d="M3 17 h6 l3 -7 l4 13 l3 -9 l2 3 h8" {...common} />}
      {name === "battery" && (<><rect x="4" y="9" width="22" height="14" rx="2" {...common} /><path d="M28 14 v4 M8 19 h4" {...common} /></>)}
      {name === "fuse" && (<><rect x="4" y="11" width="24" height="10" rx="2" {...common} /><path d="M8 16 h5 q3 -4 6 0 h5" {...common} /></>)}
    </svg>
  );
}


const num = "flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-[0.8125rem] font-[800] text-white";

/** The numbered parts of the wiring diagram, which is on the stage */
export function HubParts({ locale }: { locale: Locale }) {
  const t = (l: L) => l[locale];
  return (
    <section aria-labelledby="schematic" >
      <h2 id="schematic" className="type-h2">{t(hub.schematicTitle)}</h2>
      <p className="prose-width mt-3 text-fg-soft">{t(hub.schematicIntro)}</p>
      <ol className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {hub.parts.map((p) => (
          <li key={p.n} className="flex gap-3">
            <span aria-hidden className={num}>{p.n}</span>
            <span>
              <span className="block font-[680]">{t(p.name)}</span>
              <span className="block text-small text-fg-soft">{t(p.role)}</span>
              <span className="block text-label text-fg-soft">{p.model}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Design body: precharge, protection and drive modes, each with its text next to the picture */
export function HubDesign({ locale }: { locale: Locale }) {
  const t = (l: L) => l[locale];
  const row = "grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10";
  return (
    <div className="space-y-14">
      <section aria-labelledby="precharge" className="border-t border-line-strong pt-5">
        <div className={row}>
          <div>
            <h3 id="precharge" className="type-h3">{t(hub.prechargeTitle)}</h3>
            <p className="mt-1.5 text-fg-soft">{t(hub.prechargeWhy)}</p>
          </div>
          <PrechargeChart locale={locale} />
        </div>
      </section>

      <section aria-labelledby="protection" className="border-t border-line-strong pt-5">
        <h3 id="protection" className="type-h3">{t(hub.protectionTitle)}</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {hub.protections.map((p) => (
            <li key={p.title.en} className="flex gap-4 rounded-card bg-panel p-5">
              <span className="shrink-0"><ProtectionIcon name={p.icon} /></span>
              <div>
                <h4 className="type-h3">{t(p.title)}</h4>
                <p className="mt-1 text-small text-fg-soft">{t(p.body)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="modes" className="border-t border-line-strong pt-5">
        <h3 id="modes" className="type-h3">{t(hub.modesTitle)}</h3>
        <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {hub.modes.map((m) => (
            <div key={m.name.en} className="rounded-card bg-panel p-4">
              <dt className="type-label">{t(m.name)}</dt>
              <dd className="mt-1 text-[1.25rem] leading-tight font-[800] whitespace-nowrap">{t(m.speed)}</dd>
              <dd className="text-small text-fg-soft">{t(m.current)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
