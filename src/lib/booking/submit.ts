import type { BookingDraft } from "./schema";

/**
 * Booking adapters.
 * - "demo" (default): nothing leaves the browser. Used for the client pitch.
 * - "google-form": POSTs to /api/booking, which forwards to byBike's existing Google Form,
 *   so requests keep landing in the same Google Sheet the sales team already uses.
 * Switch with NEXT_PUBLIC_BOOKING_MODE=google-form.
 */
export type BookingMode = "demo" | "google-form";
export const bookingMode: BookingMode = process.env.NEXT_PUBLIC_BOOKING_MODE === "google-form" ? "google-form" : "demo";

export type SubmitResult = { ok: true; reference: string } | { ok: false; error: string };

export const makeReference = (date: string) => {
  const [y, m, d] = date.split("-");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BB-${y.slice(2)}${m}${d}-${rand}`;
};

export async function submitBooking(draft: BookingDraft): Promise<SubmitResult> {
  const reference = makeReference(draft.date);
  if (bookingMode === "demo") {
    await new Promise((r) => setTimeout(r, 1400));
    return { ok: true, reference };
  }
  try {
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ draft, reference }),
    });
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    return { ok: true, reference };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Network error" };
  }
}
