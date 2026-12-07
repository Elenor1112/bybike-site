"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { addons, areas, eventTypes, findItem, stations } from "@/data/booking-options";
import { num, type Locale } from "@/i18n/config";
import { fill, type Dict } from "@/i18n/dictionaries";
import { MIN_GUESTS, type BookingDraft, type StepErrors } from "@/lib/booking/schema";
import { EventIcon } from "@/components/brand/EventIcon";
import { AddonIcon } from "@/components/brand/AddonIcon";
import { Calendar } from "./Calendar";
import { Flourish } from "./Ambience";
import { moodOf, moods, setRevealOrigin } from "@/data/moods";
import { Check, FieldError, Label, inputCls } from "./fields";

export type StepProps = {
  draft: BookingDraft;
  update: (patch: Partial<BookingDraft>) => void;
  errors: StepErrors;
  dict: Dict;
  locale: Locale;
};

type ErrKey = keyof Dict["book"]["errors"];
const useErr = (errors: StepErrors, dict: Dict) => (k: keyof BookingDraft) => (errors[k] ? dict.book.errors[errors[k] as ErrKey] : undefined);

export function StepTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-10">
      <h2 className="display text-[clamp(2.4rem,6vw,4.5rem)]" tabIndex={-1} data-step-title>
        {title}
      </h2>
      {sub ? <p className="mt-3 max-w-[50ch] text-lg text-ink/70">{sub}</p> : null}
    </div>
  );
}

/* ─────────────── Step 1: Event ─────────────── */

function GuestPicker({ value, onChange, invalid, dict, locale }: { value: number; onChange: (n: number) => void; invalid?: boolean; dict: Dict; locale: Locale }) {
  const e = dict.book.event;
  const set = (n: number) => onChange(Math.max(0, Math.min(5000, Math.round(n))));
  return (
    <div className={`rounded-[1.6rem] border-[3px] bg-paper p-5 ${invalid ? "border-tomato" : "border-ink"}`}>
      <div className="flex items-center justify-between gap-4">
        <button type="button" onClick={() => set(value - 10)} aria-label={e.fewer} className="grid size-14 place-items-center rounded-full bg-ink text-3xl text-sun active:scale-90">
          −
        </button>
        <div className="relative h-20 flex-1 overflow-hidden text-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              className="display absolute inset-0 grid place-items-center text-6xl md:text-7xl"
              initial={{ y: "60%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-60%", opacity: 0 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
            >
              {num(value, locale)}
            </motion.span>
          </AnimatePresence>
        </div>
        <button type="button" onClick={() => set(value + 10)} aria-label={e.more} className="grid size-14 place-items-center rounded-full bg-ink text-3xl text-sun active:scale-90">
          +
        </button>
      </div>
      <input
        type="range"
        min={MIN_GUESTS}
        max={1000}
        step={10}
        value={Math.min(Math.max(value, MIN_GUESTS), 1000)}
        onChange={(ev) => set(Number(ev.target.value))}
        aria-label={e.guests}
        className="mt-5 w-full accent-ink"
      />
      <div className="mt-3 flex items-center gap-3">
        <input
          id="guests"
          type="number"
          inputMode="numeric"
          min={MIN_GUESTS}
          value={value || ""}
          onChange={(ev) => set(Number(ev.target.value))}
          aria-invalid={invalid}
          aria-describedby="guests-hint guests-err"
          className="w-28 rounded-xl border-2 border-ink bg-sun/40 px-3 py-2 text-lg font-semibold"
        />
        <span id="guests-hint" className="text-sm text-ink/60">
          {e.guestsHint}
        </span>
      </div>
    </div>
  );
}

function MoodBanner({ eventType, locale }: { eventType: string; locale: Locale }) {
  const mood = moodOf(eventType);
  return (
    <AnimatePresence initial={false} mode="wait">
      {mood ? (
        <motion.div
          key={mood}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="mood-banner mt-6 px-5 py-6 text-center md:px-10 md:py-8">
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.28em" }}
              transition={{ delay: 0.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[0.7rem] font-medium uppercase text-[var(--gold)] md:text-xs"
            >
              {moods[mood].eyebrow[locale]}
            </motion.p>
            <Flourish className="mx-auto mt-3 w-28 text-[var(--gold)]" />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="display mx-auto mt-3 max-w-[34ch] text-[clamp(1.35rem,3.2vw,2rem)] italic leading-snug text-ink/90 rtl:not-italic"
            >
              {moods[mood].line[locale]}
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function StepEvent({ draft, update, errors, dict, locale }: StepProps) {
  const e = dict.book.event;
  const err = useErr(errors, dict);
  return (
    <div>
      <StepTitle title={e.title} />
      <div className="space-y-12">
        <fieldset>
          <legend className="display mb-4 text-2xl md:text-3xl">{e.type}</legend>
          <div role="radiogroup" aria-describedby="eventType-err" aria-invalid={!!errors.eventType} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {eventTypes.map((t) => {
              const on = draft.eventType === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={(ev) => {
                    if (moodOf(t.id) !== moodOf(draft.eventType)) setRevealOrigin(ev);
                    update({ eventType: t.id });
                  }}
                  className={`relative flex flex-col items-start gap-6 overflow-hidden rounded-[1.4rem] border-[3px] p-4 text-start transition-[transform,box-shadow] active:scale-[0.97] ${
                    on ? "border-ink text-sun shadow-[5px_5px_0_0_var(--color-ink)] rtl:shadow-[-5px_5px_0_0_var(--color-ink)]" : errors.eventType ? "border-tomato bg-paper" : "border-ink bg-paper hover:-translate-y-0.5"
                  }`}
                >
                  {on ? <motion.span layoutId="evt-bg" className="absolute inset-0 bg-ink" transition={{ type: "spring", bounce: 0.25, duration: 0.45 }} /> : null}
                  <EventIcon name={t.icon} className="relative size-10" />
                  <span className="relative text-lg font-semibold">{t.label[locale]}</span>
                </button>
              );
            })}
          </div>
          <FieldError id="eventType-err" message={err("eventType")} />
          <MoodBanner eventType={draft.eventType} locale={locale} />
        </fieldset>

        <div>
          <Label htmlFor="eventName">{e.name}</Label>
          <input
            id="eventName"
            value={draft.eventName}
            onChange={(ev) => update({ eventName: ev.target.value })}
            placeholder={e.namePh}
            aria-invalid={!!errors.eventName}
            aria-describedby="eventName-err"
            className={inputCls(!!errors.eventName)}
            autoComplete="off"
          />
          <FieldError id="eventName-err" message={err("eventName")} />
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Label>{e.date}</Label>
            <Calendar id="date" value={draft.date} onChange={(date) => update({ date })} locale={locale} labels={dict.book.calendar} invalid={!!errors.date} />
            <FieldError id="date-err" message={err("date")} />
          </div>
          <div className="space-y-12">
            <div>
              <Label htmlFor="guests" hint={e.guestsHint}>
                {e.guests}
              </Label>
              <GuestPicker value={draft.guests} onChange={(guests) => update({ guests })} invalid={!!errors.guests} dict={dict} locale={locale} />
              <FieldError id="guests-err" message={err("guests")} />
            </div>
            <fieldset>
              <legend className="display mb-4 text-2xl md:text-3xl">{e.location}</legend>
              <div role="radiogroup" aria-describedby="area-err" aria-invalid={!!errors.area} className="flex flex-wrap gap-2">
                {areas.map((a) => {
                  const on = draft.area === a.id;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => update({ area: a.id })}
                      className={`rounded-full border-[3px] px-4 py-2 font-medium transition-colors ${
                        on ? "border-ink bg-ink text-sun" : errors.area ? "border-tomato bg-paper" : "border-ink bg-paper hover:bg-sun"
                      }`}
                    >
                      {a.label[locale]}
                    </button>
                  );
                })}
              </div>
              <FieldError id="area-err" message={err("area")} />
              <AnimatePresence initial={false}>
                {draft.area === "other" ? (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <input
                      id="areaOther"
                      value={draft.areaOther}
                      onChange={(ev) => update({ areaOther: ev.target.value })}
                      placeholder={e.otherPh}
                      aria-label={e.otherPh}
                      aria-invalid={!!errors.areaOther}
                      className={`${inputCls(!!errors.areaOther)} mt-4`}
                    />
                    <FieldError id="areaOther-err" message={err("areaOther")} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </fieldset>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Step 2: Menu ─────────────── */

export function StepMenu({ draft, update, errors, dict, locale, initialStation }: StepProps & { initialStation?: string | null }) {
  const m = dict.book.menu;
  const [active, setActive] = useState(initialStation ?? stations[0].id);
  const [pops, setPops] = useState(0);
  const station = stations.find((s) => s.id === active)!;
  const toggle = (id: string) => {
    const on = draft.items.includes(id);
    update({ items: on ? draft.items.filter((x) => x !== id) : [...draft.items, id] });
    if (!on) setPops((p) => p + 1);
  };
  const countIn = (sid: string) => stations.find((s) => s.id === sid)!.items.filter((i) => draft.items.includes(i.id)).length;

  return (
    <div>
      <StepTitle title={m.title} sub={m.sub} />
      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <div role="tablist" aria-label={m.title} className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
          {stations.map((s) => {
            const on = s.id === active;
            const c = countIn(s.id);
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={on}
                aria-controls="station-panel"
                onClick={() => setActive(s.id)}
                className={`relative flex shrink-0 items-center justify-between gap-3 rounded-2xl border-[3px] border-ink px-4 py-3 text-start font-semibold transition-colors ${
                  on ? "text-sun" : "bg-paper hover:bg-sun"
                }`}
              >
                {on ? <motion.span layoutId="station-tab" className="absolute inset-0 rounded-[13px] bg-ink" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} /> : null}
                <span className="relative whitespace-nowrap">{s.title[locale]}</span>
                {c ? <span className={`relative grid min-w-7 place-items-center rounded-full px-2 text-sm ${on ? "bg-sun text-ink" : "bg-ink text-sun"}`}>{num(c, locale)}</span> : null}
              </button>
            );
          })}
        </div>

        <div id="station-panel" role="tabpanel" className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }}>
              <Image src={station.image} alt={station.title[locale]} width={1400} height={525} sizes="(min-width: 1024px) 60vw, 92vw" className="aspect-[8/3] w-full rounded-[1.4rem] border-[3px] border-ink object-cover" />
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {station.items.map((it) => {
                  const on = draft.items.includes(it.id);
                  return (
                    <li key={it.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(it.id)}
                        className={`flex w-full items-center gap-3 rounded-2xl border-[3px] px-4 py-3 text-start transition-[background-color,transform] active:scale-[0.98] ${
                          on ? "border-ink bg-ink text-sun" : "border-ink bg-paper hover:bg-sun"
                        }`}
                      >
                        <Check on={on} />
                        <span>
                          <span className="block font-semibold">{it.label[locale]}</span>
                          {it.hint ? <span className={`block text-sm ${on ? "text-sun/75" : "text-ink/60"}`}>{it.hint[locale]}</span> : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* The tray: everything picked so far, across stations. */}
      <div className={`mt-10 rounded-[1.6rem] border-[3px] bg-sun p-5 ${errors.items ? "border-tomato" : "border-ink"}`} aria-live="polite">
        <div className="flex items-center justify-between gap-4">
          <h3 className="display text-2xl">{m.tray}</h3>
          <div className="flex items-center gap-3">
            <motion.span key={pops} initial={{ scale: 1.5, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.6 }} className="rounded-full bg-ink px-3 py-1 text-sm font-semibold text-sun">
              {fill(m.count, { n: num(draft.items.length, locale) })}
            </motion.span>
            {draft.items.length ? (
              <button type="button" onClick={() => update({ items: [] })} className="text-sm font-semibold underline underline-offset-4">
                {m.clear}
              </button>
            ) : null}
          </div>
        </div>
        {draft.items.length ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            <AnimatePresence initial={false}>
              {draft.items.map((id) => {
                const hit = findItem(id);
                if (!hit) return null;
                return (
                  <motion.li key={id} layout initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", bounce: 0.45, duration: 0.4 }}>
                    <button type="button" onClick={() => toggle(id)} className="flex items-center gap-2 rounded-full border-2 border-ink bg-paper py-1 pe-2 ps-3 text-sm font-medium">
                      {hit.item.label[locale]}
                      <span aria-hidden className="grid size-5 place-items-center rounded-full bg-ink text-xs text-sun">
                        ×
                      </span>
                      <span className="sr-only">{locale === "ar" ? "إزالة" : "Remove"}</span>
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        ) : (
          <p className="mt-3 text-ink/70">{m.empty}</p>
        )}
      </div>
      <FieldError id="items-err" message={errors.items ? dict.book.errors.menu : undefined} />
    </div>
  );
}

/* ─────────────── Step 3: Add-ons ─────────────── */

export function StepAddons({ draft, update, dict, locale }: StepProps) {
  const a = dict.book.addons;
  const toggle = (id: string) => update({ addons: draft.addons.includes(id) ? draft.addons.filter((x) => x !== id) : [...draft.addons, id] });
  return (
    <div>
      <StepTitle title={a.title} sub={a.sub} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {addons.map((ad) => {
          const on = draft.addons.includes(ad.id);
          return (
            <li key={ad.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(ad.id)}
                className={`group flex h-full w-full flex-col overflow-hidden rounded-[1.4rem] border-[3px] border-ink text-start transition-[transform,box-shadow] active:scale-[0.98] ${
                  on ? "-translate-y-1 bg-ink text-sun shadow-[6px_6px_0_0_var(--color-tomato)]" : "bg-paper hover:-translate-y-0.5"
                }`}
              >
                {ad.image ? (
                  <span className="relative block aspect-[4/3] overflow-hidden border-b-[3px] border-ink">
                    <Image src={ad.image} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </span>
                ) : (
                  <span className={`grid aspect-[4/3] place-items-center border-b-[3px] border-ink ${on ? "bg-ink" : "bg-sun"}`}>
                    <AddonIcon name={ad.icon!} className="size-16" />
                  </span>
                )}
                <span className="flex flex-1 items-start gap-3 p-4">
                  <Check on={on} />
                  <span>
                    <span className="block text-lg font-semibold">{ad.label[locale]}</span>
                    <span className={`block text-sm ${on ? "text-sun/75" : "text-ink/65"}`}>{ad.desc[locale]}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ─────────────── Step 4: Contact ─────────────── */

export function StepContact({ draft, update, errors, dict }: StepProps) {
  const c = dict.book.contact;
  const err = useErr(errors, dict);
  return (
    <div>
      <StepTitle title={c.title} />
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <Label htmlFor="email">{c.email}</Label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={draft.email}
            onChange={(e) => update({ email: e.target.value })}
            placeholder={c.emailPh}
            aria-invalid={!!errors.email}
            aria-describedby="email-err"
            dir="ltr"
            className={inputCls(!!errors.email)}
          />
          <FieldError id="email-err" message={err("email")} />
        </div>
        <div>
          <Label htmlFor="whatsapp">{c.whatsapp}</Label>
          <input
            id="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={draft.whatsapp}
            onChange={(e) => update({ whatsapp: e.target.value })}
            placeholder={c.whatsappPh}
            aria-invalid={!!errors.whatsapp}
            aria-describedby="whatsapp-err"
            dir="ltr"
            className={inputCls(!!errors.whatsapp)}
          />
          <FieldError id="whatsapp-err" message={err("whatsapp")} />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="note">{c.note}</Label>
          <textarea id="note" rows={4} value={draft.note} onChange={(e) => update({ note: e.target.value })} placeholder={c.notePh} className={`${inputCls()} resize-y`} />
        </div>
        <div>
          <Label htmlFor="promo">{c.promo}</Label>
          <input id="promo" value={draft.promo} onChange={(e) => update({ promo: e.target.value.toUpperCase() })} placeholder={c.promoPh} dir="ltr" className={inputCls()} autoComplete="off" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Step 5: Review ─────────────── */

function ReviewBlock({ title, editLabel, onEdit, children }: { title: string; editLabel: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <section className="rounded-[1.6rem] border-[3px] border-ink bg-paper p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="display text-2xl md:text-3xl">{title}</h3>
        <button type="button" onClick={onEdit} className="rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold hover:bg-sun">
          {editLabel}
        </button>
      </div>
      {children}
    </section>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-ink/15 py-2.5 first:border-t-0">
      <dt className="text-ink/60">{k}</dt>
      <dd className="font-semibold">{v}</dd>
    </div>
  );
}

export function StepReview({ draft, dict, locale, onEdit }: StepProps & { onEdit: (step: number) => void }) {
  const r = dict.book.review;
  const e = dict.book.event;
  const event = eventTypes.find((t) => t.id === draft.eventType);
  const area = areas.find((a) => a.id === draft.area);
  const dateLabel = draft.date
    ? new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(`${draft.date}T00:00:00`))
    : "";
  const byStation = stations
    .map((s) => ({ s, items: s.items.filter((i) => draft.items.includes(i.id)) }))
    .filter((x) => x.items.length);


  return (
    <div>
      <StepTitle title={r.title} sub={r.sub} />
      <div className="grid gap-5 lg:grid-cols-2">
        <ReviewBlock title={dict.book.steps[0]} editLabel={r.edit} onEdit={() => onEdit(0)}>
          <dl>
            <Row k={e.type} v={event?.label[locale]} />
            <Row k={e.name} v={draft.eventName} />
            <Row k={e.date} v={dateLabel} />
            <Row k={e.guests} v={fill(r.guests, { n: num(draft.guests, locale) })} />
            <Row k={e.location} v={draft.area === "other" ? draft.areaOther : area?.label[locale]} />
          </dl>
        </ReviewBlock>
        <ReviewBlock title={dict.book.steps[3]} editLabel={r.edit} onEdit={() => onEdit(3)}>
          <dl>
            <Row k={dict.book.contact.email} v={<span dir="ltr">{draft.email}</span>} />
            <Row k={dict.book.contact.whatsapp} v={<span dir="ltr">{draft.whatsapp}</span>} />
            {draft.promo ? <Row k={dict.book.contact.promo} v={draft.promo} /> : null}
            {draft.note ? <Row k={dict.book.contact.note} v={<span className="whitespace-pre-line font-normal">{draft.note}</span>} /> : null}
          </dl>
        </ReviewBlock>
        <ReviewBlock title={dict.book.steps[1]} editLabel={r.edit} onEdit={() => onEdit(1)}>
          <div className="space-y-4">
            {byStation.map(({ s, items }) => (
              <div key={s.id}>
                <p className="text-sm text-ink/60">{s.title[locale]}</p>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {items.map((i) => (
                    <li key={i.id} className="rounded-full bg-sun px-3 py-1 text-sm font-medium">
                      {i.label[locale]}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ReviewBlock>
        <ReviewBlock title={dict.book.steps[2]} editLabel={r.edit} onEdit={() => onEdit(2)}>
          {draft.addons.length ? (
            <ul className="flex flex-wrap gap-1.5">
              {draft.addons.map((id) => (
                <li key={id} className="rounded-full bg-sun px-3 py-1 text-sm font-medium">
                  {addons.find((a) => a.id === id)?.label[locale]}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-ink/60">{dict.book.addons.none}</p>
          )}
        </ReviewBlock>
      </div>
    </div>
  );
}
