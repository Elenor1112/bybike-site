export function AddonIcon({ name, className = "size-10" }: { name: "camera" | "video" | "speaker"; className?: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      {name === "camera" ? (
        <>
          <rect x="6" y="14" width="36" height="26" rx="5" {...s} />
          <path d="M17 14l3-5h8l3 5" {...s} />
          <circle cx="24" cy="27" r="7" {...s} />
        </>
      ) : name === "video" ? (
        <>
          <rect x="5" y="14" width="28" height="22" rx="4" {...s} />
          <path d="M33 21l10-6v20l-10-6" {...s} />
        </>
      ) : (
        <>
          <rect x="12" y="5" width="24" height="38" rx="6" {...s} />
          <circle cx="24" cy="29" r="7" {...s} />
          <circle cx="24" cy="14" r="2.5" {...s} />
        </>
      )}
    </svg>
  );
}
