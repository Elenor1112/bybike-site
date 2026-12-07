"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/motion/Reveal";
import { photos } from "@/data/media";

function SweetPotato({ className = "" }: { className?: string }) {
  // The bike that started it all sold batata. A little nod to it.
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden>
      <path d="M18 70c-6-26 26-50 70-52 46-2 92 14 96 40 4 28-40 48-92 46-46-2-68-12-74-34Z" fill="#8E4B6E" stroke="#000" strokeWidth="5" />
      <path d="M100 26c34 2 66 14 68 32 2 20-30 34-70 34" fill="none" stroke="#F28C28" strokeWidth="16" strokeLinecap="round" opacity=".95" />
      <ellipse cx="74" cy="62" rx="4.5" ry="7" fill="#000" />
      <ellipse cx="100" cy="60" rx="4.5" ry="7" fill="#000" />
      <path d="M78 78q10 9 20 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
      <path d="M40 40c-4-6-2-12 2-14M150 30c4-6 10-6 12-4" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Stamp({ big, small, className = "" }: { big: string; small: string; className?: string }) {
  return (
    <div className={`stamp grid size-32 place-items-center rounded-full border-[3px] border-ink text-center md:size-40 ${className}`}>
      <div className="px-3">
        <div className="display text-4xl md:text-5xl">{big}</div>
        <div className="mt-1 text-xs leading-tight md:text-sm">{small}</div>
      </div>
    </div>
  );
}

export function Story() {
  const { dict, locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const s = dict.story;

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(ref);
      q("[data-speed]").forEach((el) => {
        const speed = Number((el as HTMLElement).dataset.speed);
        gsap.fromTo(el, { yPercent: 18 * speed }, { yPercent: -18 * speed, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(q(".stamp"), {
        scale: 1.6,
        rotate: (i) => (i % 2 ? -30 : 30),
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.15,
        ease: "back.out(2.4)",
        scrollTrigger: { trigger: q(".stamps")[0], start: "top 75%", once: true },
      });
      gsap.to(q(".potato"), { rotate: 8, y: -8, duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
    },
    { scope: ref },
  );

  const pics = [photos.hoodies, photos.popcorn, photos.ladiesCart];
  return (
    <section id="story" ref={ref} className="relative overflow-hidden bg-paper py-24 md:py-36" aria-labelledby="story-title">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SweetPotato className="potato mb-6 w-28 md:w-36" />
          <Reveal id="story-title" className="display text-huge max-w-[13ch]">
            {s.title}
          </Reveal>
          <div className="mt-8 max-w-[52ch] space-y-5 text-lg leading-relaxed md:text-xl">
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="stamps mt-10 flex flex-wrap gap-4">
            <Stamp big={s.stamps.est.big} small={s.stamps.est.small} className="rotate-[-8deg] bg-sun" />
            <Stamp big={s.stamps.followers.big} small={s.stamps.followers.small} className="rotate-[5deg] bg-tomato-ink text-paper" />
            <Stamp big={s.stamps.posts.big} small={s.stamps.posts.small} className="rotate-[-3deg] bg-lilac" />
          </div>
        </div>

        <div className="relative h-[560px] md:h-[680px]">
          {pics.map((ph, i) => (
            <figure
              key={ph.src}
              data-speed={[0.6, 1.4, 1][i]}
              className={`absolute overflow-hidden rounded-2xl border-[3px] border-ink bg-ink sticker-soft ${
                [
                  "start-0 top-6 w-[52%] rotate-[-5deg]",
                  "end-0 top-0 w-[46%] rotate-[4deg]",
                  "start-[22%] bottom-0 w-[50%] rotate-[2deg]",
                ][i]
              }`}
            >
              <Image src={ph.src} alt={ph.alt[locale]} width={ph.w} height={ph.h} sizes="(min-width: 1024px) 26vw, 50vw" className="aspect-[3/4] h-auto w-full object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
