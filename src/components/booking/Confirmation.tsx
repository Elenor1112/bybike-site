"use client";

import Link from "next/link";
import { useEffect } from "react";
import { motion } from "motion/react";
import { contact } from "@/data/contact";
import { addons, areas, eventTypes, findItem } from "@/data/booking-options";
import { reducedMotion } from "@/lib/gsap";
import { buildIcs, downloadIcs } from "@/lib/booking/ics";
import { bookingMode } from "@/lib/booking/submit";
import type { BookingDraft } from "@/lib/booking/schema";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { Cart } from "@/components/brand/Cart";
import type { MoodId } from "@/data/moods";

export function Confirmation({ draft, reference, dict, locale, onAgain, mood }: { draft: BookingDraft; reference: string; dict: Dict; locale: Locale; onAgain: () => void; mood?: MoodId | null }) {
  const d = dict.book.done;

  useEffect(() => {
    if (reducedMotion()) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    // Loaded on demand: confetti is only ever needed on this screen.
    import("canvas-confetti").then(({ default: confetti }) => {
      if (cancelled) return;
      // Evening moods throw gold leaf instead of the brand's primary-colour confetti.
      const colors = mood ? ["#ecd3a6", "#c49a66", "#946d46", "#f2e6d2", "#6e4f31"] : ["#FFD400", "#000000", "#E8513A", "#5A4FA2", "#F7A8D8", "#9ED8F6"];
      const fire = (x: number, angle: number) => confetti({ particleCount: 90, spread: 70, startVelocity: 55, origin: { x, y: 0.7 }, angle, colors, scalar: 1.1 });
      fire(0.15, 60);
      fire(0.85, 120);
      t = setTimeout(() => confetti({ particleCount: 140, spread: 120, origin: { y: 0.35 }, colors, shapes: ["circle", "square"] }), 350);
    });
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [mood]);

  const addToCalendar = () => {
    const lines = [
      `Event: ${eventTypes.find((e) => e.id === draft.eventType)?.label.en ?? ""}`,
      `Guests: ${draft.guests}`,
      `Location: ${draft.area === "other" ? draft.areaOther : (areas.find((a) => a.id === draft.area)?.label.en ?? "")}`,
      `Menu: ${draft.items.map((id) => findItem(id)?.item.label.en).filter(Boolean).join(", ")}`,
      draft.addons.length ? `Extras: ${draft.addons.map((id) => addons.find((a) => a.id === id)?.label.en).join(", ")}` : "",
      `byBike: ${contact.salesPhone.display}`,
    ].filter(Boolean);
    downloadIcs(`bybike-${reference}.ics`, buildIcs(draft, reference, lines));
  };

  return (
    <div className="relative mx-auto max-w-3xl py-6 text-center">
      <motion.div initial={{ x: locale === "ar" ? -400 : 400, rotate: 0 }} animate={{ x: 0 }} transition={{ type: "spring", bounce: 0.25, duration: 1.2 }} className="mx-auto w-[min(70vw,320px)]">
        <motion.div initial={{ rotate: 0 }} animate={{ rotate: [0, -2, 2, 0] }} transition={{ delay: 1, duration: 0.6 }}>
          <Cart className="w-full" banner={locale === "ar" ? "مبروك!" : "See you there!"} />
        </motion.div>
      </motion.div>
      <motion.h2
        className="display mt-8 text-[clamp(3rem,8vw,6rem)]"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        tabIndex={-1}
        data-step-title
      >
        {d.title}
      </motion.h2>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.45, duration: 0.7 }}>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed md:text-xl">{d.body}</p>
        <div className="sticker mx-auto mt-8 inline-flex flex-col items-center rounded-2xl bg-paper px-8 py-4">
          <span className="text-sm text-ink/60">{d.ref}</span>
          <span className="display mt-1 text-3xl tracking-wide" dir="ltr">
            {reference}
          </span>
        </div>
        <p className="mt-6">
          {d.call}{" "}
          <a href={`tel:${contact.salesPhone.tel}`} className="font-semibold underline underline-offset-4" dir="ltr">
            {contact.salesPhone.display}
          </a>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={addToCalendar} className="rounded-full bg-ink px-6 py-3 font-semibold text-sun">
            {d.calendar}
          </button>
          <button type="button" onClick={onAgain} className="rounded-full border-[3px] border-ink px-6 py-3 font-semibold">
            {d.again}
          </button>
          <Link href={`/${locale}`} className="rounded-full px-6 py-3 font-semibold underline underline-offset-4">
            {d.home}
          </Link>
        </div>
        {bookingMode === "demo" ? <p className="mx-auto mt-8 w-fit rounded-full bg-ink/8 px-4 py-2 text-sm text-ink/70">{d.demo}</p> : null}
      </motion.div>
    </div>
  );
}
