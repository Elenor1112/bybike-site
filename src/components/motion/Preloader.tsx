"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, markIntroDone, reducedMotion } from "@/lib/gsap";
import { Unicycle } from "@/components/brand/Unicycle";

/**
 * First-visit intro: the unicycle drops in and spins, the wordmark rises, then the wheel
 * rolls off-screen and the yellow curtain lifts. Once per session; skipped for reduced motion.
 * Visibility before hydration is controlled by CSS + an inline head script (see layout).
 */
export function Preloader({ tagline }: { tagline: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (html.dataset.intro === "seen" || reducedMotion()) {
        setDone(true);
        markIntroDone();
        return;
      }
      try {
        sessionStorage.setItem("bybike:intro", "1");
      } catch {}
      html.style.overflow = "hidden";
      const rtl = html.dir === "rtl" ? -1 : 1;
      const unlock = () => {
        html.style.overflow = "";
        setDone(true);
      };
      const tl = gsap.timeline({ onComplete: unlock, defaults: { ease: "power3.out" } });
      tl.from(".pl-wheel", { yPercent: -160, rotate: -90 * rtl, duration: 0.75, ease: "bounce.out" })
        .to(".pl-wheel [data-wheel]", { rotate: 540 * rtl, transformOrigin: "50% 50%", duration: 1.3, ease: "power2.inOut" }, 0.1)
        .from(".pl-word > span", { yPercent: 115, duration: 0.65, stagger: 0.07 }, 0.3)
        .from(".pl-tag", { autoAlpha: 0, y: 12, duration: 0.45 }, 0.7)
        .to(".pl-wheel", { x: () => window.innerWidth * rtl, rotate: 360 * rtl, duration: 0.75, ease: "power2.in" }, 1.3)
        .to(".pl-word, .pl-tag", { autoAlpha: 0, y: -20, duration: 0.3 }, 1.35)
        .to(".pl-curtain", { clipPath: "ellipse(140% 0% at 50% 0%)", duration: 0.9, ease: "expo.inOut" }, 1.45)
        .add(markIntroDone, 1.7);
      return () => {
        html.style.overflow = "";
      };
    },
    { scope: ref },
  );

  if (done) return null;
  return (
    <div ref={ref} className="preloader fixed inset-0 z-[100]" aria-hidden>
      <div
        className="pl-curtain grain absolute inset-0 flex flex-col items-center justify-center gap-6 bg-sun text-ink"
        style={{ clipPath: "ellipse(140% 140% at 50% 0%)" }}
      >
        <div className="pl-wheel w-24 md:w-32">
          <Unicycle className="w-full" wheel="var(--color-sun)" rim="var(--color-ink)" spokes={10} />
        </div>
        <div className="pl-word flex overflow-hidden text-6xl md:text-8xl" dir="ltr">
          <span className="font-body inline-block" style={{ fontWeight: 300 }}>
            by
          </span>
          <span className="font-body inline-block" style={{ fontWeight: 700, letterSpacing: "-0.04em" }}>
            Bike
          </span>
        </div>
        <p className="pl-tag text-sm md:text-base">{tagline}</p>
      </div>
    </div>
  );
}
