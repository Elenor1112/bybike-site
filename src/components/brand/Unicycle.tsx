// byBike's mark: a unicycle (spoked wheel, post, saddle) — redrawn from the cart signs and the Eid post.
type Props = {
  className?: string;
  wheel?: string;
  rim?: string;
  title?: string;
  spokes?: number;
};

export function Unicycle({ className, wheel = "var(--color-sun)", rim = "currentColor", title, spokes = 8 }: Props) {
  const cx = 32;
  const cy = 58;
  const r = 22;
  return (
    <svg viewBox="0 0 64 84" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      {/* saddle */}
      <path d="M17 8.5c0-2.6 2.8-4.5 7.5-4.5h14c5 0 8.5 2 8.5 4.6 0 2.2-2.3 3.4-6 3.4H23.5C19.4 12 17 10.8 17 8.5Z" fill={rim} />
      {/* post */}
      <rect x={cx - 2.4} y={11} width={4.8} height={cy - 11} rx={2} fill={rim} />
      <g data-wheel>
        <circle cx={cx} cy={cy} r={r} fill={wheel} stroke={rim} strokeWidth={4.5} />
        {Array.from({ length: spokes }, (_, i) => {
          const a = (i * Math.PI * 2) / spokes;
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={cx + Math.cos(a) * (r - 2)}
              y2={cy + Math.sin(a) * (r - 2)}
              stroke={rim}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx={cx} cy={cy} r={4.5} fill={rim} />
      </g>
    </svg>
  );
}
