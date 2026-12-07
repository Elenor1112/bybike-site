"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { bikisMenu } from "@/data/bikis-menu";
import { num, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { useLocale } from "@/components/providers/LocaleProvider";
import { PalmLeaf, Sparkle, stickerFor } from "@/components/brand/Stickers";
import { BikisWordmark } from "@/components/brand/BikisWordmark";

export function MenuList({ catId, locale, dict, compact = false }: { catId: string; locale: Locale; dict: Dict; compact?: boolean }) {
  const cat = bikisMenu.find((c) => c.id === catId)!;
  return (
    <ul className={compact ? "space-y-4" : "space-y-5"}>
      {cat.items.map((item) => (
        <li key={item.name.en}>
          <div className="flex items-baseline gap-2">
            <span className="bikis text-xl text-indigo-ink md:text-2xl">{item.name[locale]}</span>
            <span className="mb-1.5 flex-1 border-b-[3px] border-dotted border-indigo/50" aria-hidden />
            <span className="bikis whitespace-nowrap text-xl text-indigo-ink md:text-2xl">
              {num(item.price, locale)} <span className="text-sm">{dict.bikis.currency}</span>
            </span>
          </div>
          {item.desc ? <p className="mt-0.5 max-w-[52ch] text-sm text-indigo-ink">{item.desc[locale]}</p> : null}
          {item.note ? <p className="mt-0.5 text-sm font-semibold text-tomato-ink">{item.note[locale]}</p> : null}
        </li>
      ))}
    </ul>
  );
}

export function BikisMenu() {
  const { dict, locale } = useLocale();
  const [active, setActive] = useState(bikisMenu[0].id);
  const cat = bikisMenu.find((c) => c.id === active)!;
  const Sticker = stickerFor[cat.sticker];

  return (
    <section id="menu" className="relative overflow-hidden bg-paper py-24 md:py-32" aria-labelledby="bikis-title">
      <div className="wrap">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-t-[min(40vw,420px)] rounded-b-[2rem] border-[3px] border-indigo bg-mustard px-5 pb-12 pt-24 md:px-14 md:pb-16 md:pt-32">
          <PalmLeaf className="pointer-events-none absolute -start-10 bottom-0 w-44 -scale-x-100 opacity-90 md:w-60" />
          <PalmLeaf className="pointer-events-none absolute -end-12 top-24 w-44 opacity-90 md:w-64" />

          <h2 id="bikis-title">
            <BikisWordmark className="mx-auto w-[min(100%,520px)]" sub={locale === "ar" ? "المنيو" : "MENU"} label={dict.bikis.title} />
          </h2>
          <p className="mt-4 text-center text-indigo-ink">{dict.bikis.sub}</p>

          <div role="tablist" aria-label={dict.bikis.title} className="no-scrollbar relative mt-10 flex gap-2 overflow-x-auto pb-2 md:justify-center">
            {bikisMenu.map((c) => (
              <button
                key={c.id}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={active === c.id}
                aria-controls="bikis-panel"
                onClick={() => setActive(c.id)}
                className={`bikis relative shrink-0 rounded-full border-[3px] border-indigo px-4 py-2 text-lg transition-colors ${
                  active === c.id ? "text-paper" : "bg-paper/70 text-indigo-ink hover:bg-paper"
                }`}
              >
                {active === c.id ? <motion.span layoutId="bikis-tab" className="absolute inset-0 -z-0 rounded-full bg-indigo-ink" transition={{ type: "spring", bounce: 0.25, duration: 0.5 }} /> : null}
                <span className="relative">{c.title[locale]}</span>
              </button>
            ))}
          </div>

          <div className="relative mt-10 grid gap-8 md:grid-cols-[1fr_200px] md:items-start">
            <div id="bikis-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="bikis mb-6 text-4xl text-tomato-ink md:text-5xl">{cat.title[locale]}</h3>
                  <MenuList catId={active} locale={locale} dict={dict} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="relative mx-auto hidden w-44 md:block">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={cat.sticker}
                  initial={{ scale: 0, rotate: -40 }}
                  animate={{ scale: 1, rotate: 0, y: [0, -8, 0] }}
                  exit={{ scale: 0, rotate: 40 }}
                  transition={{ type: "spring", bounce: 0.55, duration: 0.6, y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" } }}
                >
                  <Sticker className="w-full" />
                </motion.div>
              </AnimatePresence>
              <Sparkle className="absolute -top-2 end-0 size-8" />
              <Sparkle className="absolute bottom-6 -start-4 size-5" />
            </div>
          </div>

          <div className="relative mt-12 flex flex-wrap justify-center gap-3">
            <Link href={`/${locale}/menu`} className="bikis rounded-full border-[3px] border-indigo bg-tomato-ink px-6 py-3 text-xl text-paper shadow-[4px_4px_0_0_var(--color-indigo)]">
              {dict.bikis.full}
            </Link>
            <a href="/media/brand/bikis-menu.pdf" download className="bikis rounded-full border-[3px] border-indigo bg-paper px-6 py-3 text-xl text-indigo-ink">
              {dict.bikis.pdf}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
