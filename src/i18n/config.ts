export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** A string in both site languages. */
export type L10n = { en: string; ar: string };

export const t = (value: L10n, locale: Locale) => value[locale];

const arDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
/** Arabic-Indic digits for display in the Arabic site; Latin digits otherwise. */
export const num = (value: number | string, locale: Locale) =>
  locale === "ar" ? String(value).replace(/\d/g, (d) => arDigits[Number(d)]) : String(value);
