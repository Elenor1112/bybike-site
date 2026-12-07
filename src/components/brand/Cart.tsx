// An illustrated byBike cart, drawn from the real ones: white posts, yellow gable canopy,
// unicycle sign on the roof, rays banner, one big spoked wheel and a caster.
type Props = {
  className?: string;
  banner?: string;
  canopy?: string;
  panel?: string;
  flat?: boolean; // the 404 cart has a flat tyre
};

const INK = "#000";

function Spokes({ cx, cy, r, n }: { cx: number; cy: number; r: number; n: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = (i * Math.PI * 2) / n;
        return (
          <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
        );
      })}
    </>
  );
}

export function Cart({ className = "", banner = "Spreading Happiness", canopy = "#FFD400", panel = "#FFD400", flat = false }: Props) {
  const rays = Array.from({ length: 18 }, (_, i) => {
    const a0 = (i * Math.PI * 2) / 18;
    const a1 = a0 + Math.PI / 18;
    const R = 260;
    return `M260 338 L${260 + Math.cos(a0) * R} ${338 + Math.sin(a0) * R} L${260 + Math.cos(a1) * R} ${338 + Math.sin(a1) * R}Z`;
  });
  return (
    <svg viewBox="0 -72 520 552" className={className} aria-hidden>
      <defs>
        <clipPath id="cart-panel">
          <rect x="56" y="282" width="408" height="112" rx="6" />
        </clipPath>
      </defs>

      {/* roof sign: the unicycle that tops every byBike cart */}
      <g data-roof-sign>
        <path d="M238 -58c0-5 5-8 13-8h20c8 0 13 3 13 8s-5 7-13 7h-20c-8 0-13-2-13-7Z" fill={INK} />
        <rect x="256.5" y="-52" width="7" height="90" rx="3" fill={INK} />
        <g data-wheel>
          <circle cx="260" cy="40" r="28" fill={canopy} stroke={INK} strokeWidth="5" />
          <Spokes cx={260} cy={40} r={24} n={8} />
          <circle cx="260" cy="40" r="5" fill={INK} />
        </g>
      </g>

      {/* canopy */}
      <path d="M28 132 L260 70 L492 132 L492 150 L28 150Z" fill={canopy} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M28 150 h464 v14 q-29 18 -58 0 q-29 18 -58 0 q-29 18 -58 0 q-29 18 -58 0 q-29 18 -58 0 q-29 18 -58 0 q-29 18 -58 0 q-29 18 -58 0Z" fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />

      {/* posts */}
      <rect x="62" y="164" width="16" height="104" fill="#fff" stroke={INK} strokeWidth="4.5" />
      <rect x="442" y="164" width="16" height="104" fill="#fff" stroke={INK} strokeWidth="4.5" />

      {/* chalkboard */}
      <g transform="rotate(-4 400 200)">
        <rect x="360" y="176" width="70" height="62" rx="4" fill="#1d1d1b" stroke="#8a5a2b" strokeWidth="5" />
        <path d="M372 194h40M372 207h32M372 220h44" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      </g>

      {/* goods on the counter */}
      <g>
        {/* popcorn box */}
        <path d="M110 214 l40 0 l-6 54 l-28 0Z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M120 214 l2 54M132 214 v54M144 214 l-2 54" stroke="#E8513A" strokeWidth="6" />
        <path d="M108 214c-6-10 4-20 12-14 2-10 16-12 20-2 8-6 18 2 12 14Z" fill="#FFF1B8" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        {/* cotton candy */}
        <path d="M196 268 l14 -56" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M186 214c-14-6-10-28 6-26-2-14 20-18 26-6 14-4 22 14 12 24 6 12-10 22-20 14-8 8-26 4-24-6Z" fill="#F7A8D8" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        {/* cups */}
        <path d="M266 232 h34 l-5 36 h-24Z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M290 232 l10 -26" stroke="#E8513A" strokeWidth="4" strokeLinecap="round" />
        <path d="M310 240 h30 l-4 28 h-22Z" fill="#B9A6F2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      </g>

      {/* counter */}
      <rect x="40" y="266" width="440" height="18" rx="4" fill="#fff" stroke={INK} strokeWidth="5" />

      {/* banner panel with rays */}
      <rect x="56" y="282" width="408" height="112" rx="6" fill={panel} stroke={INK} strokeWidth="5" />
      <g clipPath="url(#cart-panel)">
        {rays.map((d, i) => (
          <path key={i} d={d} fill="#fff" opacity=".55" />
        ))}
      </g>
      <rect x="56" y="282" width="408" height="112" rx="6" fill="none" stroke={INK} strokeWidth="5" />
      <text
        x="334"
        y="346"
        textAnchor="middle"
        fontWeight="800"
        fontSize="26"
        fill={INK}
        style={{ letterSpacing: "-0.02em", fontFamily: "var(--ff-display)" }}
      >
        {banner}
      </text>

      {/* chassis + caster */}
      <rect x="380" y="394" width="10" height="44" fill={INK} />
      <g data-caster>
        <circle cx="385" cy="448" r="18" fill="#fff" stroke={INK} strokeWidth="5" />
        <Spokes cx={385} cy={448} r={14} n={6} />
      </g>

      {/* big wheel */}
      <g data-wheel transform={flat ? "translate(0 10) scale(1 .86)" : undefined}>
        <circle cx="132" cy="402" r="70" fill="#fff" stroke={INK} strokeWidth="6" />
        <circle cx="132" cy="402" r="56" fill="none" stroke={INK} strokeWidth="3" />
        <Spokes cx={132} cy={402} r={56} n={12} />
        <circle cx="132" cy="402" r="11" fill={canopy} stroke={INK} strokeWidth="4" />
      </g>
    </svg>
  );
}
