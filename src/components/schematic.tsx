// The drawn parts of the electrical system. Every wiring drawing on the site uses these,
// so battery, motor controller, motor and contactors look the same everywhere.
// All parts are drawn in their own small coordinates and scaled with `k`.

export const INK = "#26272b";
export const SOFT = "#6b6e75";
export const HV = "#ff5a1f";
const DARK = "#2b2d33";
const FIN = "#565a62";
const METAL = "#c8cacf";

type At = { x: number; y: number; k?: number };
const at = ({ x, y, k = 1 }: At) => `translate(${x} ${y}) scale(${k})`;

/** Battery, 150 × 200. `plus` and `minus`: where the terminals sit on the edge */
export function Battery({ plus, minus, ...pos }: At & { plus: [number, number]; minus: [number, number] }) {
  const tab = ([x, y]: [number, number]) => {
    const side = x <= 0 || x >= 150;
    const [w, h] = side ? [14, 22] : [22, 14];
    return <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={3} fill={METAL} stroke={INK} strokeWidth={2} />;
  };
  return (
    <g transform={at(pos)}>
      {tab(plus)}
      {tab(minus)}
      <rect width={150} height={200} rx={12} fill={DARK} stroke={INK} strokeWidth={2.5} />
      <path d="M22 180V160M37 180V160M52 180V160M67 180V160M83 180V160M98 180V160M113 180V160M128 180V160" stroke={FIN} strokeWidth={6} strokeLinecap="round" />
      <text x={75} y={100} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff">96 V</text>
      <text x={75} y={126} textAnchor="middle" fontSize={16} fontWeight={600} fill="#b9bcc3">90 Ah</text>
    </g>
  );
}

/** Motor controller VESC Maxim+ 120 with its gold capacitors, 152 × 148 */
export function Vesc(pos: At) {
  return (
    <g transform={at(pos)}>
      <rect width={152} height={148} rx={12} fill={DARK} stroke={INK} strokeWidth={2.5} />
      {[[22, 24], [42, 24], [62, 24], [22, 43], [42, 43], [110, 106], [130, 106], [110, 125], [130, 125]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={7.5} fill="#e9c46a" stroke={INK} strokeWidth={2} />
      ))}
      <text x={76} y={84} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff">VESC</text>
      <text x={16} y={130} fontSize={14} fontWeight={600} fill="#b9bcc3">Maxim+ 120</text>
    </g>
  );
}

/** Electric motor from the front, radius 70, placed by its centre */
export function Motor(pos: At) {
  return (
    <g transform={at(pos)}>
      <path d="M-36 58L-46 84H46L36 58Z" fill="#a9acb3" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <circle r={70} fill="#3a3d44" stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const p = (r: number) => [(Math.cos(a) * r).toFixed(1), (Math.sin(a) * r).toFixed(1)];
        const [[x1, y1], [x2, y2]] = [p(36), p(60)];
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={FIN} strokeWidth={5} strokeLinecap="round" />;
      })}
      <circle r={17} fill={METAL} stroke={INK} strokeWidth={2} />
      <circle r={5} fill={INK} />
    </g>
  );
}

/** Contactor from the side: cylinder with two terminal bolts, 100 × 60; the wire runs at y = 37 */
export function Contactor(pos: At) {
  return (
    <g transform={at(pos)}>
      <rect y={14} width={100} height={46} rx={23} fill="#dfe1e5" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={77} cy={37} rx={10} ry={21} fill="#eceef1" stroke={INK} strokeWidth={2} />
      <rect x={18} y={2} width={16} height={14} rx={2} fill={METAL} stroke={INK} strokeWidth={2} />
      <rect x={56} y={2} width={16} height={14} rx={2} fill={METAL} stroke={INK} strokeWidth={2} />
    </g>
  );
}

/** Main fuse, 100 × 44; the wire runs at y = 22 */
export function Fuse(pos: At) {
  return (
    <g transform={at(pos)}>
      <rect width={100} height={44} rx={6} fill="#fff" stroke={INK} strokeWidth={2.5} />
      <path d="M12 22H35Q50 10 65 22H88" fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
}

/** Battery management board with its burnt-out switches, 150 × 96 */
export function BurntBms(pos: At) {
  return (
    <g transform={at(pos)}>
      <rect width={150} height={96} rx={10} fill="#2f6f4a" stroke={INK} strokeWidth={2.5} />
      <text x={45} y={57} textAnchor="middle" fontSize={26} fontWeight={800} fill="#fff">BMS</text>
      <circle cx={112} cy={48} r={25} fill="#fff" />
      <path d="M100 36L124 60M124 36L100 60" stroke="#e03a2f" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
}
