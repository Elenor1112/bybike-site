import { ar } from "./messages/ar";
import { en, type Dict } from "./messages/en";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dict> = { en, ar };

export const getDictionary = (locale: Locale): Dict => dictionaries[locale];

/** Replace {name} tokens in a message. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

export type { Dict };
