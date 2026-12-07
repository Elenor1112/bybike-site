"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP, reducedMotion } from "@/lib/gsap";
import { rollCart } from "@/lib/roll-cart";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Cart } from "@/components/brand/Cart";
import { Swirl } from "@/components/brand/Swirl";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";

export function FinalCta() {
  const { dict, locale } = useLocale();
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const cart = ref.current!.querySelector<HTMLElement>(".final-cart")!;
      rollCart(cart, locale === "ar" ? -1 : 1, { trigger: ref.current, start: "top 85%", end: "center 55%", scrub: 0.6 }, 1.6);
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="grain relative isolate overflow-hidden bg-sun pb-0 pt-24 md:pt-32" aria-labelledby="final-title">
      <Swirl className="pointer-events-none absolute start-1/2 top-1/2 -z-10 size-[150vmax] -translate-x-1/2 -translate-y-1/2 opacity-60" color="#fff3a6" />
      <div className="wrap text-center">
        <Reveal id="final-title" className="display text-mega mx-auto max-w-[11ch]">
          {dict.final.title}
        </Reveal>
        <p className="mt-6 text-xl md:text-2xl">{dict.final.sub}</p>
        <div className="mt-10">
          <Magnetic strength={0.45}>
            <Link href={`/${locale}/book`} className="sticker inline-flex rounded-full bg-ink px-10 py-5 text-xl font-semibold text-sun transition-transform active:scale-95 md:text-2xl">
              {dict.final.cta}
            </Link>
          </Magnetic>
        </div>
      </div>
      <div className="relative mx-auto mt-14 w-[min(88vw,620px)]">
        <div className="final-cart">
          <Cart className="w-full" banner={locale === "ar" ? "باي بايك" : "Spreading Happiness"} />
        </div>
      </div>
      <div className="h-6 bg-ink" />
    </section>
  );
}
