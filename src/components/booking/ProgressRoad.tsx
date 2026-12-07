"use client";

import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";
import { num, type Locale } from "@/i18n/config";

/**
 * The booking progress bar is a road. A little cart rides to the current step,
 * wheel turning in proportion to the distance it covers.
 */
export function ProgressRoad({ steps, current, onJump, maxReached, locale }: { steps: string[]; current: number; onJump: (i: number) => void; maxReached: number; locale: Locale }) {
  const road = useRef<HTMLDivElement>(null);
  const cart = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const lastX = useRef<number | null>(null);

  useEffect(() => {
    const r = road.current!;
    const c = cart.current!;
    const place = (animate: boolean) => {
      const rtl = locale === "ar" ? -1 : 1;
      const span = r.clientWidth;
      const x = (current / (steps.length - 1)) * span * rtl;
      const wheel = c.querySelector("[data-wheel]");
      const radius = c.clientWidth * (15 / 96);
      const from = lastX.current ?? x;
      lastX.current = x;
      if (!animate || reducedMotion()) {
        gsap.set(c, { x });
        return;
      }
      const state = { x: from };
      gsap.to(state, {
        x,
        duration: 0.9,
        ease: "power2.inOut",
        onUpdate: () => {
          gsap.set(c, { x: state.x });
          const a = angle.current + ((state.x - from) / (2 * Math.PI * radius)) * 360;
          gsap.set(wheel, { rotate: a, transformOrigin: "50% 50%" });
        },
        onComplete: () => {
          angle.current += ((x - from) / (2 * Math.PI * radius)) * 360;
        },
      });
    };
    place(lastX.current !== null);
    const onResize = () => {
      lastX.current = null;
      place(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [current, steps.length, locale]);

  return (
    <div className="relative px-6 pb-2 pt-12 md:px-10">
      <div ref={road} className="relative">
        <div className="h-1.5 rounded-full bg-ink/15" />
        <div
          className="absolute start-0 top-0 h-1.5 rounded-full bg-ink transition-[width] duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
          style={{ width: `${(current / (steps.length - 1)) * 100}%` }}
        />
        <div ref={cart} className="pointer-events-none absolute -top-[46px] -ms-[28px] w-14 start-0" aria-hidden>
          <svg viewBox="0 0 96 60" className="w-full">
            <path d="M8 14 L48 4 L88 14 V19 H8Z" fill="var(--cart-body, #FFD400)" stroke="var(--cart-line, #000)" strokeWidth="3" strokeLinejoin="round" />
            <rect x="13" y="19" width="3" height="16" fill="var(--cart-wheel, #fff)" stroke="var(--cart-line, #000)" strokeWidth="1.5" />
            <rect x="80" y="19" width="3" height="16" fill="var(--cart-wheel, #fff)" stroke="var(--cart-line, #000)" strokeWidth="1.5" />
            <rect x="8" y="34" width="80" height="14" rx="2" fill="var(--cart-body, #FFD400)" stroke="var(--cart-line, #000)" strokeWidth="3" />
            <circle cx="78" cy="54" r="4" fill="var(--cart-wheel, #fff)" stroke="var(--cart-line, #000)" strokeWidth="2" />
            <g data-wheel>
              <circle cx="24" cy="44" r="15" fill="var(--cart-wheel, #fff)" stroke="var(--cart-line, #000)" strokeWidth="3" />
              {Array.from({ length: 8 }, (_, i) => {
                const a = (i * Math.PI) / 4;
                return <line key={i} x1="24" y1="44" x2={24 + Math.cos(a) * 12} y2={44 + Math.sin(a) * 12} stroke="var(--cart-line, #000)" strokeWidth="1.8" />;
              })}
              <circle cx="24" cy="44" r="3" fill="var(--cart-line, #000)" />
            </g>
          </svg>
        </div>
        <ol className="absolute inset-x-0 -top-[5px] flex justify-between">
          {steps.map((label, i) => {
            const reachable = i <= maxReached;
            return (
              <li key={label} className="relative w-0">
                <button
                  type="button"
                  onClick={() => reachable && onJump(i)}
                  disabled={!reachable}
                  aria-current={i === current ? "step" : undefined}
                  className={`block size-4 -translate-x-1/2 rounded-full border-[3px] border-ink transition-colors rtl:translate-x-1/2 ${i <= current ? "bg-ink" : "bg-paper"}`}
                >
                  <span className="sr-only">
                    {num(i + 1, locale)}. {label}
                  </span>
                </button>
                <span
                  className={`absolute top-6 -translate-x-1/2 whitespace-nowrap text-xs font-semibold rtl:translate-x-1/2 md:text-sm ${i === current ? "text-ink" : "text-ink/45"} ${
                    i === current ? "" : "hidden sm:block"
                  }`}
                  aria-hidden
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
