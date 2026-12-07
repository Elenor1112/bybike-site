"use client";

import { AnimatePresence, motion } from "motion/react";
import type { MoodId } from "@/data/moods";

// Two swags of festoon lights across the top, like the bulbs over the byBike cart at night.
const SWAGS = 2;
const PER_SWAG = 6;
const SAG = 34; // px at the middle of each swag
const bulbs = Array.from({ length: SWAGS * PER_SWAG }, (_, i) => {
  const swag = Math.floor(i / PER_SWAG);
  const t = ((i % PER_SWAG) + 0.5) / PER_SWAG;
  return { left: ((swag + t) / SWAGS) * 100, top: SAG * 4 * t * (1 - t), delay: (i * 0.37) % 2.6 };
});

// Rising gold dust; fixed seeds so server and client agree.
const motes = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 2 + (i % 3),
  dur: 16 + ((i * 7) % 12),
  delay: -((i * 5.3) % 24),
  drift: ((i % 5) - 2) * 14,
}));

/** Decorative night-time backdrop for the Evening Collection moods. Purely visual: aria-hidden, no pointer events. */
export function Ambience({ mood }: { mood: MoodId | null }) {
  return (
    <AnimatePresence>
      {mood ? (
        <motion.div
          key="ambience"
          aria-hidden
          className="mood-ambience pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
        >
          {/* Candle glow + drapes stay put while the page scrolls. */}
          <div className="mood-glow fixed inset-0" />
          <div className="mood-drape fixed inset-y-0 start-0" />
          <div className="mood-drape mood-drape--end fixed inset-y-0 end-0" />

          {/* Festoon lights hang just under the nav and scroll away with the title. */}
          <div className="absolute inset-x-0 top-16 h-20 md:top-[72px]">
            <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 200 40" preserveAspectRatio="none">
              {Array.from({ length: SWAGS }, (_, s) => (
                <path key={s} d={`M${s * 100} 0 Q${s * 100 + 50} ${(SAG / 80) * 40 * 2} ${s * 100 + 100} 0`} fill="none" stroke="var(--mood-wire)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            {bulbs.map((b, i) => (
              <span key={i} className="mood-bulb" style={{ left: `${b.left}%`, top: `${b.top}px`, animationDelay: `${b.delay}s` }} />
            ))}
          </div>

          <div className="fixed inset-0">
            {motes.map((m, i) => (
              <span
                key={i}
                className="mood-mote"
                style={{ left: `${m.left}%`, width: m.size, height: m.size, animationDuration: `${m.dur}s`, animationDelay: `${m.delay}s`, ["--drift" as string]: `${m.drift}px` }}
              />
            ))}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** A thin gilded flourish used as a divider in the mood banner. */
export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 12" className={className} aria-hidden>
      <path d="M0 6 H48 M72 6 H120" stroke="currentColor" strokeWidth="0.8" />
      <path d="M60 1 L65 6 L60 11 L55 6 Z" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="60" cy="6" r="1.4" fill="currentColor" />
      <circle cx="50" cy="6" r="0.9" fill="currentColor" />
      <circle cx="70" cy="6" r="0.9" fill="currentColor" />
    </svg>
  );
}
