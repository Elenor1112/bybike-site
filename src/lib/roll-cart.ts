"use client";

import { gsap, type ScrollTrigger } from "@/lib/gsap";

/**
 * Rolls an illustrated <Cart> in from off-screen on scroll. The wheels turn exactly as far
 * as the cart travels: angle = distance / (2πr) × 360°, signed by direction of travel.
 * The big wheel's radius is 70 units of the cart's 520-unit-wide drawing.
 */
export function rollCart(cart: HTMLElement, rtl: 1 | -1, scrollTrigger: ScrollTrigger.Vars, from = 1.05) {
  const wheelR = () => cart.offsetWidth * (70 / 520);
  const wheels = cart.querySelectorAll("[data-wheel], [data-caster]");
  return gsap.fromTo(
    cart,
    { x: () => cart.offsetWidth * from * rtl },
    {
      x: 0,
      ease: "none",
      scrollTrigger,
      onUpdate() {
        const x = Number(gsap.getProperty(cart, "x"));
        gsap.set(wheels, { rotate: (x / (2 * Math.PI * wheelR())) * 360, transformOrigin: "50% 50%" });
      },
    },
  );
}
