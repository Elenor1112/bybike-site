import { emptyDraft, type BookingDraft } from "./schema";

// Per-device convenience only: the half-filled request survives a refresh.
const KEY = "bybike:booking-draft:v1";

export const loadDraft = (): { draft: BookingDraft; step: number } | null => {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { draft?: Partial<BookingDraft>; step?: number };
    if (!parsed.draft) return null;
    return { draft: { ...emptyDraft, ...parsed.draft }, step: Math.min(Math.max(parsed.step ?? 0, 0), 4) };
  } catch {
    return null;
  }
};

export const saveDraft = (draft: BookingDraft, step: number) => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ draft, step }));
  } catch {
    /* storage unavailable (private mode, blocked) — the form still works */
  }
};

export const clearDraft = () => {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
};
