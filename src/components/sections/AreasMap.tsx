"use client";

import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { areas } from "@/data/booking-options";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/motion/Reveal";

// Stylised, not to scale: Cairo's districts in the west, the Gulf of Suez, Sinai to the east.
// Alternate labels above/below so the tight Cairo cluster stays legible.
const LABEL_ABOVE = new Set(["october", "maadi", "shorouk", "sinai"]);
const ROUTE ="M150 250 C200 300 240 290 250 285 S300 330 330 320 S400 300 430 270 S470 205 475 195 C520 260 560 330 640 390 C720 450 790 440 860 470";

export function AreasMap() {
  const { dict, locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const pins = areas.filter((a) => a.x >= 0);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      if (reducedMotion()) return;
      const route = ref.current!.querySelector<SVGPathElement>(".route-path")!;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: q(".map-wrap")[0], start: "top 70%", end: "bottom 45%", scrub: 0.8 },
      });
      tl.fromTo(q(".route-draw"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 1 }, 0).to(
        q(".map-bike"),
        { motionPath: { path: route, align: route, alignOrigin: [0.5, 0.85], autoRotate: false }, duration: 1 },
        0,
      );
      // Each pin pops when the bike reaches roughly its share of the route.
      pins.forEach((p, i) => {
        const at = [0, 0.1, 0.2, 0.32, 0.42, 0.7, 0.98][i] ?? i / pins.length;
        tl.fromTo(q(`.pin-${p.id}`), { scale: 0, transformOrigin: "50% 100%" }, { scale: 1, duration: 0.06, ease: "back.out(3)" }, at);
      });
      gsap.to(q(".map-bike-wheel"), { rotate: 360, repeat: -1, duration: 1, ease: "none", transformOrigin: "50% 50%" });
    },
    { scope: ref },
  );

  return (
    <section id="areas" ref={ref} className="relative overflow-hidden bg-paper py-24 md:py-32" aria-labelledby="areas-title">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:items-center">
        <div>
          <Reveal id="areas-title" className="display text-huge">
            {dict.areas.title}
          </Reveal>
          <p className="mt-5 max-w-[36ch] text-xl">{dict.areas.sub}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {pins.map((a) => (
              <li key={a.id} className="rounded-full border-2 border-ink bg-sun px-4 py-1.5 font-medium">
                {a.label[locale]}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[40ch] text-ink/70">{dict.areas.other}</p>
        </div>

        <div className="map-wrap relative">
          <svg viewBox="0 0 1000 620" className="w-full" role="img" aria-label={pins.map((p) => p.label[locale]).join(", ")} direction="ltr">
            {/* sea: Gulf of Suez & Red Sea */}
            <path d="M560 0 C600 120 600 260 610 330 C640 420 720 520 760 620 L1000 620 L1000 0Z" fill="#9ED8F6" opacity=".55" />
            <path d="M700 0 C720 140 760 260 800 340 C850 420 900 520 960 620 L1000 620 L1000 0Z" fill="#fff7e1" />
            <path d="M760 0 C780 160 830 260 880 330 C930 400 970 470 1000 520 L1000 0Z" fill="#F9BC33" opacity=".35" />
            {/* the Nile */}
            <path d="M270 0 C255 120 300 200 280 300 C262 400 300 500 285 620" fill="none" stroke="#9ED8F6" strokeWidth="14" strokeLinecap="round" />
            {/* desert texture */}
            {Array.from({ length: 26 }, (_, i) => (
              <circle key={i} cx={(i * 137) % 560 + 20} cy={(i * 89) % 600 + 10} r="2.2" fill="#000" opacity=".12" />
            ))}
            {/* route */}
            <path className="route-path" d={ROUTE} fill="none" stroke="none" />
            <path d={ROUTE} fill="none" stroke="#000" strokeOpacity=".15" strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" />
            <path className="route-draw" d={ROUTE} fill="none" stroke="#E8513A" strokeWidth="6" strokeDasharray="14 12" strokeLinecap="round" />

            {pins.map((p) => (
              <g key={p.id} className={`pin-${p.id}`}>
                <path d={`M${p.x} ${p.y} c-14 -18 -20 -26 -20 -36 a20 20 0 1 1 40 0 c0 10 -6 18 -20 36Z`} fill="#FFD400" stroke="#000" strokeWidth="4" />
                <circle cx={p.x} cy={p.y - 36} r="7" fill="#000" />
                <text
                  x={p.x}
                  y={LABEL_ABOVE.has(p.id) ? p.y - 70 : p.y + 30}
                  textAnchor="middle"
                  fontSize="24"
                  fontWeight="700"
                  fill="#000"
                  style={{ fontFamily: "var(--ff-body)", paintOrder: "stroke", stroke: "#fff7e1", strokeWidth: 6 }}
                >
                  {p.label[locale]}
                </text>
              </g>
            ))}

            {/* the travelling bike */}
            <g className="map-bike">
              <g transform="translate(-26 -46)">
                <path d="M6 12 L26 4 L46 12 V16 H6Z" fill="#FFD400" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
                <rect x="6" y="24" width="40" height="12" rx="2" fill="#FFD400" stroke="#000" strokeWidth="3" />
                <path d="M10 16v8M42 16v8" stroke="#000" strokeWidth="3" />
                <g className="map-bike-wheel">
                  <circle cx="16" cy="40" r="9" fill="#fff" stroke="#000" strokeWidth="3" />
                  <path d="M16 31v18M7 40h18" stroke="#000" strokeWidth="2" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
