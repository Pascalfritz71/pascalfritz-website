import type { Locale, L } from "@/i18n/config";
import { schematic } from "@/content/schematic";

/**
 * Simplified wiring diagrams for the website, based on "GO KART Schaltplan" Rev. I
 * and the wiring book of 27.11.2026. No pin numbers, no test procedures.
 * Orange = high-voltage side (battery minus), cyan = 12 V side.
 */

const HV = "var(--color-hv)";
const LV = "var(--color-cad)";
const INK = "var(--color-fg)";
const SOFT = "var(--color-fg-soft)";
const BOX = "var(--color-panel-hi)";

function T({
  x,
  y,
  children,
  anchor = "middle",
  size = 14,
  weight = 500,
  fill = INK,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  weight?: number;
  fill?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={fill}>
      {children}
    </text>
  );
}

/** Horizontal fuse */
const Fuse = ({ x, y, w = 50, color = INK }: { x: number; y: number; w?: number; color?: string }) => (
  <g>
    <rect x={x} y={y - 9} width={w} height={18} fill={BOX} stroke={color} strokeWidth={1.6} />
    <line x1={x} y1={y} x2={x + w} y2={y} stroke={color} strokeWidth={1.2} />
  </g>
);

/** Horizontal normally-open contact from x to x+w */
const Contact = ({ x, y, w = 50, color, width = 2 }: { x: number; y: number; w?: number; color: string; width?: number }) => (
  <g stroke={color} strokeWidth={width} strokeLinecap="round" fill="none">
    <line x1={x} y1={y} x2={x + w * 0.78} y2={y - 18} />
    <circle cx={x} cy={y} r={2.5} fill={color} stroke="none" />
    <circle cx={x + w} cy={y} r={2.5} fill={color} stroke="none" />
  </g>
);

/** Vertical normally-open contact from y to y+h */
const VContact = ({ x, y, h = 36, color }: { x: number; y: number; h?: number; color: string }) => (
  <g stroke={color} strokeWidth={2} strokeLinecap="round" fill="none">
    <line x1={x} y1={y} x2={x - 16} y2={y + h * 0.8} />
    <circle cx={x} cy={y} r={2.5} fill={color} stroke="none" />
    <circle cx={x} cy={y + h} r={2.5} fill={color} stroke="none" />
  </g>
);

const Dot = ({ x, y, color }: { x: number; y: number; color: string }) => <circle cx={x} cy={y} r={4} fill={color} />;

export function HvDiagram({ locale }: { locale: Locale }) {
  const l = (t: L) => t[locale];
  const w = 5;
  return (
    <svg viewBox="0 0 1000 400" role="img" className="block h-auto w-full min-w-[860px]" aria-label={l({
      en: "High-voltage circuit: battery plus through the QS10 connector, the HV+ contactor and fuse F1 to the controller. A precharge branch with F2, R1 and the PRE contactor bridges HV+. Battery minus runs through the current sensor A3 and the HV− contactor. The controller drives the motor and supplies cooling and light.",
      de: "Hochvolt-Kreis: Akku-Plus über den Stecker QS10, das Schütz HV+ und die Sicherung F1 zum Controller. Ein Vorladezweig mit F2, R1 und dem Schütz PRE überbrückt HV+. Akku-Minus läuft durch den Stromsensor A3 und das Schütz HV−. Der Controller treibt den Motor und versorgt Kühlung und Licht.",
    })}>
      {/* battery */}
      <rect x={20} y={40} width={150} height={300} fill={BOX} stroke={INK} strokeWidth={1.6} />
      <T x={95} y={72} weight={700} size={16}>{l({ en: "Battery", de: "Akku" })}</T>
      <g stroke={INK} strokeWidth={2}>
        <line x1={70} y1={150} x2={120} y2={150} />
        <line x1={82} y1={162} x2={108} y2={162} strokeWidth={5} />
        <line x1={70} y1={174} x2={120} y2={174} />
        <line x1={82} y1={186} x2={108} y2={186} strokeWidth={5} />
      </g>
      <T x={95} y={225}>96 V · 90 Ah</T>
      <T x={95} y={245} fill={SOFT} size={13}>26S18P</T>
      <T x={158} y={96} anchor="end" weight={700}>+</T>
      <T x={158} y={306} anchor="end" weight={700}>−</T>

      {/* plus rail */}
      <line x1={170} y1={90} x2={215} y2={90} stroke={HV} strokeWidth={w} strokeLinecap="round" />
      <rect x={215} y={80} width={30} height={20} fill={BOX} stroke={INK} strokeWidth={1.6} />
      <line x1={245} y1={90} x2={350} y2={90} stroke={HV} strokeWidth={w} />
      <Dot x={300} y={90} color={HV} />
      <Contact x={350} y={90} w={60} color={HV} width={w} />
      <T x={380} y={48} weight={700}>HV+</T>
      <T x={380} y={64} fill={SOFT} size={12.5}>{l({ en: "contactor", de: "Schütz" })}</T>
      <line x1={410} y1={90} x2={520} y2={90} stroke={HV} strokeWidth={w} />
      <Dot x={470} y={90} color={HV} />
      <Fuse x={520} y={90} w={70} color={HV} />
      <T x={555} y={66} weight={700}>F1 · 500 A</T>
      <line x1={590} y1={90} x2={700} y2={90} stroke={HV} strokeWidth={w} strokeLinecap="round" />

      {/* precharge branch */}
      <polyline points="300,90 300,180 315,180" fill="none" stroke={HV} strokeWidth={2.4} />
      <Fuse x={315} y={180} w={36} color={HV} />
      <line x1={351} y1={180} x2={368} y2={180} stroke={HV} strokeWidth={2.4} />
      <rect x={368} y={171} width={50} height={18} fill={BOX} stroke={HV} strokeWidth={1.6} />
      <line x1={418} y1={180} x2={430} y2={180} stroke={HV} strokeWidth={2.4} />
      <Contact x={430} y={180} w={30} color={HV} />
      <polyline points="460,180 470,180 470,90" fill="none" stroke={HV} strokeWidth={2.4} />
      <T x={333} y={212} size={13}>F2 · 5 A</T>
      <T x={393} y={160} size={13}>R1 · 47 Ω</T>
      <T x={447} y={212} size={13}>PRE</T>
      <T x={385} y={236} fill={SOFT} size={12.5}>{l({ en: "precharge branch", de: "Vorladezweig" })}</T>

      {/* minus rail */}
      <line x1={170} y1={300} x2={215} y2={300} stroke={HV} strokeWidth={w} strokeLinecap="round" />
      <rect x={215} y={290} width={30} height={20} fill={BOX} stroke={INK} strokeWidth={1.6} />
      <line x1={245} y1={300} x2={410} y2={300} stroke={HV} strokeWidth={w} />
      <ellipse cx={320} cy={300} rx={11} ry={24} fill="none" stroke={LV} strokeWidth={3} />
      <T x={320} y={346} weight={700} fill={LV}>A3</T>
      <T x={320} y={363} size={12.5} fill={SOFT}>{l({ en: "current sensor", de: "Stromsensor" })}</T>
      <Contact x={410} y={300} w={60} color={HV} width={w} />
      <T x={440} y={258} weight={700}>HV−</T>
      <T x={440} y={274} fill={SOFT} size={12.5}>{l({ en: "contactor", de: "Schütz" })}</T>
      <line x1={470} y1={300} x2={700} y2={300} stroke={HV} strokeWidth={w} strokeLinecap="round" />

      {/* connector QS10, mechanically coupled */}
      <line x1={230} y1={100} x2={230} y2={290} stroke={SOFT} strokeWidth={1.3} strokeDasharray="8 4 2 4" />
      <text transform="translate(220 195) rotate(-90)" textAnchor="middle" fontSize={12.5} fill={SOFT}>
        {l({ en: "QS10 battery connector", de: "QS10 Akkustecker" })}
      </text>

      {/* controller */}
      <rect x={700} y={40} width={150} height={300} fill={BOX} stroke={INK} strokeWidth={1.6} />
      <T x={775} y={196} weight={700} size={16}>Controller</T>
      <T x={775} y={216} fill={SOFT} size={13}>VESC Maxim+ 120</T>
      <T x={712} y={96} anchor="start" weight={700} size={13}>B+</T>
      <T x={712} y={306} anchor="start" weight={700} size={13}>B−</T>
      <T x={838} y={132} anchor="end" size={13}>U V W</T>
      <T x={838} y={266} anchor="end" size={13}>+12VA</T>

      {/* motor */}
      {[140, 152, 164].map((y) => (
        <line key={y} x1={850} y1={y} x2={902} y2={y} stroke={HV} strokeWidth={3.5} />
      ))}
      <circle cx={940} cy={152} r={38} fill={BOX} stroke={INK} strokeWidth={1.6} />
      <T x={940} y={150} weight={700} size={20}>M</T>
      <T x={940} y={168} size={13}>3~</T>
      <T x={940} y={212} weight={700} size={13}>QS165 V3</T>

      {/* 12 V loads on the HV side */}
      <polyline points="850,262 880,262 880,282" fill="none" stroke={HV} strokeWidth={2} />
      <rect x={870} y={282} width={120} height={54} fill={BOX} stroke={HV} strokeWidth={1.6} />
      <T x={930} y={304} size={13}>{l({ en: "Pump, fan", de: "Pumpe, Lüfter" })}</T>
      <T x={930} y={322} size={13}>{l({ en: "Light", de: "Licht" })}</T>
    </svg>
  );
}

export function LvDiagram({ locale }: { locale: Locale }) {
  const l = (t: L) => t[locale];
  const relays = [
    { x: 700, coil: "HV+", relay: l({ en: "Relay 1", de: "Relais 1" }) },
    { x: 800, coil: "HV−", relay: l({ en: "Relay 2", de: "Relais 2" }) },
    { x: 900, coil: "PRE", relay: l({ en: "Relay 3", de: "Relais 3" }) },
  ];
  return (
    <svg viewBox="0 0 1000 390" role="img" className="block h-auto w-full min-w-[860px]" aria-label={l({
      en: "12 V control: a 3S LiPo feeds fuse F11 and main switch S1 to the fuse strip X1. F8 supplies the ESP32 controller. F7 feeds the master switch S2 on the steering wheel; behind it the SAFE_12V line supplies the three relays for the contactor coils HV+, HV− and PRE. The ESP32 talks to the motor controller over isolated CAN and reads the current sensor A3.",
      de: "12-V-Steuerung: Ein 3S-LiPo speist über die Sicherung F11 und den Hauptschalter S1 die Sicherungsleiste X1. F8 versorgt die ESP32-Steuerung. F7 speist den Master-Schalter S2 am Lenkrad; dahinter versorgt die Leitung SAFE_12V die drei Relais für die Schützspulen HV+, HV− und PRE. Der ESP32 spricht über isolierten CAN mit dem Motorcontroller und liest den Stromsensor A3.",
    })}>
      {/* LiPo */}
      <rect x={20} y={45} width={120} height={72} fill={BOX} stroke={INK} strokeWidth={1.6} />
      <T x={80} y={76} weight={700} size={16}>LiPo 3S</T>
      <T x={80} y={97} fill={SOFT} size={13}>12 V</T>
      <line x1={140} y1={80} x2={175} y2={80} stroke={LV} strokeWidth={2.4} />
      <Fuse x={175} y={80} w={46} color={LV} />
      <T x={198} y={60} size={13}>F11 · 20 A</T>
      <line x1={221} y1={80} x2={250} y2={80} stroke={LV} strokeWidth={2.4} />
      <Contact x={250} y={80} w={44} color={LV} width={2.4} />
      <T x={272} y={44} size={13} weight={700}>S1</T>
      <T x={272} y={114} size={12.5} fill={SOFT}>{l({ en: "main switch", de: "Hauptschalter" })}</T>

      {/* bus X1 */}
      <line x1={294} y1={80} x2={960} y2={80} stroke={LV} strokeWidth={6} strokeLinecap="round" />
      <T x={960} y={64} anchor="end" weight={700} size={13}>{l({ en: "X1 fuse strip", de: "X1 Sicherungsleiste" })}</T>

      {/* 0 V */}
      <line x1={40} y1={117} x2={40} y2={360} stroke={INK} strokeWidth={1.6} />
      <line x1={40} y1={360} x2={960} y2={360} stroke={INK} strokeWidth={1.6} />
      <T x={960} y={382} anchor="end" fill={SOFT} size={12.5}>0 V (LiPo −)</T>

      {/* F8 -> ESP32 */}
      <line x1={420} y1={80} x2={420} y2={100} stroke={LV} strokeWidth={2} />
      <rect x={412} y={100} width={16} height={36} fill={BOX} stroke={LV} strokeWidth={1.6} />
      <line x1={420} y1={136} x2={420} y2={255} stroke={LV} strokeWidth={2} />
      <T x={434} y={123} anchor="start" size={13}>F8 · 3 A</T>

      {/* F7 -> master switch -> SAFE_12V */}
      <line x1={560} y1={80} x2={560} y2={100} stroke={LV} strokeWidth={2} />
      <rect x={552} y={100} width={16} height={36} fill={BOX} stroke={LV} strokeWidth={1.6} />
      <T x={574} y={123} anchor="start" size={13}>F7 · 7,5 A</T>
      <line x1={560} y1={136} x2={560} y2={152} stroke={LV} strokeWidth={2} />
      <VContact x={560} y={152} h={34} color={LV} />
      <T x={540} y={166} anchor="end" weight={700} size={13}>S2</T>
      <T x={540} y={182} anchor="end" size={12.5} fill={SOFT}>{l({ en: "master switch", de: "Master-Schalter" })}</T>
      <T x={540} y={197} anchor="end" size={12.5} fill={SOFT}>{l({ en: "on the wheel", de: "am Lenkrad" })}</T>
      <line x1={560} y1={186} x2={560} y2={255} stroke={LV} strokeWidth={2} />
      <Dot x={560} y={212} color={LV} />
      <line x1={560} y1={212} x2={900} y2={212} stroke={LV} strokeWidth={2.4} />
      <T x={630} y={204} weight={700} size={13} fill={LV}>SAFE_12V</T>

      {/* relays and coils */}
      {relays.map((r) => (
        <g key={r.coil}>
          <Dot x={r.x} y={212} color={LV} />
          <line x1={r.x} y1={212} x2={r.x} y2={226} stroke={LV} strokeWidth={2} />
          <VContact x={r.x} y={226} h={30} color={LV} />
          <T x={r.x + 8} y={254} anchor="start" size={12} fill={SOFT}>{r.relay}</T>
          <line x1={r.x} y1={256} x2={r.x} y2={272} stroke={LV} strokeWidth={2} />
          <rect x={r.x - 26} y={272} width={52} height={40} fill={BOX} stroke={INK} strokeWidth={1.6} />
          <T x={r.x} y={290} weight={700} size={13}>{r.coil}</T>
          <T x={r.x} y={305} size={11.5} fill={SOFT}>{l({ en: "coil", de: "Spule" })}</T>
          <line x1={r.x} y1={312} x2={r.x} y2={360} stroke={INK} strokeWidth={1.6} />
        </g>
      ))}

      {/* ESP32 */}
      <rect x={330} y={255} width={290} height={76} fill={BOX} stroke={LV} strokeWidth={1.8} />
      <T x={475} y={282} weight={700} size={15}>{l({ en: "ESP32 control unit", de: "ESP32-Steuerung" })}</T>
      <T x={475} y={302} size={12.5} fill={SOFT}>{l({ en: "start sequence, relays, monitoring", de: "Startablauf, Relais, Überwachung" })}</T>
      <T x={552} y={248} anchor="end" size={12} fill={SOFT}>{l({ en: "input", de: "Eingang" })}</T>
      <line x1={475} y1={331} x2={475} y2={360} stroke={INK} strokeWidth={1.6} />
      {/* relay control */}
      <polyline points="620,270 650,270 650,234 900,234" fill="none" stroke={LV} strokeWidth={1.4} strokeDasharray="5 4" />

      {/* signals in and out */}
      <line x1={250} y1={280} x2={330} y2={280} stroke={LV} strokeWidth={1.6} />
      <T x={244} y={278} anchor="end" size={13}>{l({ en: "CAN ↔ controller", de: "CAN ↔ Controller" })}</T>
      <T x={244} y={294} anchor="end" size={11.5} fill={SOFT}>{l({ en: "isolated in the controller", de: "im Controller isoliert" })}</T>
      <line x1={250} y1={318} x2={330} y2={318} stroke={LV} strokeWidth={1.6} />
      <T x={244} y={322} anchor="end" size={13}>{l({ en: "A3 current sensor", de: "A3 Stromsensor" })}</T>
    </svg>
  );
}

/** Wiring diagram block inside the drivetrain electronics panel */
export function Circuits({ locale }: { locale: Locale }) {
  return (
    <section id="schaltplan" className="mt-14 scroll-mt-6">
      <h3 className="type-h2 text-[clamp(1.375rem,2.4vw,1.75rem)]">{schematic.title[locale]}</h3>
      <p className="prose-width mt-3 text-fg-soft">{schematic.intro[locale]}</p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-small text-fg-soft">
        <li className="flex items-center gap-2"><span aria-hidden className="h-[4px] w-7 bg-hv" />{schematic.legend.hv[locale]}</li>
        <li className="flex items-center gap-2"><span aria-hidden className="h-[3px] w-7 bg-cad" />{schematic.legend.lv[locale]}</li>
        <li className="flex items-center gap-2"><span aria-hidden className="w-7 border-t-[1.5px] border-dashed border-fg-soft" />{schematic.legend.mech[locale]}</li>
      </ul>

      {[
        { part: schematic.hv, diagram: <HvDiagram locale={locale} /> },
        { part: schematic.lv, diagram: <LvDiagram locale={locale} /> },
      ].map(({ part, diagram }) => (
        <figure key={part.title.en} className="mt-8">
          <h4 className="type-h3">{part.title[locale]}</h4>
          <div className="mt-3 overflow-x-auto border border-line-strong bg-panel p-3 sm:p-5">{diagram}</div>
          <figcaption className="prose-width mt-3 text-small text-fg-soft">{part.caption[locale]}</figcaption>
        </figure>
      ))}

      <div className="mt-10">
        <h4 className="type-h3">{schematic.isolation.title[locale]}</h4>
        <p className="prose-width mt-2 text-small text-fg-soft">{schematic.isolation.intro[locale]}</p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
          {schematic.isolation.items.map((it) => (
            <div key={it.title.en} className="border-t-2 border-hv pt-3">
              <dt className="font-[640]">{it.title[locale]}</dt>
              <dd className="mt-1 text-small text-fg-soft">{it.text[locale]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
