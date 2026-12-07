import type { EventIcon as IconName } from "@/data/booking-options";

// Simple, bold line icons for the eight event types on the booking form.
const s = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const paths: Record<IconName, React.ReactNode> = {
  rings: (
    <>
      <circle cx="18" cy="28" r="11" {...s} />
      <circle cx="30" cy="28" r="11" {...s} />
      <path d="M15 12l3-5 3 5" {...s} />
    </>
  ),
  cake: (
    <>
      <path d="M8 40h32V24H8Z" {...s} />
      <path d="M8 31c4 3 8 3 12 0s8-3 12 0 6 2 8 0" {...s} />
      <path d="M24 24v-7M24 13c-2-2-1-5 0-6 1 1 2 4 0 6Z" {...s} />
    </>
  ),
  briefcase: (
    <>
      <rect x="7" y="16" width="34" height="24" rx="4" {...s} />
      <path d="M18 16v-4h12v4M7 26h34" {...s} />
    </>
  ),
  diamond: (
    <>
      <path d="M12 18l6-8h12l6 8-12 22Z" {...s} />
      <path d="M12 18h24M20 10l4 30 4-30" {...s} />
    </>
  ),
  henna: (
    <>
      <path d="M16 42V22c0-3 4-3 4 0v-8c0-3 4-3 4 0v6c0-3 4-3 4 0v3c0-3 4-3 4 0v10c0 6-4 9-8 9h-8" {...s} />
      <circle cx="26" cy="32" r="3" {...s} />
      <path d="M26 26v-1M26 39v-1M20 32h1M31 32h1" {...s} />
    </>
  ),
  rattle: (
    <>
      <circle cx="20" cy="18" r="10" {...s} />
      <path d="M27 25l12 12M35 41l6-6" {...s} />
      <path d="M16 15l2 2M22 15l-2 2" {...s} />
    </>
  ),
  wave: (
    <>
      <path d="M6 30c5-6 9-6 14 0s9 6 14 0 7-4 8-2" {...s} />
      <path d="M6 38c5-6 9-6 14 0s9 6 14 0 7-4 8-2" {...s} />
      <circle cx="34" cy="14" r="6" {...s} />
    </>
  ),
  people: (
    <>
      <circle cx="16" cy="17" r="6" {...s} />
      <circle cx="32" cy="17" r="6" {...s} />
      <path d="M5 40c1-8 5-12 11-12s10 4 11 12M21 40c1-8 5-12 11-12s10 4 11 12" {...s} />
    </>
  ),
};

export function EventIcon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
}
