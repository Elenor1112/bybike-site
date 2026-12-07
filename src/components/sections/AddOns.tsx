"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { addons } from "@/data/booking-options";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/motion/Reveal";
import { AddonIcon } from "@/components/brand/AddonIcon";

/** The extras, slapped onto the page like stickers as they scroll in. */
export function AddOns() {
  const { dict, locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const photoAddons = addons.filter((a) => a.image);
  const iconAddons = addons.filter((a) => a.icon);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from(gsap.utils.toArray<HTMLElement>(".slap", ref.current), {
        scale: 1.35,
        rotate: () => gsap.utils.random(-14, 14),
        autoAlpha: 0,
        duration: 0.55,
        ease: "back.out(1.8)",
        stagger: 0.09,
        scrollTrigger: { trigger: ref.current!.querySelector(".slap-grid"), start: "top 75%", once: true },
      });
    },
    { scope: ref },
  );

  const layout = ["md:col-span-2 md:row-span-2", "", "", "", ""];
  const tilt = ["-rotate-1", "rotate-2", "-rotate-2", "rotate-1", "-rotate-1"];
  // Put Mr Corp first: he's the scene-stealer.
  const order = ["mr-corp", "bike-full", "waiter", "bike-lower", "cups"];
  const ordered = order.map((id) => photoAddons.find((a) => a.id === id)!).filter(Boolean);

  return (
    <section ref={ref} className="overflow-x-clip bg-paper py-24 md:py-32" aria-labelledby="addons-title">
      <div className="wrap">
        <Reveal id="addons-title" className="display text-huge">
          {dict.addons.title}
        </Reveal>
        <p className="mt-4 max-w-[46ch] text-xl">{dict.addons.sub}</p>

        <div className="slap-grid mt-14 grid auto-rows-[240px] gap-5 md:grid-cols-4 md:auto-rows-[260px]">
          {ordered.map((a, i) => (
            <figure key={a.id} className={`slap group relative overflow-hidden rounded-[1.6rem] border-[3px] border-ink bg-ink ${layout[i]} ${tilt[i]} sticker`}>
              <Image
                src={a.image!}
                alt=""
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 92vw" : "(min-width: 768px) 25vw, 92vw"}
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-paper/95 p-4 backdrop-blur">
                <span className="display block text-2xl md:text-3xl">{a.label[locale]}</span>
                <span className="mt-1 block text-sm">{a.desc[locale]}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <ul className="mt-6 grid gap-5 sm:grid-cols-3">
          {iconAddons.map((a) => (
            <li key={a.id} className="slap sticker flex items-center gap-4 rounded-[1.6rem] border-[3px] border-ink bg-sun p-5">
              <AddonIcon name={a.icon!} />
              <span>
                <span className="display block text-2xl">{a.label[locale]}</span>
                <span className="text-sm">{a.desc[locale]}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
