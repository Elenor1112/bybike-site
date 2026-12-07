// The twisted sun-ray swirl from byBike's menu cards and cart banners.
type Props = { className?: string; color?: string; rays?: number; twist?: number; spin?: boolean };

export function Swirl({ className = "", color = "#ffe866", rays = 22, twist = 0.75, spin = true }: Props) {
  const R = 150;
  const paths: string[] = [];
  for (let k = 0; k < rays; k++) {
    const a0 = (k * 2 * Math.PI) / rays;
    const a1 = a0 + Math.PI / rays;
    const pt = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
    paths.push(`M0 0 Q${pt(a0 - twist, R * 0.55)} ${pt(a0, R)} L${pt(a1, R)} Q${pt(a1 - twist, R * 0.55)} 0 0Z`);
  }
  return (
    <svg viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <g className={spin ? "spin-slow" : undefined} style={{ transformOrigin: "0 0", transformBox: "view-box" }}>
        {paths.map((d, i) => (
          <path key={i} d={d} fill={color} />
        ))}
      </g>
    </svg>
  );
}
