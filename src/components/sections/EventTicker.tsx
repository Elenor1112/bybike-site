"use client";

import { eventTypes } from "@/data/booking-options";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Marquee } from "@/components/motion/Marquee";
import { Unicycle } from "@/components/brand/Unicycle";
import { EventIcon } from "@/components/brand/EventIcon";

export function EventTicker() {
  const { locale } = useLocale();
  const half = Math.ceil(eventTypes.length / 2);
  const rows = [eventTypes.slice(0, half), eventTypes.slice(half)];
  return (
    // The band is wider than the viewport and tilted; the wrapper clips its corners.
    <div className="relative z-10 -my-6 overflow-x-clip py-6">
    <section aria-label={locale === "ar" ? "أنواع الفعاليات" : "Event types"} className="-mx-[3%] -rotate-2 bg-ink py-4 text-sun md:py-6">
      {rows.map((row, r) => (
        <Marquee key={r} reverse={r === 1} speed={r === 0 ? 80 : 60} className={r === 1 ? "mt-2 text-paper" : ""}>
          {[...row, ...row].map((e, i) => (
            <span key={`${e.id}-${i}`} className="flex items-center gap-5 px-5 md:gap-8 md:px-8" lang={locale}>
              <EventIcon name={e.icon} className="size-8 md:size-11" />
              <span className="display whitespace-nowrap text-4xl md:text-6xl">{e.label[locale]}</span>
              <Unicycle className="h-7 w-auto md:h-9" wheel="transparent" rim="currentColor" />
            </span>
          ))}
        </Marquee>
      ))}
    </section>
    </div>
  );
}
