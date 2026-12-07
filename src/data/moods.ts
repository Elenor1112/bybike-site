import type { L10n } from "@/i18n/config";

/**
 * "The Evening Collection": event types that re-dress the booking page as a candlelit soirée
 * (warm night, bronze #946d46, champagne, string lights). Palettes live in globals.css under
 * html[data-mood="…"]; this file holds the copy and the browser-chrome colour.
 */
export type MoodId = "wedding" | "engagement" | "corporate";

export const moods: Record<MoodId, { themeColor: string; eyebrow: L10n; line: L10n }> = {
  wedding: {
    themeColor: "#15100c",
    eyebrow: { en: "The Evening Collection · Wedding", ar: "مجموعة السهرة · فرح" },
    line: {
      en: "Candlelight, ivory and warm bronze. A cart dressed for the night you'll keep forever.",
      ar: "ضوء شموع وعاجي وبرونزي دافي. عربية متزيّنة لليلة هتفضل فاكرها العمر كله.",
    },
  },
  engagement: {
    themeColor: "#1a0d0f",
    eyebrow: { en: "The Evening Collection · Engagement", ar: "مجموعة السهرة · خطوبة" },
    line: {
      en: "Velvet reds and golden light. An intimate evening, beautifully set.",
      ar: "أحمر مخملي ونور دهبي. سهرة قريبة من القلب، متظبطة بأناقة.",
    },
  },
  corporate: {
    themeColor: "#0f1012",
    eyebrow: { en: "The Evening Collection · Corporate", ar: "مجموعة السهرة · فعاليات الشركات" },
    line: {
      en: "Tailored, polished and quietly impressive. Hospitality that suits the room.",
      ar: "شيك ومتظبط ومبهر بهدوء. ضيافة على مستوى المكان.",
    },
  },
};

export const moodOf = (eventType: string): MoodId | null => (eventType in moods ? (eventType as MoodId) : null);

// The next mood change reveals as a circle growing from where the guest tapped.
let pendingReveal = false;
export function setRevealOrigin(ev: React.MouseEvent<HTMLElement>) {
  const r = ev.currentTarget.getBoundingClientRect();
  // Keyboard "clicks" report 0,0: fall back to the card's centre.
  const x = ev.clientX || r.left + r.width / 2;
  const y = ev.clientY || r.top + r.height / 2;
  const s = document.documentElement.style;
  s.setProperty("--vt-x", `${x}px`);
  s.setProperty("--vt-y", `${y}px`);
  s.setProperty("--vt-r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
  pendingReveal = true;
}
export const takeReveal = () => {
  const p = pendingReveal;
  pendingReveal = false;
  return p;
};
