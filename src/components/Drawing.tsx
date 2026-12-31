// Drawings with text in them that are drawn here instead of being pictures.
import type { Locale } from "@/i18n/config";
import { Battery, BurntBms, Contactor, HV, INK, SOFT, Vesc } from "./schematic";

export type DrawingName = "power" | "bms-bypass";

const text = {
  en: { power: "Power", design: "Designed for", maker: "Motor maker's rating, 72 V", measured: "Measured so far", hp: "37 kW (50 hp)", bypass: "BMS bypass", cells: "Cell monitoring", contactors: "Contactors", way: "Bypass", battery: "Battery", controller: "Controller" },
  de: { power: "Leistung", design: "Auslegung", maker: "Motor laut Hersteller, 72 V", measured: "Bisher gemessen", hp: "37 kW (50 PS)", bypass: "BMS-Bypass", cells: "Zellüberwachung", contactors: "Schütze", way: "Bypass", battery: "Akku", controller: "Controller" },
  fr: { power: "Puissance", design: "Dimensionnement", maker: "Moteur selon le fabricant, 72 V", measured: "Mesuré à ce jour", hp: "37 kW (50 ch)", bypass: "Dérivation du BMS", cells: "Surveillance des cellules", contactors: "Contacteurs", way: "Dérivation", battery: "Batterie", controller: "Contrôleur" },
};

const Title = ({ children }: { children: string }) => (
  <text x={56} y={100} fontSize={52} fontWeight={800} fill={INK} style={{ fontStretch: "108%", textTransform: "uppercase" }}>{children}</text>
);

function Power({ locale }: { locale: Locale }) {
  const t = text[locale];
  const bars = [
    { label: t.design, kw: 50, value: "50 kW", fill: HV },
    { label: t.maker, kw: 20, value: "20 kW", fill: "#3a3d44" },
    { label: t.measured, kw: 37, value: t.hp, fill: "#3a3d44" },
  ];
  return (
    <>
      <Title>{t.power}</Title>
      {bars.map((b, i) => (
        <g key={b.label} transform={`translate(56 ${204 + i * 200})`}>
          <text fontSize={36} fontWeight={650} fill="#55585f">{b.label}</text>
          <rect y={22} width={b.kw * 17.2} height={88} rx={10} fill={b.fill} />
          <text x={b.kw * 17.2 + 26} y={84} fontSize={52} fontWeight={800} fill={INK}>{b.value}</text>
        </g>
      ))}
    </>
  );
}

function BmsBypass({ locale }: { locale: Locale }) {
  const t = text[locale];
  const label = { textAnchor: "middle" as const, fontSize: 34, fontWeight: 750, fill: INK };
  return (
    <>
      <Title>{t.bypass}</Title>
      <g fill="none" stroke={HV} strokeWidth={10} strokeLinejoin="round">
        <path d="M290 260H1055V300M640 500H1055V460M290 500H349" />
        <path d="M340 500V660H690V500" strokeWidth={18} />
      </g>
      <path d="M349 500H640" stroke="#b4b7bd" strokeWidth={10} strokeDasharray="16 12" />
      <path d="M290 350H470V430M290 380H440V430" fill="none" stroke={INK} strokeWidth={4} strokeDasharray="12 9" />
      <Battery x={56} y={200} k={1.57} plus={[150, 38]} minus={[150, 191]} />
      <BurntBms x={410} y={433} k={1.4} />
      <Contactor x={735} y={212} k={1.3} />
      <Contactor x={735} y={452} k={1.3} />
      <Vesc x={960} y={286} k={1.25} />
      <text x={174} y={572} {...label}>{t.battery}</text>
      <text x={1055} y={572} {...label}>{t.controller}</text>
      <text x={800} y={394} {...label}>{t.contactors}</text>
      <text x={515} y={718} {...label} fill={HV}>{t.way}</text>
      <text x={484} y={342} fontSize={28} fontWeight={600} fill={SOFT}>{t.cells}</text>
    </>
  );
}

export function Drawing({ name, locale, alt }: { name: DrawingName; locale: Locale; alt: string }) {
  return (
    <svg viewBox="0 0 1240 800" className="block h-auto w-full rounded-card bg-[#f3f3f4]" role="img" aria-label={alt}>
      {name === "power" ? <Power locale={locale} /> : <BmsBypass locale={locale} />}
    </svg>
  );
}
