"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from "@/lib/gsap";

/**
 * The parade: a little byBike cart rolls along the bottom of the screen as you scroll.
 * Its wheel turns exactly as far as it travels (rotation = distance / circumference).
 */
export function RoadProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const cart = root.querySelector<HTMLElement>(".rp-cart")!;
      const wheels = root.querySelectorAll<SVGGElement>("[data-wheel]");
      const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
      const WHEEL_R_RATIO = 15 / 96; // wheel radius as a share of the cart's drawn width
      let lastX = 0;
      let angle = 0;
      let visible = false;

      const setX = gsap.quickSetter(cart, "x", "px");
      const update = (p: number) => {
        const track = root.clientWidth - cart.clientWidth - 24;
        const x = p * track * rtl;
        const r = cart.clientWidth * WHEEL_R_RATIO;
        angle += ((x - lastX) / (2 * Math.PI * r)) * 360;
        lastX = x;
        setX(x);
        gsap.set(wheels, { rotate: angle, transformOrigin: "50% 50%" });
        const show = p > 0.02 && p < 0.995;
        if (show !== visible) {
          visible = show;
          gsap.to(root, { autoAlpha: show ? 1 : 0, duration: 0.3, overwrite: true });
        }
      };

      if (reducedMotion()) {
        gsap.set(root, { autoAlpha: 0 });
        return;
      }
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => update(self.progress),
      });
      update(st.progress);
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="no-print pointer-events-none fixed inset-x-0 bottom-1.5 z-40 h-7 opacity-0 md:bottom-3 md:h-12" aria-hidden>
      <div className="absolute inset-x-3 bottom-[3px] border-t-2 border-dashed border-ink/40" />
      <div className="rp-cart absolute bottom-0 start-3 h-full w-auto">
        <svg viewBox="0 0 96 60" className="h-full w-auto">
          {/* canopy */}
          <path d="M8 14 L48 4 L88 14 V19 H8Z" fill="#FFD400" stroke="#000" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="13" y="19" width="3" height="16" fill="#fff" stroke="#000" strokeWidth="1.5" />
          <rect x="80" y="19" width="3" height="16" fill="#fff" stroke="#000" strokeWidth="1.5" />
          {/* body */}
          <rect x="8" y="34" width="80" height="14" rx="2" fill="#FFD400" stroke="#000" strokeWidth="2.5" />
          {/* caster */}
          <circle cx="78" cy="54" r="4" fill="#fff" stroke="#000" strokeWidth="2" />
          {/* wheel */}
          <g data-wheel>
            <circle cx="24" cy="44" r="15" fill="#fff" stroke="#000" strokeWidth="2.5" />
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i * Math.PI) / 4;
              return <line key={i} x1="24" y1="44" x2={24 + Math.cos(a) * 12} y2={44 + Math.sin(a) * 12} stroke="#000" strokeWidth="1.6" />;
            })}
            <circle cx="24" cy="44" r="2.6" fill="#000" />
          </g>
        </svg>
      </div>
    </div>
  );
}
