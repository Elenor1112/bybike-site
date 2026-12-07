"use client";

import { AnimatePresence, motion } from "motion/react";

export function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden text-sm font-semibold text-error"
        >
          <span className="block pt-2">{message}</span>
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

export function Label({ htmlFor, children, hint }: { htmlFor?: string; children: React.ReactNode; hint?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
      <span className="display text-2xl md:text-3xl">{children}</span>
      {hint ? <span className="text-sm text-ink/60">{hint}</span> : null}
    </label>
  );
}

export const inputCls = (invalid?: boolean) =>
  `w-full rounded-2xl border-[3px] bg-paper px-5 py-4 text-lg outline-none transition-shadow placeholder:text-ink/35 focus:shadow-[4px_4px_0_0_var(--color-ink)] ${
    invalid ? "border-tomato" : "border-ink"
  }`;

export function Check({ on }: { on: boolean }) {
  return (
    <span
      className={`grid size-6 shrink-0 place-items-center rounded-full border-[2.5px] transition-colors ${on ? "border-ink bg-sun" : "border-current"}`}
      aria-hidden
    >
      <svg viewBox="0 0 16 16" className={`size-3.5 ${on ? "opacity-100" : "opacity-0"}`}>
        <path d="M3 8.5l3 3 7-7" fill="none" stroke="var(--color-ink)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
