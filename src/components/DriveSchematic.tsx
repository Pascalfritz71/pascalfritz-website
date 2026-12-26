// The drivetrain drawn like the wiring diagram of the control hub: battery, controller, motor, rear axle.
import type { Locale } from "@/i18n/config";

const INK = "#26272b";
const HV = "#ff5a1f";

const text = {
  en: { alt: "Drivetrain: battery, motor controller, motor and rear axle", battery: "Battery", controller: "Controller", motor: "Motor", axle: "Rear axle", kwh: "8.64 kWh", chain: "Chain 14 / 29" },
  de: { alt: "Antrieb: Akku, Motorcontroller, Motor und Hinterachse", battery: "Akku", controller: "Controller", motor: "Motor", axle: "Hinterachse", kwh: "8,64 kWh", chain: "Kette 14 / 29" },
};

const spokes = (n: number, cx: number, cy: number, r1: number, r2: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const p = (r: number, f: (x: number) => number, c: number) => (c + r * f(a)).toFixed(1);
    return `M${p(r1, Math.cos, cx)} ${p(r1, Math.sin, cy)}L${p(r2, Math.cos, cx)} ${p(r2, Math.sin, cy)}`;
  }).join("");

export function DriveSchematic({ locale, labels = true, className = "" }: { locale: Locale; labels?: boolean; className?: string }) {
  const t = text[locale];
  return (
    <svg viewBox={labels ? "0 0 1200 500" : "0 40 1200 340"} className={className} role={labels ? "img" : undefined} aria-label={labels ? t.alt : undefined} aria-hidden={labels ? undefined : true}>
      {/* High-voltage cables */}
      <g fill="none" stroke={HV} strokeWidth={10}>
        <path d="M280 165H380M280 255H380" />
        <path d="M580 175H680M580 210H680M580 245H680" strokeWidth={8} />
      </g>
      {/* Battery */}
      <rect x={24} y={100} width={262} height={220} rx={18} fill="#2b2d33" stroke={INK} strokeWidth={4} />
      <path d="M50 288V262M74 288V262M98 288V262M122 288V262M146 288V262M170 288V262M194 288V262M218 288V262M242 288V262" stroke="#565a62" strokeWidth={10} strokeLinecap="round" />
      <rect x={272} y={148} width={26} height={34} rx={5} fill="#c8cacf" stroke={INK} strokeWidth={3} />
      <rect x={272} y={238} width={26} height={34} rx={5} fill="#c8cacf" stroke={INK} strokeWidth={3} />
      <text x={150} y={212} textAnchor="middle" fontSize={68} fontWeight={800} fill="#fff">96 V</text>
      {/* Motor controller with its gold terminals */}
      <rect x={380} y={110} width={204} height={200} rx={18} fill="#3a3d44" stroke={INK} strokeWidth={4} />
      <text x={482} y={228} textAnchor="middle" fontSize={52} fontWeight={800} fill="#fff">VESC</text>
      {[[410, 142], [438, 142], [410, 170], [438, 170], [526, 250], [554, 250], [526, 278], [554, 278]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={10} fill="#e9c46a" stroke={INK} strokeWidth={2.5} />
      ))}
      {/* Motor */}
      <path d="M700 318L686 350H834L820 318Z" fill="#a9acb3" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={760} cy={210} r={122} fill="#3a3d44" stroke={INK} strokeWidth={4} />
      <path d={spokes(18, 760, 210, 74, 106)} stroke="#6a6e77" strokeWidth={9} strokeLinecap="round" />
      {/* Wheel */}
      <circle cx={1040} cy={210} r={142} fill="#2b2d33" stroke={INK} strokeWidth={4} />
      <path d={spokes(28, 1040, 210, 122, 137)} stroke="#565a62" strokeWidth={8} />
      <circle cx={1040} cy={210} r={92} fill="#c8cacf" stroke={INK} strokeWidth={4} />
      {/* Chain and sprockets */}
      <circle cx={760} cy={210} r={36} fill={HV} stroke={INK} strokeWidth={4} />
      <circle cx={1040} cy={210} r={66} fill={HV} stroke={INK} strokeWidth={4} />
      <path d="M756 170L1033 140A70 70 0 1 1 1033 280L756 250A40 40 0 0 1 756 170Z" fill="none" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
      <path d="M756 170L1033 140A70 70 0 1 1 1033 280L756 250A40 40 0 0 1 756 170Z" fill="none" stroke="#c8cacf" strokeWidth={5} strokeDasharray="9 9" />
      <circle cx={760} cy={210} r={9} fill="#fff" stroke={INK} strokeWidth={3} />
      <circle cx={1040} cy={210} r={14} fill="#fff" stroke={INK} strokeWidth={3} />
      {labels &&
        [
          [155, t.battery, t.kwh],
          [482, t.controller, "Maxim+ 120"],
          [760, t.motor, "QS165 V3"],
          [1040, t.axle, t.chain],
        ].map(([x, name, sub]) => (
          <g key={name} textAnchor="middle">
            <text x={x} y={426} fontSize={40} fontWeight={760} fill={INK}>{name}</text>
            <text x={x} y={470} fontSize={33} fontWeight={560} fill="#55585f">{sub}</text>
          </g>
        ))}
    </svg>
  );
}
