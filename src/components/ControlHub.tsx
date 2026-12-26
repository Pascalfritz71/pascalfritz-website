// Page body of the 12 V control hub: wiring diagram, precharge step by step, protection.
import type { Locale } from "@/i18n/config";
import { hub } from "@/content/controlHub";
import { ControlSchematic } from "./ControlSchematic";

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
      {[1, 2, 3].map((i) => (
        <g key={i}>
          <line x1={X(s[i])} y1={y1 - 10} x2={X(s[i])} y2={y0} stroke="#cfd1d6" strokeWidth={1.5} strokeDasharray="4 5" />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx={(X(s[i]) + X(s[i + 1])) / 2} cy={y1 - 14} r={12} fill={HV} />
          <text x={(X(s[i]) + X(s[i + 1])) / 2} y={y1 - 9} textAnchor="middle" fontSize={14} fontWeight={800} fill="#fff">
            {i + 1}
          </text>
        </g>
      ))}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke="#26272b" strokeWidth={2} />
      <path d={`M${pts(curr)}`} fill="none" stroke="#26272b" strokeWidth={3} />
      <path d={`M${pts(volt)}`} fill="none" stroke={HV} strokeWidth={4} />
      <text x={X(0.4)} y={Y(0.56)} fontSize={15} fontWeight={700} fill={HV}>{hub.chart.voltage[locale]}</text>
      <text x={X(0.2)} y={Y(0.62)} fontSize={15} fontWeight={700} fill="#26272b">{hub.chart.current[locale]}</text>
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

const CONTACTORS = ["HV−", "PRE", "HV+"];

export function ControlHub({ locale }: { locale: Locale }) {
  const t = (l: { en: string; de: string }) => l[locale];
  return (
    <>
      {/* Wiring diagram */}
      <section aria-labelledby="schematic">
        <h2 id="schematic" className="type-h2">{t(hub.schematicTitle)}</h2>
        <p className="prose-width mt-3 text-fg-soft">{t(hub.schematicIntro)}</p>
        <div className="mt-8 overflow-x-auto rounded-card">
          <ControlSchematic locale={locale} />
        </div>
        <ol className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {hub.parts.map((p) => (
            <li key={p.n} className="grid grid-cols-[1.75rem_1fr] gap-3">
              <span aria-hidden className="flex size-7 items-center justify-center rounded-full bg-accent text-[0.8125rem] font-[800] text-white">{p.n}</span>
              <span>
                <span className="block font-[680]">{t(p.name)}</span>
                <span className="block text-small text-fg-soft">{t(p.role)}</span>
                <span className="block text-label text-fg-soft">{p.model}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Precharge */}
      <section aria-labelledby="precharge" className="mt-24">
        <h2 id="precharge" className="type-h2">{t(hub.prechargeTitle)}</h2>
        <p className="prose-width mt-3 text-fg-soft">{t(hub.prechargeWhy)}</p>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <ol className="grid gap-4 sm:grid-cols-2">
            {hub.steps.map((s, i) => (
              <li key={s.title.en} className="rounded-card bg-panel p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <span aria-hidden className="flex size-7 items-center justify-center rounded-full bg-accent text-[0.8125rem] font-[800] text-white">{i + 1}</span>
                    <span className="type-h3">{t(s.title)}</span>
                  </span>
                </div>
                <ul className="mt-3 flex gap-1.5" aria-label="Schütze">
                  {CONTACTORS.map((k) => {
                    const on = s.closed.includes(k);
                    return (
                      <li key={k} className={`rounded-full px-2.5 py-0.5 text-label font-[700] ${on ? "bg-accent text-white" : "border border-line-strong text-fg-soft"}`}>
                        {k}
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 text-small text-fg-soft">{t(s.body)}</p>
              </li>
            ))}
          </ol>
          <div>
            <PrechargeChart locale={locale} />
            <p className="mt-3 text-small text-fg-soft">
              {locale === "de" ? "Orange gefüllt: Schütz geschlossen." : "Filled orange: contactor closed."}
            </p>
          </div>
        </div>
      </section>

      {/* Protection */}
      <section aria-labelledby="protection" className="mt-24">
        <h2 id="protection" className="type-h2">{t(hub.protectionTitle)}</h2>
        <p className="prose-width mt-3 text-fg-soft">{t(hub.protectionIntro)}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hub.protections.map((p) => (
            <li key={p.title.en} className="rounded-card bg-panel p-5">
              <ProtectionIcon name={p.icon} />
              <h3 className="type-h3 mt-3">{t(p.title)}</h3>
              <p className="mt-1.5 text-small text-fg-soft">{t(p.body)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
