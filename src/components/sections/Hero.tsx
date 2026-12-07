"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, SplitText, useGSAP, onIntroDone, reducedMotion } from "@/lib/gsap";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Swirl } from "@/components/brand/Swirl";
import { Unicycle } from "@/components/brand/Unicycle";
import { Magnetic } from "@/components/motion/Magnetic";

function CircleBadge({ text, rtl, className = "" }: { text: string; rtl: boolean; className?: string }) {
  // Arabic must not be letter-spaced (it breaks letter joining) and reads right-to-left on the path.
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <path id="hero-badge-circle" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
      </defs>
      <circle cx="100" cy="100" r="98" fill="var(--color-ink)" />
      <text
        fill="var(--color-sun)"
        fontSize={rtl ? 21 : 19}
        fontWeight="600"
        letterSpacing={rtl ? 0 : 2.5}
        // Path layout stays LTR even on the Arabic page (direction is inherited from <html dir="rtl">,
        // which would run the text backwards off the path); bidi still orders the Arabic glyphs.
        style={{ fontFamily: "var(--ff-body)", direction: "ltr", unicodeBidi: "plaintext" }}
      >
        <textPath href="#hero-badge-circle">{text}</textPath>
      </text>
    </svg>
  );
}

export function Hero() {
  const { dict, locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ar = locale === "ar";

  // The 2 MB reel waits until the page has loaded so it doesn't compete with first paint.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reducedMotion()) return;
    const attach = () => {
      v.src = "/media/video/hero-reel.mp4";
      v.play().catch(() => {});
    };
    if (document.readyState === "complete") {
      const t = setTimeout(attach, 300);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", attach, { once: true });
    return () => window.removeEventListener("load", attach);
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const rtl = ar ? -1 : 1;
      if (reducedMotion()) {
        gsap.set(q("[data-hide]"), { autoAlpha: 1 });
        return;
      }
      // Arabic letters must stay joined, so Arabic splits by word; English by character.
      // The <h1> carries the accessible name, so SplitText adds no ARIA of its own.
      const split = SplitText.create(q(".hero-line"), { type: ar ? "lines,words" : "lines,chars", mask: "lines", aria: "none" });
      const pieces = ar ? split.words : split.chars;
      gsap.set(q("[data-hide]"), { autoAlpha: 1 });
      // Returning visitors (no intro curtain) see the copy straight away; first visits get the reveal behind the curtain.
      const introPlays = document.documentElement.dataset.intro !== "seen";

      const tl = gsap.timeline({ paused: true });
      tl.from(pieces, { yPercent: 115, rotate: 6 * rtl, duration: 1.15, stagger: ar ? 0.08 : 0.022, ease: "expo.out" })
        .from(q(".hero-arch"), { scale: 0.55, rotate: -9 * rtl, autoAlpha: 0, duration: 1.3, ease: "elastic.out(1, 0.65)" }, 0.12)
        .from(q(".hero-badge"), { scale: 0, rotate: -120, duration: 0.9, ease: "back.out(2.2)", stagger: 0.12 }, 0.55);
      if (introPlays) tl.from(q(".hero-fade"), { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.6);
      const off = onIntroDone(() => tl.play());

      const scrub = { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 };
      gsap.to(q(".hero-line-0"), { xPercent: -7 * rtl, scrollTrigger: scrub });
      gsap.to(q(".hero-line-1"), { xPercent: 9 * rtl, scrollTrigger: scrub });
      gsap.to(q(".hero-line-2"), { xPercent: -4 * rtl, scrollTrigger: scrub });
      gsap.to(q(".hero-arch-inner"), { yPercent: -10, rotate: 4 * rtl, scrollTrigger: scrub });
      gsap.to(q(".hero-badge-spin"), { rotate: 260 * rtl, scrollTrigger: { ...scrub, scrub: 1 } });
      gsap.to(q(".hero-swirl"), { scale: 1.25, scrollTrigger: scrub });

      return () => {
        off();
        split.revert();
      };
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="grain relative isolate overflow-hidden bg-sun pb-16 pt-24 md:pb-24 md:pt-28" aria-labelledby="hero-title">
      <Swirl className="hero-swirl pointer-events-none absolute -end-[30vw] top-[-10vw] -z-10 size-[110vw] opacity-60 md:-end-[12vw] md:size-[78vw]" color="#fff3a6" />

      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.9fr)]">
        <div className="relative">
          <h1 id="hero-title" className="display text-mega" data-hide aria-label={dict.hero.lines.join(" ")}>
            {dict.hero.lines.map((line, i) => (
              <span key={i} aria-hidden className={`hero-line hero-line-${i} block whitespace-nowrap ${i === 1 ? "ms-[0.6em] md:ms-[1.1em]" : ""}`}>
                {line}
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-8 max-w-[34ch] text-lg leading-relaxed md:text-xl">{dict.hero.sub}</p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link
                href={`/${locale}/book`}
                className="sticker inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-lg font-semibold text-sun transition-transform active:scale-95"
              >
                <Unicycle className="h-6 w-auto" wheel="var(--color-sun)" rim="var(--color-sun)" />
                {dict.hero.cta}
              </Link>
            </Magnetic>
            <Link href={`/${locale}/menu`} className="rounded-full px-5 py-4 text-lg font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-4">
              {dict.hero.secondary}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-[min(78vw,430px)] lg:w-full lg:max-w-[440px]">
          <div className="hero-arch relative" data-hide>
            <div className="hero-arch-inner relative aspect-[9/13] overflow-hidden rounded-t-[999px] rounded-b-[28px] border-[3px] border-ink bg-ink sticker-soft">
              <video
                ref={videoRef}
                className="absolute inset-0 size-full object-cover"
                poster="/media/video/hero-poster.webp"
                muted
                loop
                playsInline
                preload="none"
                aria-label={dict.hero.reelLabel}
              />
            </div>
          </div>
          <div className="hero-badge absolute -start-8 top-[18%] w-28 md:-start-14 md:w-36" data-hide>
            <div className="hero-badge-spin">
              <CircleBadge text={`${dict.hero.est} · ${dict.hero.lines.join(" ")} · `} rtl={ar} className="w-full" />
            </div>
            <Unicycle className="absolute inset-0 m-auto h-[46%] w-auto" wheel="var(--color-sun)" rim="var(--color-sun)" />
          </div>
          <div
            className="hero-badge sticker absolute -bottom-5 -end-3 rotate-[-6deg] rounded-2xl bg-tomato-ink px-4 py-2.5 text-lg font-semibold text-paper md:-end-8"
            data-hide
          >
            {dict.hero.from}
          </div>
        </div>
      </div>
    </section>
  );
}
