import type { BookingDraft } from "./schema";

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

/** An all-day calendar entry for the requested event date. */
export function buildIcs(draft: BookingDraft, reference: string, summaryLines: string[]) {
  const start = draft.date.replace(/-/g, "");
  const next = new Date(`${draft.date}T00:00:00`);
  next.setDate(next.getDate() + 1);
  const p = (n: number) => String(n).padStart(2, "0");
  const end = `${next.getFullYear()}${p(next.getMonth() + 1)}${p(next.getDate())}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//byBike//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${reference}@bybikeeats.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${esc(`byBike — ${draft.eventName}`)}`,
    `DESCRIPTION:${esc([`Reference: ${reference}`, ...summaryLines].join("\n"))}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcs(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
