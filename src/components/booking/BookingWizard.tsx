"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Lenis from "lenis";
import { stations } from "@/data/booking-options";
import { fill } from "@/i18n/dictionaries";
import { num } from "@/i18n/config";
import { emptyDraft, validateStep, type BookingDraft, type StepErrors } from "@/lib/booking/schema";
import { clearDraft, loadDraft, saveDraft } from "@/lib/booking/draft";
import { submitBooking } from "@/lib/booking/submit";
import { useLocale } from "@/components/providers/LocaleProvider";
import { ProgressRoad } from "./ProgressRoad";
import { StepAddons, StepContact, StepEvent, StepMenu, StepReview } from "./Steps";
import { Confirmation } from "./Confirmation";
import { Ambience } from "./Ambience";
import { moodOf, moods, takeReveal, type MoodId } from "@/data/moods";
import { reducedMotion } from "@/lib/gsap";

const BRAND_THEME = "#FFD400";

/** Applies the Evening Collection mood to <html>, revealing it from the tapped card when possible. */
function useMood(mood: MoodId | null) {
  const last = useRef<MoodId | null>(null);

  // Warm the serif up front so the first reveal doesn't flash the fallback face.
  useEffect(() => {
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-cormorant").trim();
    if (family) document.fonts?.load(`italic 400 48px ${family}`).catch(() => {});
  }, []);

  useEffect(() => {
    if (last.current === mood) return;
    last.current = mood;
    const root = document.documentElement;
    const apply = () => {
      if (mood) root.dataset.mood = mood;
      else delete root.dataset.mood;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mood ? moods[mood].themeColor : BRAND_THEME);
    };
    if (!takeReveal() || reducedMotion() || !document.startViewTransition) return apply();
    root.dataset.vt = "mood";
    document.startViewTransition(apply).finished.finally(() => delete root.dataset.vt);
  }, [mood]);

  useEffect(
    () => () => {
      delete document.documentElement.dataset.mood;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BRAND_THEME);
    },
    [],
  );
}

const LAST = 4;

export function BookingWizard() {
  const { dict, locale } = useLocale();
  const b = dict.book;
  const [draft, setDraft] = useState<BookingDraft>(emptyDraft);
  const [step, setStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<StepErrors>({});
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [restored, setRestored] = useState(false);
  const [initialStation, setInitialStation] = useState<string | null>(null);
  const ready = useRef(false);
  const top = useRef<HTMLDivElement>(null);
  const mood = moodOf(draft.eventType);
  useMood(mood);

  // Restore a saved draft and honour ?station= links from the stations rail.
  useEffect(() => {
    const saved = loadDraft();
    const station = new URLSearchParams(window.location.search).get("station");
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from browser-only storage */
    if (saved && (saved.draft.eventType || saved.draft.items.length || saved.draft.eventName)) {
      setDraft(saved.draft);
      setStep(saved.step);
      setMaxReached(saved.step);
      setRestored(true);
    }
    if (station && stations.some((s) => s.id === station)) {
      setInitialStation(station);
      if (!saved) {
        setStep(1);
        setMaxReached(1);
      }
    }
    /* eslint-enable react-hooks/set-state-in-effect */
    ready.current = true;
  }, []);

  useEffect(() => {
    if (ready.current && status !== "done") saveDraft(draft, step);
  }, [draft, step, status]);

  const update = useCallback((patch: Partial<BookingDraft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setErrors((e) => {
      const n = { ...e };
      for (const k of Object.keys(patch)) delete n[k as keyof BookingDraft];
      return n;
    });
  }, []);

  const scrollUp = () => {
    const el = top.current;
    if (!el) return;
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    if (el.getBoundingClientRect().top < 0) {
      if (lenis) lenis.scrollTo(el, { offset: -90 });
      else el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
    setMaxReached((m) => Math.max(m, n));
    scrollUp();
    // Move focus to the new step's heading for screen readers / keyboard users.
    setTimeout(() => document.querySelector<HTMLElement>("[data-step-title]")?.focus({ preventScroll: true }), 450);
  };

  const failWith = (errs: StepErrors) => {
    setErrors(errs);
    setAttempt((a) => a + 1);
    setTimeout(() => {
      const el = document.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]');
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (el && "focus" in el && el.getAttribute("aria-invalid")) el.focus({ preventScroll: true });
    }, 60);
  };

  const next = () => {
    const errs = validateStep(step, draft);
    if (Object.keys(errs).length) return failWith(errs);
    setErrors({});
    go(step + 1);
  };

  const submit = async () => {
    for (let s = 0; s < LAST; s++) {
      const errs = validateStep(s, draft);
      if (Object.keys(errs).length) {
        go(s);
        return setTimeout(() => failWith(errs), 500);
      }
    }
    setStatus("sending");
    const res = await submitBooking(draft);
    if (res.ok) {
      setReference(res.reference);
      setStatus("done");
      clearDraft();
      scrollUp();
    } else setStatus("error");
  };

  const again = () => {
    setDraft(emptyDraft);
    setStep(0);
    setMaxReached(0);
    setStatus("idle");
    setRestored(false);
  };

  const props = { draft, update, errors, dict, locale };
  const screens = [
    <StepEvent key="0" {...props} />,
    <StepMenu key="1" {...props} initialStation={initialStation} />,
    <StepAddons key="2" {...props} />,
    <StepContact key="3" {...props} />,
    <StepReview key="4" {...props} onEdit={go} />,
  ];

  if (status === "done") {
    return (
      <div ref={top} className="wrap pb-24 pt-28">
        <Ambience mood={mood} />
        <Confirmation draft={draft} reference={reference} dict={dict} locale={locale} onAgain={again} mood={mood} />
      </div>
    );
  }

  return (
    <div ref={top} className="pb-36 pt-24 md:pt-28">
      <Ambience mood={mood} />
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="display text-[clamp(3rem,9vw,7rem)]">{b.title}</h1>
          <p className="pb-3 text-sm font-semibold text-ink/60" aria-live="polite">
            {fill(b.stepOf, { n: num(step + 1, locale), total: num(LAST + 1, locale) })}
          </p>
        </div>
        {restored ? (
          <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 w-fit rounded-full bg-paper px-4 py-1.5 text-sm">
            {b.draft}
          </motion.p>
        ) : null}
        <div className="mt-4">
          <ProgressRoad steps={b.steps} current={step} onJump={go} maxReached={maxReached} locale={locale} />
        </div>
      </div>

      <div className="wrap mt-12 overflow-x-clip">
        <motion.div key={attempt} animate={attempt ? { x: [0, -12, 12, -7, 7, 0] } : undefined} transition={{ duration: 0.45 }}>
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={step}
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: 70 * d * (locale === "ar" ? -1 : 1), opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: -70 * d * (locale === "ar" ? -1 : 1), opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {screens[step]}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t-[3px] border-ink bg-sun/95 backdrop-blur">
        <div className="wrap flex items-center justify-between gap-3 py-3 md:py-4">
          <button
            type="button"
            onClick={() => go(step - 1)}
            disabled={step === 0}
            className="rounded-full border-[3px] border-ink px-6 py-3 font-semibold transition-opacity disabled:pointer-events-none disabled:opacity-0"
          >
            {b.nav.back}
          </button>
          {status === "error" ? <p className="hidden text-sm font-semibold text-error sm:block">{locale === "ar" ? "حصلت مشكلة، جرّب تاني." : "Something went wrong. Try again."}</p> : null}
          {step < LAST ? (
            <button type="button" onClick={next} className="sticker rounded-full bg-ink px-8 py-3 text-lg font-semibold text-sun transition-transform active:scale-95">
              {step === LAST - 1 ? b.nav.review : b.nav.next}
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={status === "sending"}
              className="sticker relative overflow-hidden rounded-full bg-tomato-ink px-8 py-3 text-lg font-semibold text-paper transition-transform active:scale-95 disabled:opacity-80"
            >
              {status === "sending" ? (
                <span className="flex items-center gap-3">
                  <span className="size-5 animate-spin rounded-full border-[3px] border-paper border-t-transparent" aria-hidden />
                  {b.review.sending}
                </span>
              ) : (
                b.review.submit
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
