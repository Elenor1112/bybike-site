"use client";

import { useRef, type ElementType } from "react";
import { gsap, SplitText, useGSAP, reducedMotion } from "@/lib/gsap";

/**
 * Section titles rise line by line out of a mask as they enter the viewport.
 * The text is only split when it's about to be seen, which keeps load-time layout work low.
 */
export function Reveal({
  as: Tag = "h2",
  children,
  className = "",
  delay = 0,
  id,
}: {
  as?: ElementType;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const el = ref.current!;
      let split: SplitText | undefined;
      gsap.set(el, { autoAlpha: 0 });
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting) return;
          io.disconnect();
          gsap.set(el, { autoAlpha: 1 });
          split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => gsap.from(self.lines, { yPercent: 110, rotate: 2, duration: 1, stagger: 0.09, delay, ease: "expo.out" }),
          });
        },
        { rootMargin: "0px 0px -10% 0px" },
      );
      io.observe(el);
      return () => {
        io.disconnect();
        split?.revert();
      };
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
