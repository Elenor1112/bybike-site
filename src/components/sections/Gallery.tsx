"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { galleryOrder } from "@/data/media";
import { contact } from "@/data/contact";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/motion/Reveal";

export function Gallery() {
  const { dict, locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const cols = [0, 1, 2, 3].map((c) => galleryOrder.map((p, i) => ({ p, i })).filter(({ i }) => i % 4 === c));

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const speeds = [-12, 10, -18, 6];
      gsap.utils.toArray<HTMLElement>(".g-col", ref.current).forEach((col, i) => {
        gsap.fromTo(col, { yPercent: -speeds[i] / 2 }, { yPercent: speeds[i] / 2, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref },
  );

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + galleryOrder.length) % galleryOrder.length)), []);

  useEffect(() => {
    if (open === null) return;
    const rtl = locale === "ar" ? -1 : 1;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(rtl);
      if (e.key === "ArrowLeft") step(-rtl);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, step, locale]);

  const current = open === null ? null : galleryOrder[open];
  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-24 text-paper md:py-32 on-dark" aria-labelledby="gallery-title">
      <div className="wrap mb-14 flex flex-wrap items-end justify-between gap-6">
        <Reveal id="gallery-title" className="display text-huge text-sun">
          {dict.gallery.title}
        </Reveal>
        <a href={contact.socials.instagram.url} target="_blank" rel="noreferrer" className="rounded-full border-2 border-sun px-6 py-3 font-semibold text-sun hover:bg-sun hover:text-ink">
          {dict.gallery.follow}
        </a>
      </div>
      {/* Desktop: four parallax columns. */}
      <div className="wrap hidden grid-cols-4 gap-5 md:grid">
        {cols.map((col, c) => (
          <div key={c} className="g-col flex flex-col gap-5">
            {col.map(({ p, i }) => (
              <button key={p.src} type="button" onClick={() => setOpen(i)} className="group block overflow-hidden rounded-2xl" aria-label={p.alt[locale]}>
                <motion.div layoutId={`g-${i}`} className="overflow-hidden rounded-2xl">
                  <Image src={p.src} alt={p.alt[locale]} width={p.w} height={p.h} sizes="24vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
                </motion.div>
              </button>
            ))}
          </div>
        ))}
      </div>
      {/* Mobile: two columns, all photos. */}
      <div className="wrap grid grid-cols-2 gap-3 md:hidden">
        {[0, 1].map((c) => (
          <div key={c} className="flex flex-col gap-3">
            {galleryOrder.map((p, i) =>
              i % 2 === c ? (
                <button key={p.src} type="button" onClick={() => setOpen(i)} className="block overflow-hidden rounded-2xl" aria-label={p.alt[locale]}>
                  <Image src={p.src} alt={p.alt[locale]} width={p.w} height={p.h} sizes="46vw" className="h-auto w-full" />
                </button>
              ) : null,
            )}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {current && open !== null ? (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-ink/92 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt[locale]}
          >
            <motion.div layoutId={`g-${open}`} className="relative max-h-[86dvh] overflow-hidden rounded-3xl" onClick={(e) => e.stopPropagation()}>
              <Image src={current.src} alt={current.alt[locale]} width={current.w} height={current.h} sizes="90vw" className="max-h-[86dvh] w-auto object-contain" />
            </motion.div>
            <div className="absolute inset-x-0 bottom-6 flex justify-center gap-3" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => step(-1)} className="rounded-full bg-paper px-5 py-3 font-semibold text-ink" aria-label={dict.gallery.prev}>
                <span className="inline-block rtl:rotate-180">←</span>
              </button>
              <button type="button" onClick={close} className="rounded-full bg-sun px-6 py-3 font-semibold text-ink" autoFocus>
                {dict.gallery.close}
              </button>
              <button type="button" onClick={() => step(1)} className="rounded-full bg-paper px-5 py-3 font-semibold text-ink" aria-label={dict.gallery.next}>
                <span className="inline-block rtl:rotate-180">→</span>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
