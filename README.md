# byBike — website concept

A bilingual (English / Arabic, full RTL) animated website and booking flow for **byBike**,
the Cairo event caterer that serves from carts on bike wheels. Built as a pitch mockup.

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en or /ar
npm run build && npm start
```

## What's inside

| Route | What it is |
| --- | --- |
| `/en`, `/ar` | One-page story: intro, hero reel, origin story, how it works, the three carts (byBike / Biki's / The Unicorn & Co.), Biki's menu, stations, add-ons, Layali byBike (Ramadan), clients, service map, gallery, FAQ |
| `/[lang]/menu` | Full Biki's menu with EGP prices (printable) + every catering station |
| `/[lang]/book` | 5-step booking wizard with validation, saved draft, review, confirmation + `.ics` |

Stack: Next.js 16 (App Router, Cache Components), Tailwind CSS 4, GSAP 3 (ScrollTrigger, SplitText,
MotionPath, DrawSVG), Lenis, Motion, Zod. Every animation has a reduced-motion fallback.

## Where the content comes from

All copy and data are real, gathered from byBike's own channels — nothing is invented:

- **bybikeeats.com** — contact details, hours, positioning.
- **The "byBike Catering Form" (Google Forms)** — event types, 9 menu stations and their items,
  add-ons, service areas, the 30-guest minimum, the thank-you message, and the station/add-on photos.
- **Biki's menu PDF** — every item, description and EGP price.
- **@bybike_ on Instagram** — the origin story (bio), "Est. 2016", follower count, client names,
  the Layali byBike Ramadan series, and all event photos/video.

Content lives in `src/data/*` and `src/i18n/messages/*` — edit there, not in components.

## Booking: demo now, live in one switch

Bookings run in **demo mode** by default: the full flow works, nothing is sent.

To go live, set `NEXT_PUBLIC_BOOKING_MODE=google-form`. Submissions then post (via `/api/booking`)
into byBike's **existing** Google Form, so requests keep landing in the same Google Sheet the
sales team already uses. The field map (entry ids + the exact option strings Google expects) is in
`src/lib/booking/schema.ts`. Submit one test booking after switching and check it appears in the
form's responses.

## Search indexing

The pitch build sends `noindex, nofollow` so the mockup stays out of search results.
At launch, set `SITE_INDEXABLE=true`.

## Before launch — confirm with byBike (`TODO(client)` in code)

- Arabic copy was drafted for the pitch; have a native copywriter review it.
- Which days the 09:00–17:00 hours apply to.
- Permission to list the client names (Visa, Tatweer Misr, Marakez, SAIB, AAIB, …) and to use
  guest-identifiable Instagram photos.
