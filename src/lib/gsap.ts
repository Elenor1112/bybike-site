"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, DrawSVGPlugin, Draggable, InertiaPlugin, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.8 });
}

export { gsap, ScrollTrigger, SplitText, MotionPathPlugin, DrawSVGPlugin, Draggable, useGSAP };

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fires once the intro (preloader) has finished, or immediately if it already has. */
export function onIntroDone(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const w = window as Window & { __bybikeIntroDone?: boolean };
  if (w.__bybikeIntroDone) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("bybike:intro-done", handler, { once: true });
  return () => window.removeEventListener("bybike:intro-done", handler);
}

export function markIntroDone() {
  const w = window as Window & { __bybikeIntroDone?: boolean };
  if (w.__bybikeIntroDone) return;
  w.__bybikeIntroDone = true;
  window.dispatchEvent(new Event("bybike:intro-done"));
}
