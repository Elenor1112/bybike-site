"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/motion/Reveal";

export function Faq() {
  const { dict } = useLocale();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-sun py-24 md:py-32" aria-labelledby="faq-title">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
        <Reveal id="faq-title" className="display text-huge lg:sticky lg:top-28 lg:self-start">
          {dict.faq.title}
        </Reveal>
        <ul className="border-t-[3px] border-ink">
          {dict.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="border-b-[3px] border-ink">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-start text-xl font-semibold md:text-2xl"
                  >
                    {item.q}
                    <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-ink text-sun" aria-hidden>
                      <span className="absolute h-[3px] w-4 rounded-full bg-current" />
                      <motion.span className="absolute h-4 w-[3px] rounded-full bg-current" animate={{ scaleY: isOpen ? 0 : 1 }} transition={{ duration: 0.25 }} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[60ch] pb-7 text-lg leading-relaxed">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
