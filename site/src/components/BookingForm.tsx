"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { numberLocale, type Locale } from "@/i18n/config";
import { isValidPhone } from "./LeadForm";
import { sendLead } from "@/lib/lead-client";
import { IconCheck, IconWhatsApp } from "./Icons";

/*
  Demande de rendez-vous : type, jour (14 prochains jours, sans le vendredi), créneau.
  Le créneau est une préférence ; SB Prom confirme l'heure. TODO (A-FAIRE.md) : horaires réels du bureau.
*/

type BookingType = "site" | "video" | "oran";
type Slot = "morning" | "afternoon";

export type BookingStrings = {
  typeLabel: string;
  types: Record<BookingType, string>;
  day: string;
  slot: string;
  slots: Record<Slot, string>;
  submit: string;
  note: string;
  sent: string;
  waIntro: string;
  pickDay: string;
};

type FieldStrings = { name: string; phone: string; invalidName: string; invalidPhone: string };

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function BookingForm({
  s,
  f,
  lang,
  whatsappNumber,
}: {
  s: BookingStrings;
  f: FieldStrings;
  lang: Locale;
  whatsappNumber: string;
}) {
  const id = useId();
  const [type, setType] = useState<BookingType>("site");
  const [days, setDays] = useState<Date[]>([]);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState<Slot>("morning");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);

  // Dates calculées côté navigateur (fuseau et date du jour de l'utilisateur).
  useEffect(() => {
    const out: Date[] = [];
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    while (out.length < 12) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 5) out.push(new Date(d));
    }
    const wanted = new URLSearchParams(window.location.search).get("type");
    /* eslint-disable react-hooks/set-state-in-effect */
    setDays(out);
    if (wanted === "video" || wanted === "oran" || wanted === "site") setType(wanted);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const fmtDay = (d: Date, part: "weekday" | "date") =>
    new Intl.DateTimeFormat(numberLocale(lang), part === "weekday" ? { weekday: "short" } : { day: "numeric", month: "short" }).format(d);
  const fmtLong = (d: Date) =>
    new Intl.DateTimeFormat(numberLocale(lang), { weekday: "long", day: "numeric", month: "long" }).format(d);

  const errors = {
    day: day ? "" : s.pickDay,
    name: name.trim().length < 2 ? f.invalidName : "",
    phone: isValidPhone(phone) ? "" : f.invalidPhone,
  };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTried(true);
    if (errors.day || errors.name || errors.phone) return;
    const chosen = days.find((d) => iso(d) === day)!;
    const text = [
      s.waIntro,
      "",
      `${s.typeLabel} : ${s.types[type]}`,
      `${s.day} : ${fmtLong(chosen)}`,
      `${s.slot} : ${s.slots[slot]}`,
      `${f.name} : ${name.trim()}`,
      `${f.phone} : ${phone.trim()}`,
    ].join("\n");
    sendLead({
      kind: "booking",
      name: name.trim(),
      phone: phone.trim(),
      project: type === "oran" ? "azur" : type === "site" ? "7-towers" : null,
      booking_type: type,
      booking_date: day,
      booking_slot: slot,
      website: String(new FormData(e.currentTarget).get("website") ?? ""),
    });
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  const tile = (on: boolean) =>
    `press block w-full rounded-btn border px-4 py-3 text-start transition-colors ${
      on ? "border-marine bg-white text-marine shadow-[0_1px_2px_rgba(0,0,0,0.06)]" : "border-beton-clair bg-white/60 text-encre-2 hover:border-marine/40"
    }`;
  const input =
    "mt-1.5 block w-full rounded-btn border bg-white px-3.5 py-3 text-base text-encre focus:outline-none focus:ring-2";

  return (
    <form noValidate onSubmit={submit} className="relative grid gap-8">
      <fieldset>
        <legend className="text-sm font-medium text-encre-2">{s.typeLabel}</legend>
        <div className="mt-2 grid gap-2">
          {(Object.keys(s.types) as BookingType[]).map((t) => (
            <label key={t} className={tile(type === t)}>
              <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
              {s.types[t]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-encre-2">{s.day}</legend>
        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {days.map((d) => {
            const v = iso(d);
            return (
              <label key={v} className={`${tile(day === v)} text-center`}>
                <input type="radio" name="day" value={v} checked={day === v} onChange={() => setDay(v)} className="sr-only" />
                <span className="block text-sm capitalize">{fmtDay(d, "weekday")}</span>
                <span className="block font-medium tabular-nums">{fmtDay(d, "date")}</span>
              </label>
            );
          })}
        </div>
        {tried && errors.day ? <p className="mt-2 text-sm text-rouge-2">{errors.day}</p> : null}
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-encre-2">{s.slot}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {(Object.keys(s.slots) as Slot[]).map((k) => (
            <label key={k} className={tile(slot === k)}>
              <input type="radio" name="slot" value={k} checked={slot === k} onChange={() => setSlot(k)} className="sr-only" />
              {s.slots[k]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-encre-2" htmlFor={`${id}-n`}>
          {f.name}
          <input
            id={`${id}-n`}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={tried && errors.name ? true : undefined}
            className={`${input} ${tried && errors.name ? "border-rouge focus:ring-rouge/20" : "border-beton-clair focus:border-fenetre focus:ring-fenetre/25"}`}
          />
          {tried && errors.name ? <span className="mt-1.5 block text-sm font-normal text-rouge-2">{errors.name}</span> : null}
        </label>
        <label className="block text-sm font-medium text-encre-2" htmlFor={`${id}-p`}>
          {f.phone}
          <input
            id={`${id}-p`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={tried && errors.phone ? true : undefined}
            className={`${input} ${tried && errors.phone ? "border-rouge focus:ring-rouge/20" : "border-beton-clair focus:border-fenetre focus:ring-fenetre/25"}`}
          />
          {tried && errors.phone ? <span className="mt-1.5 block text-sm font-normal text-rouge-2">{errors.phone}</span> : null}
        </label>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -start-[9999px] h-0 w-0 opacity-0" />

      <div>
        <button
          type="submit"
          className="press inline-flex items-center justify-center gap-2.5 rounded-btn bg-rouge px-5 py-3.5 font-medium text-white hover:bg-rouge-2"
        >
          <IconWhatsApp />
          {s.submit}
        </button>
        <p className="mt-3 text-sm text-beton" aria-live="polite">
          {sent ? (
            <span className="flex items-start gap-2 text-marine">
              <IconCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-700" />
              {s.sent}
            </span>
          ) : (
            s.note
          )}
        </p>
      </div>
    </form>
  );
}
