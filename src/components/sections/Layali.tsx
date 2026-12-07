"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { useLocale } from "@/components/providers/LocaleProvider";
import { photos } from "@/data/media";

function Lantern({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 130" className={className} aria-hidden>
      <path d="M30 0v22" stroke="#FFD400" strokeWidth="2" />
      <path d="M22 22h16l4 10H18Z" fill="#C8102E" stroke="#FFD400" strokeWidth="2" />
      <path d="M18 32h24l6 34-18 22-18-22Z" fill="#FFB800" opacity=".95" />
      <path d="M18 32h24l6 34-18 22-18-22Z M30 32v56 M12 66h36" fill="none" stroke="#7a0a1c" strokeWidth="2.5" />
      <circle cx="30" cy="58" r="7" fill="#fff6c2" className="lantern-glow" />
      <path d="M24 88h12l-2 10h-8Z" fill="#C8102E" stroke="#FFD400" strokeWidth="2" />
      <path d="M30 98v14" stroke="#FFD400" strokeWidth="2" />
      <circle cx="30" cy="116" r="4" fill="#FFD400" />
    </svg>
  );
}

/** Ramadan nights: the carts in khayamiya and lanterns (from byBike's #layalibybike posts). */
export function Layali() {
  const { dict, locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const l = dict.layali;

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      if (reducedMotion()) return;
      q(".lantern").forEach((el, i) => {
        gsap.fromTo(el, { rotate: -6 }, { rotate: 6, duration: 2.4 + i * 0.4, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "50% 0%" });
      });
      gsap.to(q(".bulb"), {
        opacity: 0.35,
        duration: () => gsap.utils.random(0.6, 1.6),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.12, from: "random" },
      });
      gsap.from(q(".layali-photo"), {
        y: 80,
        rotate: (i) => [-6, 4, -3, 5][i] ?? 0,
        autoAlpha: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: q(".layali-grid")[0], start: "top 75%", once: true },
      });
    },
    { scope: ref },
  );

  const shots = [photos.layaliSign, photos.ramadanCart, photos.layaliGarden, photos.ramadanCrew];
  return (
    <section ref={ref} className="on-dark relative overflow-hidden bg-[#14060a] py-24 text-paper md:py-32" aria-labelledby="layali-title">
      {/* khayamiya-inspired border */}
      <div
        className="absolute inset-x-0 top-0 h-5"
        style={{
          background:
            "repeating-linear-gradient(90deg,#C8102E 0 18px,#FFD400 18px 22px,#0E6E4E 22px 40px,#FFD400 40px 44px)",
        }}
        aria-hidden
      />
      {/* string lights */}
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 top-5 h-24 w-full" aria-hidden>
        <path d="M0 10 Q300 100 600 50 Q900 0 1200 30" fill="none" stroke="#3a2a1a" strokeWidth="2" />
        {Array.from({ length: 22 }, (_, i) => {
          // Points along the two quadratic segments of the wire.
          const t = i / 21;
          const [p0, c, p1] = t < 0.5 ? [[0, 10], [300, 100], [600, 50]] : [[600, 50], [900, 0], [1200, 30]];
          const u = t < 0.5 ? t * 2 : (t - 0.5) * 2;
          const x = (1 - u) ** 2 * p0[0] + 2 * u * (1 - u) * c[0] + u ** 2 * p1[0];
          const y = (1 - u) ** 2 * p0[1] + 2 * u * (1 - u) * c[1] + u ** 2 * p1[1];
          return <circle key={i} className="bulb" cx={x} cy={y + 8} r="6" fill={i % 3 === 0 ? "#FFD400" : i % 3 === 1 ? "#FFB0A8" : "#fff2b0"} />;
        })}
      </svg>
      <Lantern className="lantern absolute start-[8%] top-0 w-10 md:w-14" />
      <Lantern className="lantern absolute end-[10%] top-0 w-12 md:w-16" />
      <Lantern className="lantern absolute end-[34%] top-0 hidden w-9 md:block" />

      <div className="wrap relative grid gap-14 pt-16 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <p className="text-lg text-sun">{l.kicker}</p>
          <h2 id="layali-title" className="mt-2">
            <span className="block font-[family-name:var(--font-lalezar)] text-[clamp(3.5rem,9vw,7.5rem)] leading-[1.05] text-sun" lang="ar" dir="rtl">
              ليالي باي بايك
            </span>
            {locale === "en" ? <span className="display mt-2 block text-4xl md:text-5xl">{l.title}</span> : null}
          </h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-paper/85 md:text-xl">{l.body}</p>
          <p className="mt-6 text-sm text-paper/55">{l.note}</p>
        </div>
        <div className="layali-grid grid grid-cols-2 gap-4 md:gap-5">
          {shots.map((ph, i) => (
            <figure key={ph.src} className={`layali-photo overflow-hidden rounded-2xl border-2 border-sun/70 ${i % 2 ? "mt-10" : ""}`}>
              <Image src={ph.src} alt={ph.alt[locale]} width={ph.w} height={ph.h} sizes="(min-width: 1024px) 26vw, 46vw" className="aspect-[3/4] w-full object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
