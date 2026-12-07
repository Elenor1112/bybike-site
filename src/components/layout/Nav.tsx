"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Logo } from "@/components/brand/Logo";
import { Magnetic } from "@/components/motion/Magnetic";

export function Nav({ solid = false }: { solid?: boolean }) {
  const { locale, dict } = useLocale();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 240 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const other = locale === "en" ? "ar" : "en";
  const switchHref = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`) || `/${other}`;
  const home = `/${locale}`;
  const links = [
    { href: `${home}#story`, label: dict.nav.story },
    { href: `${home}#carts`, label: dict.nav.carts },
    { href: `/${locale}/menu`, label: dict.nav.menu },
    { href: `${home}#areas`, label: dict.nav.areas },
    { href: `${home}#faq`, label: dict.nav.faq },
  ];

  return (
    <>
      <header
        className={`no-print fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled || solid ? "bg-sun/92 shadow-[0_1px_0_0_rgba(0,0,0,.9)] backdrop-blur-md" : "bg-transparent"}`}
      >
        <nav className="wrap flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Link href={home} aria-label={dict.nav.home} className="text-[1.65rem] md:text-[1.9rem]">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-7 text-[0.95rem] font-medium lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group relative py-2">
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-[3px] origin-[var(--o,left)] scale-x-0 rounded-full bg-ink transition-transform duration-300 group-hover:scale-x-100 rtl:[--o:right]" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 md:gap-3">
            <Link
              href={switchHref}
              hrefLang={other}
              className="rounded-full px-3 py-2 text-sm font-semibold hover:bg-ink/8"
            >
              <span lang={other}>{dict.nav.switchTo}</span>
              <span className="sr-only"> — {dict.nav.switchLabel}</span>
            </Link>
            <span className="hidden sm:inline-block">
              <Magnetic>
                <Link
                  href={`/${locale}/book`}
                  className="inline-flex items-center whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-sun transition-transform active:scale-95"
                >
                  {dict.nav.book}
                </Link>
              </Magnetic>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
              className="relative grid size-11 place-items-center rounded-full bg-ink text-sun lg:hidden"
            >
              <span className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-0.5 w-5 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-[var(--gutter)] pb-10 pt-24 text-sun lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="space-y-1">
              {[...links, { href: `/${locale}/book`, label: dict.nav.book }].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)} className="display block py-1 text-5xl">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
