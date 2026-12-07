"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/motion/Reveal";
import { Logo } from "@/components/brand/Logo";
import { Swirl } from "@/components/brand/Swirl";
import { BunSticker, CorndogSticker, PalmLeaf, ShakeSticker, Sparkle } from "@/components/brand/Stickers";
import { photos } from "@/data/media";
import { BikisWordmark } from "@/components/brand/BikisWordmark";

// Palettes each world morphs the page into.
const palettes = {
  bybike: { bg: "#FFD400", fg: "#000000", swirl: "#fff3a6" },
  bikis: { bg: "#F9BC33", fg: "#2e2766", swirl: "#ffd36b" },
  unicorn: { bg: "#F4D6F0", fg: "#2b1d4f", swirl: "#ffffff" },
} as const;
type WorldId = keyof typeof palettes;

export function Worlds() {
  const { dict, locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const w = dict.worlds;

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const root = ref.current!;
      const swirl = q(".worlds-swirl path");
      const setWorld = (id: WorldId) => {
        const p = palettes[id];
        gsap.to(root, { backgroundColor: p.bg, color: p.fg, duration: 0.9, ease: "power2.out", overwrite: "auto" });
        gsap.to(swirl, { fill: p.swirl, duration: 0.9, overwrite: "auto" });
      };
      q(".world").forEach((el) => {
        const id = (el as HTMLElement).dataset.world as WorldId;
        gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 55%", end: "bottom 55%", onEnter: () => setWorld(id), onEnterBack: () => setWorld(id) },
        });
      });
      if (reducedMotion()) return;
      q(".world").forEach((el) => {
        const media = el.querySelector(".world-media");
        const stickers = el.querySelectorAll(".world-sticker");
        gsap.from(media, {
          clipPath: "inset(18% 18% 18% 18% round 40px)",
          scale: 1.08,
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        });
        gsap.from(stickers, {
          scale: 0,
          rotate: () => gsap.utils.random(-50, 50),
          duration: 0.7,
          stagger: 0.1,
          ease: "back.out(2.5)",
          scrollTrigger: { trigger: el, start: "top 60%", once: true },
        });
        gsap.to(el.querySelector(".world-photo"), {
          yPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  const book = `/${locale}/book`;
  return (
    <section id="carts" ref={ref} className="relative overflow-hidden py-24 md:py-32" style={{ backgroundColor: palettes.bybike.bg }} aria-labelledby="worlds-title">
      <Swirl className="worlds-swirl pointer-events-none absolute start-1/2 top-0 size-[160vmax] -translate-x-1/2 opacity-50" color={palettes.bybike.swirl} />
      <div className="wrap relative">
        <Reveal id="worlds-title" className="display text-huge max-w-[12ch]">
          {w.title}
        </Reveal>
        <p className="mt-5 text-xl">{w.sub}</p>
      </div>

      <div className="relative mt-16 space-y-28 md:mt-24 md:space-y-40">
        {/* byBike */}
        <article data-world="bybike" className="world wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="world-media relative aspect-[4/5] overflow-hidden rounded-[2rem] border-[3px] border-ink">
            <Image src={photos.poolCarts.src} alt={photos.poolCarts.alt[locale]} width={photos.poolCarts.w} height={photos.poolCarts.h} sizes="(min-width: 768px) 46vw, 92vw" className="world-photo absolute inset-x-0 -top-[7%] h-[114%] w-full object-cover" />
          </div>
          <div className="relative">
            <div className="text-6xl md:text-7xl">
              <Logo />
            </div>
            <p className="mt-6 text-2xl font-semibold">{w.bybike.tag}</p>
            <p className="mt-3 max-w-[40ch] text-lg leading-relaxed">{w.bybike.body}</p>
            <Link href={book} className="sticker mt-8 inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-sun">
              {w.cta}
            </Link>
            <Sparkle className="world-sticker absolute -top-6 end-4 size-10" color="#000" />
          </div>
        </article>

        {/* Biki's */}
        <article data-world="bikis" className="world wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="relative md:order-2">
            <div className="world-media relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border-[3px] border-[#2e2766] bg-mustard">
              <Image src={photos.sliders.src} alt={photos.sliders.alt[locale]} width={photos.sliders.w} height={photos.sliders.h} sizes="(min-width: 768px) 46vw, 92vw" className="world-photo absolute inset-x-0 -top-[7%] h-[114%] w-full object-cover" />
            </div>
            <BunSticker className="world-sticker absolute -bottom-8 -start-6 w-32 md:w-40" />
            <CorndogSticker className="world-sticker absolute -end-4 top-10 w-24 rotate-12 md:w-28" />
            <PalmLeaf className="world-sticker absolute -end-10 -top-8 w-32 opacity-90" color="#5A4FA2" />
          </div>
          <div className="md:order-1">
            <BikisWordmark className="w-[min(100%,420px)] -ms-3" label={w.bikis.name} />
            <p className="mt-6 text-2xl font-semibold">{w.bikis.tag}</p>
            <p className="mt-3 max-w-[40ch] text-lg leading-relaxed">{w.bikis.body}</p>
            <Link href={`/${locale}/menu`} className="sticker mt-8 inline-flex rounded-full bg-tomato-ink px-6 py-3 font-semibold text-paper">
              {dict.bikis.full}
            </Link>
          </div>
        </article>

        {/* The Unicorn & Co. */}
        <article data-world="unicorn" className="world wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="relative">
            <div className="world-media relative aspect-[4/5] overflow-hidden rounded-[2rem] border-[3px] border-[#2b1d4f]">
              <Image src={photos.unicornCart.src} alt={photos.unicornCart.alt[locale]} width={photos.unicornCart.w} height={photos.unicornCart.h} sizes="(min-width: 768px) 46vw, 92vw" className="world-photo absolute inset-x-0 -top-[7%] h-[114%] w-full object-cover" />
            </div>
            <ShakeSticker className="world-sticker absolute -bottom-10 -end-4 w-28 md:w-36" />
            <Sparkle className="world-sticker absolute -start-4 top-8 size-12" color="#F7A8D8" />
            <Sparkle className="world-sticker absolute -start-8 top-24 size-7" color="#9ED8F6" />
          </div>
          <div>
            <Image src="/media/brand/unicorn-logo.webp" alt={w.unicorn.name} width={1179} height={524} className="w-[min(100%,420px)] mix-blend-multiply" />
            <p className="mt-6 text-2xl font-semibold">{w.unicorn.tag}</p>
            <p className="mt-3 max-w-[40ch] text-lg leading-relaxed">{w.unicorn.body}</p>
            <Link href={book} className="sticker mt-8 inline-flex rounded-full bg-[#2b1d4f] px-6 py-3 font-semibold text-pink">
              {w.cta}
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
