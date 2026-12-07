// Original cartoon stickers drawn in the Biki's menu idiom: indigo line-art, cream fills,
// little faces and legs. One per menu category.
const L = "#5A4FA2";
const sw = { stroke: L, strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function Face({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-12" cy="0" rx="4" ry="6" fill={L} />
      <ellipse cx="12" cy="0" rx="4" ry="6" fill={L} />
      <path d="M-10 12 q10 10 20 0" fill="none" {...sw} />
    </g>
  );
}

export function BunSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M40 92c0-34 26-54 60-54s60 20 60 54Z" fill="#F9BC33" {...sw} />
      <path d="M72 58l4 4M100 50v6M126 58l-4 4M88 74l3 3M114 72l-3 3" {...sw} strokeWidth={4} />
      <path d="M34 96c10 8 22-6 32 2s22-6 32 2 22-6 32 2 22-6 34 0" fill="none" stroke="#3FA34D" strokeWidth="8" strokeLinecap="round" />
      <rect x="38" y="104" width="124" height="22" rx="11" fill="#8B4A2B" {...sw} />
      <path d="M40 132h120c0 18-20 28-60 28s-60-10-60-28Z" fill="#F9BC33" {...sw} />
      <Face x={100} y={78} s={0.9} />
      <path d="M78 160l-10 28h-12M122 160l10 28h12" fill="none" {...sw} />
      <path d="M40 112c-18-4-26-18-22-30M160 112c18-4 24-20 18-32" fill="none" {...sw} />
    </svg>
  );
}

export function CorndogSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M100 150v42" {...sw} strokeWidth={7} stroke="#C99A5B" />
      <path d="M100 150v42" fill="none" {...sw} strokeWidth={2} />
      <rect x="66" y="18" width="68" height="140" rx="34" fill="#F9BC33" {...sw} />
      <path d="M78 52c10 8 34 8 44 0M78 76c10 6 34 6 44 0" fill="none" stroke="#E8513A" strokeWidth="6" strokeLinecap="round" />
      <Face x={100} y={104} s={0.9} />
      <path d="M66 110c-16 0-26-10-26-24M134 110c16 0 26-12 24-26" fill="none" {...sw} />
    </svg>
  );
}

export function SundaeSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M60 46c-8-20 16-30 26-16 6-16 32-14 32 4 16-8 30 10 18 24Z" fill="#F7A8D8" {...sw} />
      <circle cx="100" cy="24" r="9" fill="#E8513A" {...sw} />
      <path d="M44 66c0-10 8-14 16-12 4-14 26-14 32-4 8-10 28-8 32 4 10-2 18 4 16 14Z" fill="#FFF7E1" {...sw} />
      <path d="M36 70h128c-4 34-30 56-64 56S40 104 36 70Z" fill="#B9A6F2" {...sw} />
      <Face x={100} y={92} s={0.8} />
      <path d="M100 126v34M70 170c0-8 14-12 30-12s30 4 30 12Z" fill="#FFF7E1" {...sw} />
    </svg>
  );
}

export function ShakeSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M118 12l-14 52" {...sw} stroke="#E8513A" strokeWidth={9} />
      <path d="M118 12l-14 52" fill="none" {...sw} strokeWidth={2.5} />
      <path d="M52 62c0-14 12-20 22-16 6-14 32-14 40-2 12-8 32 0 30 18Z" fill="#FFF7E1" {...sw} />
      <path d="M56 70h88l-12 116H68Z" fill="#9ED8F6" {...sw} />
      <path d="M60 104h80" stroke="#fff" strokeWidth="6" opacity=".7" />
      <Face x={100} y={132} s={0.85} />
    </svg>
  );
}

export function CanSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <rect x="62" y="30" width="76" height="140" rx="12" fill="#E8513A" {...sw} />
      <path d="M62 52h76M62 148h76" fill="none" {...sw} />
      <path d="M88 24h24" {...sw} />
      <Face x={100} y={100} s={0.85} />
      <path d="M62 112c-14 2-24-6-26-18M138 112c14 2 24-8 24-20" fill="none" {...sw} />
    </svg>
  );
}

export const stickerFor = {
  bun: BunSticker,
  corndog: CorndogSticker,
  sundae: SundaeSticker,
  shake: ShakeSticker,
  can: CanSticker,
} as const;

/** Small four-point sparkle used around stickers. */
export function Sparkle({ className = "", color = L }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path d="M20 2c2 10 8 16 18 18-10 2-16 8-18 18-2-10-8-16-18-18C12 18 18 12 20 2Z" fill={color} />
    </svg>
  );
}

export function PalmLeaf({ className = "", color = L }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M10 190C60 140 110 90 190 10" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = 0.12 + i * 0.095;
        const x = 10 + 180 * t;
        const y = 190 - 180 * t;
        const len = 70 - i * 5;
        return (
          <g key={i}>
            <path d={`M${x} ${y} q${-len * 0.2} ${-len * 0.6} ${-len * 0.75} ${-len * 0.55}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
            <path d={`M${x} ${y} q${len * 0.6} ${len * 0.2} ${len * 0.55} ${len * 0.75}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
  );
}
