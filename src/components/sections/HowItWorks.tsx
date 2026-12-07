"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Cart } from "@/components/brand/Cart";
import { num } from "@/i18n/config";
import { rollCart } from "@/lib/roll-cart";

/**
 * Three steps in a pinned horizontal track. On step three the cart rolls in,
 * its wheel turning with the scroll. Stacks vertically on small screens.
 */
export function HowItWorks() {
  const { dict, locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const steps = dict.how.steps;

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const rtl = locale === "ar" ? -1 : 1;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const track = q(".hiw-track")[0] as HTMLElement;
        const distance = () => track.scrollWidth - window.innerWidth;
        const scroll = gsap.to(track, {
          x: () => -distance() * rtl,
          ease: "none",
          scrollTrigger: { trigger: ref.current, pin: true, scrub: 0.8, start: "top top", end: () => `+=${distance()}`, invalidateOnRefresh: true },
        });
        // Step 3: the cart rolls in from off-screen; wheel angle = distance / circumference.
        rollCart(q(".hiw-cart")[0] as HTMLElement, rtl, {
          trigger: q(".hiw-step-3")[0],
          containerAnimation: scroll,
          start: rtl === 1 ? "left right" : "right left",
          end: "center center",
          scrub: true,
        });
        q(".hiw-step").forEach((step) => {
          gsap.from(step.querySelectorAll(".hiw-in"), {
            y: 60,
            autoAlpha: 0,
            stagger: 0.08,
            scrollTrigger: { trigger: step, containerAnimation: scroll, start: rtl === 1 ? "left 75%" : "right 25%", toggleActions: "play none none reverse" },
          });
        });
      });
      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const cart = q(".hiw-cart")[0] as HTMLElement;
        rollCart(cart, rtl, { trigger: cart, start: "top bottom", end: "center 60%", scrub: true });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const visuals = [
    <div key="v1" className="relative mx-auto h-[300px] w-full max-w-[520px] md:h-[380px]">
      {["/media/form/station-american.webp", "/media/form/station-dessert.webp", "/media/form/station-oriental.webp"].map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={1400}
          height={525}
          sizes="(min-width: 900px) 34vw, 90vw"
          className={`hiw-in absolute w-[88%] rounded-2xl border-[3px] border-ink sticker-soft ${
            ["start-0 top-0 rotate-[-6deg]", "end-0 top-[30%] rotate-[4deg]", "start-[6%] bottom-0 rotate-[-2deg]"][i]
          }`}
        />
      ))}
    </div>,
    <div key="v2" className="relative mx-auto h-[300px] w-full max-w-[520px] md:h-[380px]">
      <Image
        src="/media/form/addon-bike-full.webp"
        alt=""
        width={1400}
        height={933}
        sizes="(min-width: 900px) 30vw, 80vw"
        className="hiw-in absolute start-0 top-0 w-[78%] rotate-[-4deg] rounded-2xl border-[3px] border-ink sticker-soft"
      />
      <Image
        src="/media/form/addon-cups.webp"
        alt=""
        width={1400}
        height={967}
        sizes="(min-width: 900px) 22vw, 60vw"
        className="hiw-in absolute bottom-0 end-0 w-[56%] rotate-[5deg] rounded-2xl border-[3px] border-ink sticker-soft"
      />
    </div>,
    <div key="v3" className="relative mx-auto w-full max-w-[520px] overflow-visible">
      <div className="hiw-cart">
        <Cart className="w-full" banner={locale === "ar" ? "باي بايك" : "Spreading Happiness"} />
      </div>
      <div className="mx-[4%] -mt-1 h-1.5 rounded-full bg-ink" />
    </div>,
  ];

  return (
    <section ref={ref} className="relative overflow-hidden bg-sun" aria-labelledby="how-title">
      <div className="hiw-track flex flex-col min-[900px]:h-dvh min-[900px]:w-max min-[900px]:flex-row">
        <div className="wrap flex shrink-0 items-center py-24 min-[900px]:w-[44vw] min-[900px]:py-0">
          <h2 id="how-title" className="display text-huge max-w-[10ch]">
            {dict.how.title}
          </h2>
        </div>
        {steps.map((step, i) => (
          <article
            key={i}
            className={`hiw-step hiw-step-${i + 1} wrap grid shrink-0 content-center gap-10 border-ink py-16 min-[900px]:w-[78vw] min-[900px]:grid-cols-[1fr_1.1fr] min-[900px]:border-s-[3px] min-[900px]:py-0 lg:w-[68vw]`}
          >
            <div>
              <span className="hiw-in display block text-[clamp(5rem,12vw,10rem)] text-ink/15" aria-hidden>
                {num(i + 1, locale)}
              </span>
              <h3 className="hiw-in display mt-2 text-5xl md:text-6xl">{step.title}</h3>
              <p className="hiw-in mt-5 max-w-[38ch] text-lg leading-relaxed md:text-xl">{step.body}</p>
            </div>
            {visuals[i]}
          </article>
        ))}
        <div className="hidden shrink-0 min-[900px]:block min-[900px]:w-[8vw]" />
      </div>
    </section>
  );
}
