"use client";

import { clients } from "@/data/media";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Marquee } from "@/components/motion/Marquee";
import { Unicycle } from "@/components/brand/Unicycle";

export function Clients() {
  const { dict } = useLocale();
  return (
    <section className="border-y-[3px] border-ink bg-sun py-12 md:py-16" aria-labelledby="clients-title">
      <div className="wrap mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="clients-title" className="display text-3xl md:text-4xl">
          {dict.clients.title}
        </h2>
        <p className="text-sm text-ink/60">{dict.clients.note}</p>
      </div>
      <Marquee speed={55}>
        {clients.map((c) => (
          <span key={c} className="flex items-center gap-8 px-8 md:gap-12 md:px-12">
            <span className="display whitespace-nowrap text-5xl md:text-7xl" dir="ltr">
              {c}
            </span>
            <Unicycle className="h-9 w-auto md:h-12" wheel="var(--color-paper)" rim="var(--color-ink)" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
