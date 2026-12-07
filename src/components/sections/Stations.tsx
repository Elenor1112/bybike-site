"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { stations } from "@/data/booking-options";
import { num } from "@/i18n/config";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/motion/Reveal";

/** byBike's nine station banners on a swipeable rail (touch, trackpad, mouse-drag or buttons). */
export function Stations() {
  const { dict, locale } = useLocale();
  const rail = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = rail.current!;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const pos = Math.abs(el.scrollLeft);
      setAtStart(pos < 8);
      setAtEnd(pos > max - 8);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });

    // Mouse drag-to-scroll (touch already scrolls natively).
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.style.scrollSnapType = "none";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.style.scrollSnapType = "";
    };
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("scroll", update);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);

  const nudge = (dir: 1 | -1) => {
    const el = rail.current!;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? 400) + 24;
    el.scrollBy({ left: step * dir * (locale === "ar" ? -1 : 1), behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-sun py-24 md:py-32" aria-labelledby="stations-title">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div>
          <Reveal id="stations-title" className="display text-huge">
            {dict.stations.title}
          </Reveal>
          <p className="mt-4 max-w-[46ch] text-xl">{dict.stations.sub}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            disabled={atStart}
            aria-label={locale === "ar" ? "السابق" : "Previous"}
            className="grid size-14 place-items-center rounded-full border-[3px] border-ink bg-paper text-2xl transition disabled:opacity-30 enabled:hover:bg-ink enabled:hover:text-sun"
          >
            <span className="rtl:rotate-180">←</span>
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            disabled={atEnd}
            aria-label={locale === "ar" ? "التالي" : "Next"}
            className="grid size-14 place-items-center rounded-full border-[3px] border-ink bg-paper text-2xl transition disabled:opacity-30 enabled:hover:bg-ink enabled:hover:text-sun"
          >
            <span className="rtl:rotate-180">→</span>
          </button>
        </div>
      </div>

      <div
        ref={rail}
        className="no-scrollbar mt-12 flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-6 active:cursor-grabbing"
        tabIndex={0}
        aria-label={dict.stations.hint}
      >
        {stations.map((s) => (
          <article key={s.id} data-card className="w-[min(86vw,560px)] shrink-0 snap-start">
            <div className="overflow-hidden rounded-[1.6rem] border-[3px] border-ink bg-paper sticker">
              <Image src={s.image} alt={s.title[locale]} width={1400} height={525} sizes="(min-width: 768px) 560px, 86vw" className="pointer-events-none aspect-[8/3] w-full select-none object-cover" draggable={false} />
              <div className="p-5 md:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="display text-3xl">{s.title[locale]}</h3>
                  <span className="text-sm text-ink/60">
                    {num(s.items.length, locale)} {dict.stations.items}
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.slice(0, 7).map((it) => (
                    <li key={it.id} className="rounded-full border-2 border-ink/80 px-3 py-1 text-sm">
                      {it.label[locale]}
                    </li>
                  ))}
                  {s.items.length > 7 ? <li className="rounded-full bg-ink px-3 py-1 text-sm text-sun">+{num(s.items.length - 7, locale)}</li> : null}
                </ul>
                <Link href={`/${locale}/book?station=${s.id}`} className="mt-5 inline-block font-semibold underline decoration-2 underline-offset-4 hover:decoration-4">
                  {dict.stations.add}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
