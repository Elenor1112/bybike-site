import { Unicycle } from "./Unicycle";

/** byBike wordmark: unicycle + "by" (light) + "Bike" (heavy) + ®, as on the carts and website header. */
export function Logo({ className = "", tone = "ink" }: { className?: string; tone?: "ink" | "sun" | "paper" }) {
  const color = tone === "ink" ? "var(--color-ink)" : tone === "sun" ? "var(--color-sun)" : "var(--color-paper)";
  const wheel = tone === "ink" ? "var(--color-sun)" : "transparent";
  return (
    <span dir="ltr" className={`inline-flex items-end gap-[0.12em] leading-none ${className}`} style={{ color }}>
      <Unicycle className="h-[1.05em] w-auto -translate-y-[0.04em]" wheel={wheel} rim={color} />
      <span className="font-body tracking-[-0.03em]" style={{ fontWeight: 300 }}>
        by
      </span>
      <span className="font-body -ms-[0.1em] tracking-[-0.04em]" style={{ fontWeight: 700 }}>
        Bike
      </span>
      <span className="self-start text-[0.28em] font-medium">®</span>
    </span>
  );
}
