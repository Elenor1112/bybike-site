"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from "@/lib/gsap";

/**
 * Endless ticker that speeds up with scroll velocity and flips direction with scroll direction.
 * `reverse` runs a row the other way; RTL pages flip everything.
 */
export function Marquee({
  children,
  speed = 70,
  reverse = false,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const track = ref.current!.querySelector<HTMLElement>(".mq-track")!;
      const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
      const base = (reverse ? -1 : 1) * rtl;
      let x = 0;
      let boost = 0;
      let scrollDir = 1;
      const setX = gsap.quickSetter(track, "x", "px");
      const tick = (_t: number, dt: number) => {
        const half = track.scrollWidth / 2;
        if (!half) return;
        x -= ((speed + boost) * dt) / 1000 * base * scrollDir;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        setX(x);
        boost *= 0.92;
      };
      gsap.ticker.add(tick);
      const st = ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          scrollDir = self.direction;
          boost = Math.min(Math.abs(self.getVelocity()) / 4, 900);
        },
      });
      return () => {
        gsap.ticker.remove(tick);
        st.kill();
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="mq-track flex w-max will-change-transform" dir="ltr">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
