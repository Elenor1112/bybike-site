import { stepSchemas, toGoogleFormBody, GOOGLE_FORM, type BookingDraft } from "@/lib/booking/schema";

// Only used when NEXT_PUBLIC_BOOKING_MODE=google-form. Forwards a validated booking to
// byBike's existing Google Form so responses land in the sales team's Google Sheet.
export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_BOOKING_MODE !== "google-form") {
    return Response.json({ error: "Booking is in demo mode" }, { status: 409 });
  }
  let draft: BookingDraft;
  try {
    ({ draft } = (await request.json()) as { draft: BookingDraft });
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  for (const schema of stepSchemas) {
    if (!schema.safeParse(draft).success) return Response.json({ error: "Invalid booking" }, { status: 422 });
  }
  const res = await fetch(GOOGLE_FORM.action, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: toGoogleFormBody(draft),
    redirect: "manual",
  });
  // Google returns 200 (or a 302 to the thank-you page) on success.
  if (res.status >= 400) return Response.json({ error: "Upstream rejected the booking" }, { status: 502 });
  return Response.json({ ok: true });
}
