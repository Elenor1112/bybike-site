"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Cart } from "@/components/brand/Cart";

export default function NotFound() {
  const { dict, locale } = useLocale();
  const n = dict.notFound;
  return (
    <main className="grain relative grid min-h-dvh place-items-center overflow-hidden bg-sun px-[var(--gutter)] py-20 text-center">
      <div>
        <motion.div
          className="mx-auto w-[min(80vw,420px)] origin-bottom"
          initial={{ x: locale === "ar" ? -500 : 500 }}
          animate={{ x: 0, rotate: [0, 0, -4, 3, -2, 0] }}
          transition={{ duration: 1.6, times: [0, 0.55, 0.7, 0.8, 0.9, 1], ease: "easeOut" }}
        >
          <Cart className="w-full" flat banner="404" />
        </motion.div>
        <h1 className="display mt-8 text-[clamp(3.5rem,10vw,8rem)]">{n.title}</h1>
        <p className="mx-auto mt-4 max-w-[36ch] text-xl">{n.body}</p>
        <Link href={`/${locale}`} className="sticker mt-10 inline-flex rounded-full bg-ink px-8 py-4 text-lg font-semibold text-sun">
          {n.cta}
        </Link>
      </div>
    </main>
  );
}
