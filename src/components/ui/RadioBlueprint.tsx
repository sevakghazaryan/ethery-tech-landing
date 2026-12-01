import { productFacts } from "@/app/api/catalog";

// Technical drawing of the Et DMR 100 handheld, used in the closing CTA band on
// About, the overview pages (Home, Products, Solutions, Leadership) and the
// Defense & Military solution page.
// Drawn in code: sharp at any size, a few KB, and it follows the brand tokens.
// The callout figures come from the product data, so they match the product page.
const dmr = productFacts["et-dmr-100"];
const pick = (test: RegExp) => {
  const value = dmr?.highlights.find((h) => test.test(h.value))?.value;
  // Fail the build rather than draw a figure the product page no longer shows.
  if (!value) throw new Error(`RadioBlueprint: Et DMR 100 highlight matching ${test} is missing`);
  return value;
};
const range = pick(/km/i);
const standard = pick(/MIL-STD/i);

// The Ethery mark from /icon/logo_vector.svg (566 × 321 viewBox).
const LOGO =
  "M154 320C81 315.5 -3 276.8 1 148C3.7 106.3 33.2 19.4 130 5C155 -1 217.8 -1 269 47C261.3 54.7 244 78.4 236 112C227.3 97.3 198.8 68.2 154 69C98 70 76 118 69 127H203C209 128.7 221.9 135.2 225.5 148C229.1 160.8 229.3 163.3 226.5 170.5C223 179.5 212 189 203 192H72C76.7 208.8 97.7 244.3 144.5 251.5C156.2 252.7 183 252.6 197 243C209.7 235.8 236.9 215.1 244.5 189.5C246 184.5 248.9 173.1 248.5 167.5C248.1 161.9 249.7 148.2 250.5 142L253.5 122.5L260 101.5L271.5 77.5L287 56.5L303 40.5L319 28.5C330 19.8 359.8 2.3 391 1.5C411.7 -1.3 463 0.9 503 32.5C553 72 582 137.5 553 220C524 302.5 429 319 418 315.5H395C381.3 314.3 351.9 310.2 343.5 303C329.7 295.8 301.1 279.6 297.5 272C308 255.7 329.1 220.1 329.5 208.5C337 218.3 357.5 239.8 379.5 247C390.8 250.7 421.5 254.2 453.5 239C475.5 225.3 514.1 182.9 492.5 122.5C486.5 108.5 465 78.1 427 68.5C410.8 64.8 372 64 346 90C339.2 95.2 323.8 112.8 317 142C308.5 178.5 321.5 178 303 220C284.5 262 253.5 294 216.5 307C186.9 317.4 162.5 320 154 320Z";

const LINE = "#7FA9F8"; // brand-light

// Body geometry: the front face, and the oblique depth (up and to the right).
const BODY = { x: 96, y: 154, w: 148, h: 240, r: 22 };
const DEPTH: [number, number] = [18, -10];
// Silhouette lines join the front and back corner arcs where they touch the
// outline: the points on each corner circle perpendicular to DEPTH.
const SILHOUETTE: [[number, number], [number, number]][] = (() => {
  const len = Math.hypot(DEPTH[0], DEPTH[1]);
  const px = -DEPTH[1] / len, py = DEPTH[0] / len; // unit normal to DEPTH
  const tl = [BODY.x + BODY.r - BODY.r * px, BODY.y + BODY.r - BODY.r * py];
  const br = [BODY.x + BODY.w - BODY.r + BODY.r * px, BODY.y + BODY.h - BODY.r + BODY.r * py];
  return [tl, br].map(([x, y]) => [[x, y], [x + DEPTH[0], y + DEPTH[1]]] as [[number, number], [number, number]]);
})();

// Controls are short cylinders standing on the top face. The top face runs from the
// front top edge (BODY.y) back along DEPTH; MOUNT is halfway back, where they stand.
const MOUNT_Y = BODY.y + DEPTH[1] / 2;

type CylinderProps = { cx: number; base: number; w: number; h: number; ry: number; knurl?: boolean };
// Footprint shadow, side wall (straight sides, curved front base), oval top cap.
const Cylinder = ({ cx, base, w, h, ry, knurl = false }: CylinderProps) => {
  const l = cx - w / 2, r = cx + w / 2, top = base - h;
  return (
    <g>
      <ellipse cx={cx} cy={base + 1} rx={w / 2 + 3} ry={ry + 1.5} fill="#000" fillOpacity=".35" />
      <path d={`M${l} ${top} V${base} A${w / 2} ${ry} 0 0 0 ${r} ${base} V${top} Z`} fill="url(#rb-ant)" stroke={LINE} strokeOpacity=".6" strokeWidth="1.3" />
      {knurl &&
        Array.from({ length: Math.floor(w / 6) - 1 }, (_, i) => l + 6 * (i + 1)).map((x) => (
          <line key={x} x1={x} y1={top + ry} x2={x} y2={base + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / (w / 2)) ** 2)) - 1} stroke={LINE} strokeOpacity=".22" />
        ))}
      <ellipse cx={cx} cy={top} rx={w / 2} ry={ry} fill="#1A2C45" stroke={LINE} strokeOpacity=".6" strokeWidth="1.3" />
    </g>
  );
};

// Antenna on the flat part of the top face, clear of the corner. The two knobs sit
// close together towards the right, with a wider gap after the antenna, as on the device.
const ANT = { x: 140, base: MOUNT_Y - 16, tip: 32 };
const ANTENNA_COLLAR: CylinderProps = { cx: ANT.x, base: MOUNT_Y, w: 24, h: 16, ry: 4.5 };
const KNOB_CHANNEL: CylinderProps = { cx: 190, base: MOUNT_Y, w: 24, h: 32, ry: 4 };
const KNOB_VOLUME: CylinderProps = { cx: 218, base: MOUNT_Y, w: 20, h: 24, ry: 3.5 };

// Numbered callout: dot on the part, elbow leader, two-line label.
// Label type is larger on phones, where the drawing renders at about 0.65×.
const Callout = ({ n, from, elbowY, title, sub }: { n: string; from: [number, number]; elbowY: number; title: string; sub: string }) => {
  const [x, y] = from;
  const lx = 318;
  return (
    <g>
      <circle cx={x} cy={y} r="3.5" fill={LINE} />
      <circle cx={x} cy={y} r="7" fill="none" stroke={LINE} strokeOpacity=".35" />
      <path d={`M${x} ${y} L${x + Math.abs(elbowY - y) * 0.6 + 8} ${elbowY} H${lx - 10}`} fill="none" stroke={LINE} strokeOpacity=".45" strokeWidth="1" />
      <text x={lx} y={elbowY} className="fill-brand-light font-mono text-[15px] sm:text-[10px]" dominantBaseline="middle">{n}</text>
      <text x={lx} y={elbowY} dominantBaseline="middle" className="font-mono uppercase tracking-[0.1em]">
        <tspan x={lx + 26} className="fill-white text-[17px] font-medium sm:text-[12px]">{title}</tspan>
        <tspan x={lx + 26} dy="1.45em" className="fill-white/55 text-[13px] sm:text-[9.5px]">{sub}</tspan>
      </text>
    </g>
  );
};

const RadioBlueprint = () => (
  <svg
    viewBox="28 -8 472 438"
    // Phones: use the card's side padding so the callouts stay readable down to 320 px.
    className="-mx-3 h-auto w-[calc(100%+1.5rem)] max-w-none sm:mx-0 sm:w-full sm:max-w-[520px]"
    role="img"
    aria-label={`Technical drawing of the Ethery Tech ET-DMR 100 handheld radio: ${range.toLowerCase()} in line of sight, FHSS or single-band operation, ${standard} compliant, secure voice and data.`}
  >
    <defs>
      <linearGradient id="rb-front" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#1C3A60" />
        <stop offset=".55" stopColor="#10264A" />
        <stop offset="1" stopColor="#0A1A31" />
      </linearGradient>
      {/* Depth shading in drawing units, shared by every layer: lighter on the top face, darker down the side. */}
      <linearGradient id="rb-depth" gradientUnits="userSpaceOnUse" x1="0" y1={BODY.y + DEPTH[1]} x2="0" y2={BODY.y + 24}>
        <stop offset="0" stopColor="#21436B" />
        <stop offset="1" stopColor="#0A1829" />
      </linearGradient>
      <linearGradient id="rb-ant" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#0B1424" />
        <stop offset=".45" stopColor="#1A2C45" />
        <stop offset="1" stopColor="#0B1424" />
      </linearGradient>
      <radialGradient id="rb-shadow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#000" stopOpacity=".55" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <filter id="rb-led" x="-50%" y="-400%" width="200%" height="900%">
        <feGaussianBlur stdDeviation="3.5" />
      </filter>
    </defs>

    {/* Blueprint construction lines */}
    <g stroke="#FFFFFF" strokeOpacity=".07" strokeDasharray="2 5">
      <line x1="176" y1="8" x2="176" y2="424" />
      <line x1="20" y1="272" x2="300" y2="272" />
    </g>

    {/* Signal: arcs open to the left of the antenna tip and pulse a few times */}
    {[22, 40, 58].map((r, i) => (
      <path
        key={r}
        d={`M ${ANT.x - 5 - r * 0.72} ${ANT.tip + 8 - r * 0.7} A ${r} ${r} 0 0 0 ${ANT.x - 5 - r * 0.72} ${ANT.tip + 8 + r * 0.7}`}
        fill="none"
        stroke={LINE}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity={0.8 - i * 0.22}
        className="signal-arc"
        style={{ animationDelay: `${i * 180}ms` }}
      />
    ))}

    {/* Floor shadow */}
    <ellipse cx="182" cy="404" rx="104" ry="12" fill="url(#rb-shadow)" />

    {/* Body depth: the same rounded shape as the front, pushed back along DEPTH, so the
        back edges follow the rounded corners. The back outline, a stack of fills that
        makes the volume solid, and the two silhouette lines that join front and back. */}
    <rect x={BODY.x + DEPTH[0]} y={BODY.y + DEPTH[1]} width={BODY.w} height={BODY.h} rx={BODY.r} fill="url(#rb-depth)" stroke={LINE} strokeOpacity=".5" strokeWidth="1" />
    {/* Layers stop short of the back face (t < 1) so its outline keeps its full line weight. */}
    {Array.from({ length: 11 }, (_, i) => (11 - i) / 12).map((t) => (
      <rect key={t} x={BODY.x + DEPTH[0] * t} y={BODY.y + DEPTH[1] * t} width={BODY.w} height={BODY.h} rx={BODY.r} fill="url(#rb-depth)" />
    ))}
    {SILHOUETTE.map(([[x1, y1], [x2, y2]]) => (
      <line key={x1} x1={x1} y1={y1} x2={x2} y2={y2} stroke={LINE} strokeOpacity=".5" strokeWidth="1" />
    ))}
    <rect x="249" y="186" width="9" height="92" rx="3" fill="#0A1626" stroke={LINE} strokeOpacity=".35" />
    <circle cx="253" cy="300" r="4" fill="#050C18" stroke={LINE} strokeOpacity=".4" />
    {/* Controls stand on the top face: drawn after the body depth (so they sit on it)
        and before the front face. */}
    <Cylinder {...ANTENNA_COLLAR} />
    <path
      d={`M${ANT.x - 8} ${ANT.base} L${ANT.x - 5} 44 Q${ANT.x - 4} ${ANT.tip} ${ANT.x} ${ANT.tip} Q${ANT.x + 4} ${ANT.tip} ${ANT.x + 5} 44 L${ANT.x + 8} ${ANT.base} Z`}
      fill="url(#rb-ant)"
      stroke={LINE}
      strokeOpacity=".6"
      strokeWidth="1.3"
    />
    {Array.from({ length: 9 }, (_, i) => 52 + i * 9).map((y) => {
      const hw = 8 - ((ANT.base - y) / (ANT.base - 44)) * 3 - 1.8; // follows the taper
      return <line key={y} x1={ANT.x - hw} y1={y} x2={ANT.x + hw} y2={y} stroke={LINE} strokeOpacity=".22" />;
    })}
    <Cylinder {...KNOB_CHANNEL} knurl />
    <Cylinder {...KNOB_VOLUME} knurl />
    <rect x={BODY.x} y={BODY.y} width={BODY.w} height={BODY.h} rx={BODY.r} fill="url(#rb-front)" stroke={LINE} strokeOpacity=".8" strokeWidth="1.6" />
    <rect x="101" y="159" width="138" height="230" rx="18" fill="none" stroke="#FFFFFF" strokeOpacity=".06" />

    {/* Push-to-talk on the left edge */}
    <rect x="89" y="196" width="9" height="50" rx="3" fill="#0E1B2E" stroke={LINE} strokeOpacity=".55" />

    {/* Status LED */}
    <rect x="150" y="163" width="40" height="4" rx="2" fill="#34D399" filter="url(#rb-led)" />
    <rect x="150" y="163" width="40" height="4" rx="2" fill="#6EE7B7" />

    {/* Logo plate */}
    <rect x="110" y="174" width="120" height="30" rx="10" fill="#060E1B" stroke="#FFFFFF" strokeOpacity=".12" />
    <g transform="translate(122 182) scale(0.04)"><path d={LOGO} fill="#E6EEFD" /></g>
    <text x="150" y="194" className="fill-white font-sans text-[11px] font-semibold tracking-[0.06em]">ETHERY<tspan className="fill-white/60 font-normal">TECH</tspan></text>

    {/* Speaker grille: three slots with inner louvres */}
    {[218, 250, 282].map((y) => (
      <g key={y}>
        <rect x="112" y={y} width="116" height="24" rx="12" fill="#060E1B" stroke="#FFFFFF" strokeOpacity=".14" />
        <line x1="126" y1={y + 9} x2="214" y2={y + 9} stroke="#FFFFFF" strokeOpacity=".07" />
        <line x1="126" y1={y + 15} x2="214" y2={y + 15} stroke="#FFFFFF" strokeOpacity=".07" />
      </g>
    ))}

    {/* Mic port and model plate */}
    <text x="110" y="326" className="fill-white/35 font-mono text-[7px] tracking-[0.15em]">MIC</text>
    <circle cx="116" cy="316" r="1.6" fill="#FFFFFF" fillOpacity=".3" />
    <rect x="158" y="316" width="70" height="18" rx="9" fill="#060E1B" stroke="#FFFFFF" strokeOpacity=".14" />
    <text x="193" y="328.5" textAnchor="middle" className="fill-white/80 font-mono text-[8px] tracking-[0.08em]">ET-DMR 100</text>

    {/* Battery seam */}
    <path d="M100 356 H240" stroke="#FFFFFF" strokeOpacity=".09" />
    <path d="M244 356 L262 346" stroke="#FFFFFF" strokeOpacity=".07" />

    {/* Height bracket */}
    <g stroke="#FFFFFF" strokeOpacity=".22">
      <line x1="40" y1="32" x2="40" y2="394" />
      <line x1="34" y1="32" x2="46" y2="32" />
      <line x1="34" y1="394" x2="46" y2="394" />
    </g>

    {/* Callouts: figures from the product data */}
    <Callout n="01" from={[ANT.x, ANT.tip + 2]} elbowY={40} title={range} sub="Line of sight" />
    <Callout n="02" from={[KNOB_VOLUME.cx, KNOB_VOLUME.base - KNOB_VOLUME.h]} elbowY={122} title="FHSS" sub="or single-band" />
    <Callout n="03" from={[230, 230]} elbowY={212} title="Secure" sub="voice & data" />
    <Callout n="04" from={[253, 300]} elbowY={302} title={standard} sub="Compliant" />

    <text x="318" y="406" className="fill-white/40 font-mono text-[12px] uppercase tracking-[0.14em] sm:text-[9px]">Fig. 01 · ET-DMR 100</text>
  </svg>
);

export default RadioBlueprint;
