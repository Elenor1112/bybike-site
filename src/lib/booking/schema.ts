import { z } from "zod";
import { addons, areas, eventTypes, findItem } from "@/data/booking-options";

export const MIN_GUESTS = 30; // Google Form validation: "Number Of Attendees" >= 30
export const EG_MOBILE = /^01[0125]\d{8}$/; // 11-digit Egyptian mobile (form validates length 11)

export type BookingDraft = {
  eventType: string;
  eventName: string;
  date: string; // YYYY-MM-DD
  guests: number;
  area: string;
  areaOther: string;
  items: string[];
  addons: string[];
  email: string;
  whatsapp: string;
  note: string;
  promo: string;
};

export const emptyDraft: BookingDraft = {
  eventType: "",
  eventName: "",
  date: "",
  guests: 50,
  area: "",
  areaOther: "",
  items: [],
  addons: [],
  email: "",
  whatsapp: "",
  note: "",
  promo: "",
};

export const todayISO = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

/** Normalise Arabic-Indic digits and strip spaces/dashes so "٠١٢ ٢١٦-٨٣٦٨٦" validates. */
export const normalisePhone = (value: string) =>
  value
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[\s\-()]/g, "")
    .replace(/^\+?20(?=1)/, "0");

// Error codes map to dict.book.errors keys.
export const stepSchemas = [
  z
    .object({
      eventType: z.string().refine((v) => eventTypes.some((e) => e.id === v), "type"),
      eventName: z.string().trim().min(2, "name"),
      date: z.string().refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && v >= todayISO(), "date"),
      guests: z.number().int().min(MIN_GUESTS, "guests"),
      area: z.string().refine((v) => areas.some((a) => a.id === v), "location"),
      areaOther: z.string(),
    })
    .superRefine((v, ctx) => {
      if (v.area === "other" && v.areaOther.trim().length < 2) ctx.addIssue({ code: "custom", path: ["areaOther"], message: "other" });
    }),
  z.object({ items: z.array(z.string()).refine((v) => v.length > 0 && v.every((id) => findItem(id)), "menu") }),
  z.object({ addons: z.array(z.string()).refine((v) => v.every((id) => addons.some((a) => a.id === id))) }),
  z.object({
    email: z.email("email"),
    whatsapp: z.string().refine((v) => EG_MOBILE.test(normalisePhone(v)), "whatsapp"),
    note: z.string().max(1000),
    promo: z.string().max(40),
  }),
] as const;

export type StepErrors = Partial<Record<keyof BookingDraft, string>>;

export const validateStep = (step: number, draft: BookingDraft): StepErrors => {
  const schema = stepSchemas[step];
  if (!schema) return {};
  const res = schema.safeParse(draft);
  if (res.success) return {};
  const errors: StepErrors = {};
  for (const issue of res.error.issues) {
    const key = issue.path[0] as keyof BookingDraft;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
};

/**
 * Field map for the live Google Form ("byBike Catering Form"). Entry ids were read from the
 * form's FB_PUBLIC_LOAD_DATA_. The form collects email itself (emailAddress).
 */
export const GOOGLE_FORM = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSd8jbWQ_cmaiGcAEgnUIhPaXffCxCXh5mQFrqai3-YFsqTprg/formResponse",
  email: "emailAddress",
  eventType: "entry.679964594",
  eventName: "entry.867270474",
  whatsapp: "entry.917173065",
  guests: "entry.1563643038",
  area: "entry.1315403564",
  date: "entry.631923045",
  addons: "entry.1830597529",
  note: "entry.801777575",
  promo: "entry.1701073755",
} as const;

/** Build the exact x-www-form-urlencoded body Google Forms expects. */
export const toGoogleFormBody = (d: BookingDraft) => {
  const body = new URLSearchParams();
  const event = eventTypes.find((e) => e.id === d.eventType);
  const area = areas.find((a) => a.id === d.area);
  const [y, m, day] = d.date.split("-");
  body.append(GOOGLE_FORM.email, d.email.trim());
  if (event) body.append(GOOGLE_FORM.eventType, event.form);
  body.append(GOOGLE_FORM.eventName, d.eventName.trim());
  body.append(GOOGLE_FORM.whatsapp, normalisePhone(d.whatsapp));
  body.append(GOOGLE_FORM.guests, String(d.guests));
  if (area) body.append(GOOGLE_FORM.area, area.form);
  body.append(`${GOOGLE_FORM.date}_year`, y);
  body.append(`${GOOGLE_FORM.date}_month`, String(Number(m)));
  body.append(`${GOOGLE_FORM.date}_day`, String(Number(day)));
  for (const id of d.items) {
    const hit = findItem(id);
    if (hit) body.append(`entry.${hit.station.entry}`, hit.item.form);
  }
  for (const id of d.addons) {
    const a = addons.find((x) => x.id === id);
    if (a) body.append(GOOGLE_FORM.addons, a.form);
  }
  // "Other" is a plain option on the form, so the venue goes into the note.
  const note = [d.area === "other" && d.areaOther.trim() ? `Location: ${d.areaOther.trim()}` : "", d.note.trim()]
    .filter(Boolean)
    .join("\n");
  if (note) body.append(GOOGLE_FORM.note, note);
  if (d.promo.trim()) body.append(GOOGLE_FORM.promo, d.promo.trim());
  return body;
};
