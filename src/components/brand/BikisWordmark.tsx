// "BIKI'S / MENU" lettering from the Biki's menu: tomato letters inside a thick cream die-cut.
export function BikisWordmark({ className = "", sub, label }: { className?: string; sub?: string; label: string }) {
  return (
    <svg viewBox={sub ? "0 0 600 250" : "0 0 600 160"} className={className} role="img" aria-label={label}>
      <text
        x="300"
        y="128"
        textAnchor="middle"
        fontSize="150"
        fill="#E8513A"
        stroke="#FFF7E1"
        strokeWidth="26"
        strokeLinejoin="round"
        style={{ fontFamily: "var(--font-lilita), sans-serif", paintOrder: "stroke", direction: "ltr" }}
      >
        BIKI&apos;S
      </text>
      {sub ? (
        <text
          x="300"
          y="226"
          textAnchor="middle"
          fontSize="82"
          fill="#E8513A"
          stroke="#FFF7E1"
          strokeWidth="18"
          strokeLinejoin="round"
          style={{ fontFamily: "var(--ff-bikis)", paintOrder: "stroke" }}
        >
          {sub}
        </text>
      ) : null}
    </svg>
  );
}
