"use client";

import { createContext, useContext } from "react";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";

type Ctx = { locale: Locale; dict: Dict; dir: "ltr" | "rtl"; sign: 1 | -1 };
const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({ locale, dict, children }: { locale: Locale; dict: Dict; children: React.ReactNode }) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  return <LocaleContext.Provider value={{ locale, dict, dir, sign: dir === "rtl" ? -1 : 1 }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}
