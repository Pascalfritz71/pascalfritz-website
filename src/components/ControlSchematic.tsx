// Wiring diagram of the 12 V control hub, with simple drawings of the real parts.
import type { Locale } from "@/i18n/config";
import { hub } from "@/content/controlHub";

const INK = "#26272b";
const SOFT = "#6b6e75";
const HV = "#ff5a1f";
const PAPER = "#ffffff";

/** Numbered marker next to a part */
function Num({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={15} fill={HV} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill="#fff">
        {n}
      </text>
    </g>
  );
}

/** Contactor drawn from the side: cylinder body with two terminal bolts */
function Contactor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y + 14} width={100} height={46} rx={23} fill="#dfe1e5" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={x + 77} cy={y + 37} rx={10} ry={21} fill="#eceef1" stroke={INK} strokeWidth={2} />
      <rect x={x + 18} y={y + 2} width={16} height={14} rx={2} fill="#c8cacf" stroke={INK} strokeWidth={2} />
      <rect x={x + 56} y={y + 2} width={16} height={14} rx={2} fill="#c8cacf" stroke={INK} strokeWidth={2} />
    </g>
  );
}

export function ControlSchematic({ locale }: { locale: Locale }) {
  const t = (l: { en: string; de: string }) => l[locale];
  const L = hub.labels;
  const name = (n: number) => t(hub.parts[n - 1].name);
  return (
    <svg viewBox="0 0 1200 740" className="block h-auto w-full min-w-[760px]" role="img" aria-label={t(hub.schematicTitle)}>
      <rect width={1200} height={740} rx={20} fill="#f6f6f7" />
      <rect x={20} y={20} width={380} height={700} rx={16} fill="#e9eaed" />
      <rect x={420} y={20} width={760} height={700} rx={16} fill="#fff1ea" />
      <text x={44} y={52} fontSize={22} fontWeight={800} letterSpacing={2} fill={INK}>{t(L.lv)}</text>
      <text x={1156} y={52} textAnchor="end" fontSize={22} fontWeight={800} letterSpacing={2} fill={HV}>{t(L.hv)}</text>

      {/* ---------- wires: high voltage ---------- */}
      <g fill="none" stroke={HV} strokeWidth={7} strokeLinejoin="round">
        <path d="M505 262 V140 H700" />
        <path d="M660 140 V245 H700" />
        <path d="M800 140 H860" />
        <path d="M800 245 H830 V140" />
        <path d="M960 140 H1010" />
        <path d="M1010 222 H985 V590 H920" />
        <path d="M820 590 H585 V474" />
        <path d="M1060 252 V322 M1085 252 V322 M1110 252 V322" strokeWidth={5} />
      </g>
      <circle cx={660} cy={140} r={6} fill={HV} />
      <circle cx={830} cy={140} r={6} fill={HV} />

      {/* ---------- wires: 12 V ---------- */}
      <g fill="none" stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
        <path d="M170 100 H258" />
        <path d="M280 124 V200" />
        <path d="M200 392 V480" />
        {/* coils: HV+ from above, PRE from above with a hop, HV- from below */}
        <path d="M370 222 H432 V62 H750 V117" />
        <path d="M370 262 H456 V82 H690 V126 a14 14 0 0 0 0 28 V228 H700" />
        <path d="M370 352 H446 V662 H870 V613" />
      </g>
      <text x={560} y={108} fontSize={17} fontWeight={650} fill={SOFT}>{t(L.coils)}</text>
      <text x={190} y={440} textAnchor="end" fontSize={16} fontWeight={600} fill={SOFT}>{t(L.safe)}</text>

      {/* ---------- signals ---------- */}
      <g fill="none" stroke={INK} strokeWidth={2.5} strokeDasharray="10 8">
        <path d="M330 392 V708 H1178 V176 H1162" />
        <path d="M690 624 V648 a14 14 0 0 1 0 28 V690 H352 V392" />
      </g>
      <text x={760} y={700} fontSize={17} fontWeight={650} fill={SOFT}>{t(L.can)}</text>
      <text x={540} y={684} fontSize={17} fontWeight={650} fill={SOFT}>{t(L.current)}</text>
      <text x={1054} y={300} textAnchor="end" fontSize={14} fontWeight={650} fill={SOFT}>{t(L.phases)}</text>

      {/* ---------- parts, 12 V side ---------- */}
      {/* 1 LiPo */}
      <rect x={50} y={76} width={120} height={50} rx={8} fill="#3a3d44" stroke={INK} strokeWidth={2.5} />
      <rect x={58} y={84} width={34} height={34} rx={4} fill="#ff5a1f" opacity={0.85} />
      <text x={130} y={108} textAnchor="middle" fontSize={17} fontWeight={800} fill="#fff">12 V</text>
      <text x={50} y={152} fontSize={16} fontWeight={750} fill={INK}>{name(1)}</text>
      <Num x={175} y={70} n={1} />
      {/* 2 main switch */}
      <circle cx={280} cy={100} r={24} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <path d="M280 100 L300 74" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={280} cy={100} r={6} fill={INK} />
      <text x={274} y={152} textAnchor="end" fontSize={16} fontWeight={750} fill={INK}>{name(2)}</text>
      <Num x={318} y={70} n={2} />
      {/* 3 control hub board */}
      <rect x={50} y={200} width={320} height={192} rx={12} fill="#2f3238" stroke={INK} strokeWidth={2.5} />
      <rect x={66} y={216} width={60} height={60} rx={6} fill="#1d1f23" stroke="#555a63" strokeWidth={2} />
      <text x={96} y={252} textAnchor="middle" fontSize={13} fontWeight={700} fill="#b9bcc3">ESP32</text>
      {["HV+", "PRE", "HV−"].map((r, i) => (
        <g key={r}>
          <rect x={150 + i * 70} y={212} width={58} height={70} rx={6} fill="#3d7fd1" stroke="#1d4f8f" strokeWidth={2} />
          <text x={179 + i * 70} y={253} textAnchor="middle" fontSize={15} fontWeight={800} fill="#fff">{r}</text>
        </g>
      ))}
      <rect x={66} y={300} width={288} height={22} rx={4} fill="#3aa35b" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={78 + i * 24} cy={311} r={5} fill="#1f5f34" />
      ))}
      <text x={66} y={362} fontSize={19} fontWeight={800} fill="#fff">{name(3)}</text>
      <text x={66} y={382} fontSize={13} fontWeight={500} fill="#b9bcc3">ESP32 · CAN · USB-Log</text>
      <Num x={370} y={200} n={3} />
      {/* 4 emergency stop */}
      <circle cx={200} cy={520} r={42} fill="#f2c94c" stroke={INK} strokeWidth={2.5} />
      <circle cx={200} cy={520} r={27} fill="#e03a2f" stroke="#8f1d16" strokeWidth={2.5} />
      <text x={200} y={596} textAnchor="middle" fontSize={18} fontWeight={750} fill={INK}>{name(4)}</text>
      <Num x={238} y={482} n={4} />

      {/* ---------- parts, 96 V side ---------- */}
      {/* 5 battery */}
      <rect x={470} y={262} width={150} height={200} rx={12} fill="#2b2d33" stroke={INK} strokeWidth={2.5} />
      <rect x={494} y={250} width={22} height={14} rx={3} fill="#c8cacf" stroke={INK} strokeWidth={2} />
      <rect x={574} y={460} width={22} height={14} rx={3} fill="#c8cacf" stroke={INK} strokeWidth={2} />
      <text x={545} y={350} textAnchor="middle" fontSize={30} fontWeight={800} fill="#fff">96 V</text>
      <text x={545} y={376} textAnchor="middle" fontSize={14} fontWeight={600} fill="#b9bcc3">90 Ah · BMS</text>
      <text x={486} y={244} fontSize={18} fontWeight={800} fill={HV}>+</text>
      <text x={604} y={490} fontSize={20} fontWeight={800} fill={INK}>−</text>
      <text x={470} y={520} fontSize={18} fontWeight={750} fill={INK}>{name(5)}</text>
      <Num x={620} y={262} n={5} />
      {/* 6 HV+ */}
      <Contactor x={700} y={103} />
      <text x={700} y={192} fontSize={17} fontWeight={750} fill={INK}>HV+</text>
      <Num x={806} y={104} n={6} />
      {/* 7 precharge: relay and resistor */}
      <rect x={700} y={220} width={100} height={50} rx={8} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <path d="M712 245 l8 -10 l10 20 l10 -20 l10 20 l10 -20 l8 10" fill="none" stroke={HV} strokeWidth={3} strokeLinejoin="round" />
      <rect x={774} y={232} width={18} height={26} rx={3} fill="#3d7fd1" />
      <text x={700} y={292} fontSize={17} fontWeight={750} fill={INK}>{name(7)}</text>
      <Num x={806} y={220} n={7} />
      {/* 8 fuse */}
      <rect x={860} y={118} width={100} height={44} rx={6} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <path d="M872 140 H895 Q910 128 925 140 H948" fill="none" stroke={INK} strokeWidth={3} />
      <text x={860} y={186} fontSize={17} fontWeight={750} fill={INK}>500 A</text>
      <Num x={966} y={114} n={8} />
      {/* 9 motor controller */}
      <rect x={1010} y={104} width={152} height={148} rx={12} fill="#2b2d33" stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={1026 + i * 22} y={118} width={10} height={60} rx={3} fill="#3c3f46" />
      ))}
      <text x={1086} y={206} textAnchor="middle" fontSize={20} fontWeight={800} fill="#fff">VESC</text>
      <text x={1086} y={228} textAnchor="middle" fontSize={13} fontWeight={600} fill="#b9bcc3">Maxim+ 120</text>
      <Num x={1162} y={104} n={9} />
      {/* 10 motor */}
      <circle cx={1085} cy={392} r={70} fill="#3a3d44" stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={1085 + Math.cos(a) * 34} y1={392 + Math.sin(a) * 34} x2={1085 + Math.cos(a) * 62} y2={392 + Math.sin(a) * 62} stroke="#565a62" strokeWidth={5} strokeLinecap="round" />;
      })}
      <circle cx={1085} cy={392} r={16} fill="#9a9da5" stroke={INK} strokeWidth={2} />
      <text x={1085} y={492} textAnchor="middle" fontSize={18} fontWeight={750} fill={INK}>{name(10)}</text>
      <Num x={1150} y={334} n={10} />
      {/* 11 HV- */}
      <Contactor x={820} y={553} />
      <text x={820} y={640} fontSize={17} fontWeight={750} fill={INK}>HV−</text>
      <Num x={926} y={554} n={11} />
      {/* 12 current sensor: ring around the cable */}
      <circle cx={690} cy={590} r={26} fill="none" stroke="#2b2d33" strokeWidth={13} />
      <rect x={682} y={612} width={16} height={12} rx={2} fill="#2b2d33" />
      <text x={602} y={545} fontSize={17} fontWeight={750} fill={INK}>{name(12)}</text>
      <Num x={724} y={560} n={12} />
    </svg>
  );
}
