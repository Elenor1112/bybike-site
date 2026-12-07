"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/i18n/config";
import { todayISO } from "@/lib/booking/schema";

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

type Props = {
  value: string;
  onChange: (value: string) => void;
  locale: Locale;
  labels: { prev: string; next: string; pick: string };
  invalid?: boolean;
  id?: string;
};

const noop = () => () => {};

/** Month grid date picker. Past days are disabled; arrow keys move between days.
 *  Renders client-side only: "today" must come from the visitor's clock, not the build. */
export function Calendar(props: Props) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  if (!mounted) return <div className="h-[372px] rounded-[1.6rem] border-[3px] border-ink bg-paper md:h-[420px]" aria-hidden />;
  return <CalendarInner {...props} />;
}

function CalendarInner({ value, onChange, locale, labels, invalid, id }: Props) {
  const today = todayISO();
  const initial = value ? parse(value) : new Date();
  const [view, setView] = useState(() => new Date(initial.getFullYear(), initial.getMonth(), 1));
  const [dir, setDir] = useState(1);
  const grid = useRef<HTMLDivElement>(null);
  const intlLocale = locale === "ar" ? "ar-EG" : "en-GB";
  const weekStart = locale === "ar" ? 6 : 0; // Saturday in Arabic (Egypt), Sunday in English

  const days = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const offset = (first.getDay() - weekStart + 7) % 7;
    const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))] as (Date | null)[];
  }, [view, weekStart]);

  const weekdays = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(intlLocale, { weekday: "narrow" });
    // 2023-01-01 was a Sunday.
    return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2023, 0, 1 + ((i + weekStart) % 7))));
  }, [intlLocale, weekStart]);

  const monthLabel = new Intl.DateTimeFormat(intlLocale, { month: "long", year: "numeric" }).format(view);
  const dayFmt = new Intl.DateTimeFormat(intlLocale, { day: "numeric" });
  const fullFmt = new Intl.DateTimeFormat(intlLocale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const thisMonth = new Date();
  const canPrev = view > new Date(thisMonth.getFullYear(), thisMonth.getMonth(), 1);

  const shift = (n: number) => {
    setDir(n);
    setView((v) => new Date(v.getFullYear(), v.getMonth() + n, 1));
  };

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>, d: Date) => {
    const rtl = locale === "ar" ? -1 : 1;
    const delta = { ArrowRight: 1 * rtl, ArrowLeft: -1 * rtl, ArrowDown: 7, ArrowUp: -7 }[e.key];
    if (!delta) return;
    e.preventDefault();
    const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + delta);
    if (iso(next) < today) return;
    if (next.getMonth() !== view.getMonth()) shift(next > d ? 1 : -1);
    requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>(`[data-day="${iso(next)}"]`)?.focus());
  };

  return (
    <div id={id} className={`rounded-[1.6rem] border-[3px] bg-paper p-4 md:p-5 ${invalid ? "border-tomato" : "border-ink"}`}>
      <div className="mb-3 flex items-center justify-between">
        <button type="button" onClick={() => shift(-1)} disabled={!canPrev} aria-label={labels.prev} className="grid size-10 place-items-center rounded-full hover:bg-ink/10 disabled:opacity-25">
          <span className="rtl:rotate-180">←</span>
        </button>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={monthLabel}
            className="display text-2xl"
            initial={{ opacity: 0, y: dir * 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: dir * -14 }}
            transition={{ duration: 0.25 }}
            aria-live="polite"
          >
            {monthLabel}
          </motion.span>
        </AnimatePresence>
        <button type="button" onClick={() => shift(1)} aria-label={labels.next} className="grid size-10 place-items-center rounded-full hover:bg-ink/10">
          <span className="rtl:rotate-180">→</span>
        </button>
      </div>
      <div className="grid grid-cols-7 text-center text-xs font-semibold text-ink/50">
        {weekdays.map((w, i) => (
          <span key={i} className="py-1">
            {w}
          </span>
        ))}
      </div>
      <div ref={grid} role="group" aria-label={labels.pick} className="mt-1 grid grid-cols-7 gap-1">
        {days.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const key = iso(d);
          const past = key < today;
          const selected = key === value;
          const isToday = key === today;
          return (
            <button
              key={key}
              type="button"
              data-day={key}
              disabled={past}
              onClick={() => onChange(key)}
              onKeyDown={(e) => onKey(e, d)}
              aria-pressed={selected}
              aria-label={fullFmt.format(d)}
              tabIndex={selected || (!value && isToday) ? 0 : -1}
              className={`relative aspect-square rounded-full text-sm font-medium transition-colors md:text-base ${
                past ? "text-ink/25" : selected ? "text-sun" : "hover:bg-sun"
              } ${isToday && !selected ? "ring-2 ring-ink/40 ring-inset" : ""}`}
            >
              {selected ? <motion.span layoutId="cal-sel" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", bounce: 0.35, duration: 0.45 }} /> : null}
              <span className="relative">{dayFmt.format(d)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
