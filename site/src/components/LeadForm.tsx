"use client";

import { useId, useState, type FormEvent } from "react";
import { IconCheck, IconMail, IconWhatsApp } from "./Icons";
import { sendLead } from "@/lib/lead-client";

/*
  Formulaire sans serveur : il prépare un message WhatsApp ou un e-mail pré-rempli.
  Validation en ligne (au départ du champ, puis à chaque frappe), confirmation après ouverture.
  TODO (A-FAIRE.md) : enregistrer aussi chaque demande (Supabase ou e-mail transactionnel)
  et envoyer l'événement de conversion à GA4 et au Meta Pixel.
*/

type Strings = {
  title: string;
  name: string;
  phone: string;
  project: string;
  anyProject: string;
  typology: string;
  anyTypology: string;
  shop: string;
  message: string;
  sendWhatsapp: string;
  sendEmail: string;
  required: string;
  hint: string;
  invalidName: string;
  invalidPhone: string;
  sentWhatsapp: string;
  sentEmail: string;
};

/** Mobile algérien (05/06/07 + 8 chiffres), fixe (0 + 8 chiffres) ou international (+ / 00). */
export function isValidPhone(raw: string) {
  const v = raw.replace(/[\s.\-()]/g, "");
  return /^0[5-7]\d{8}$/.test(v) || /^0[1-4]\d{7}$/.test(v) || /^(\+|00)\d{8,15}$/.test(v);
}

type Field = "name" | "phone";

export function LeadForm({
  s,
  projects,
  defaultProject = "",
  whatsappNumber,
  email,
  intro,
  showTitle = true,
}: {
  s: Strings;
  projects: { slug: string; name: string }[];
  defaultProject?: string;
  whatsappNumber: string;
  email: string;
  intro: string;
  showTitle?: boolean;
}) {
  const id = useId();
  const [values, setValues] = useState({ name: "", phone: "" });
  const [touched, setTouched] = useState<Record<Field, boolean>>({ name: false, phone: false });
  const [sent, setSent] = useState<"" | "whatsapp" | "email">("");

  const errors: Record<Field, string> = {
    name: values.name.trim().length < 2 ? s.invalidName : "",
    phone: !isValidPhone(values.phone) ? s.invalidPhone : "",
  };
  const show = (f: Field) => (touched[f] ? errors[f] : "");

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    const slug = String(d.get("project") ?? "");
    const projectName = projects.find((p) => p.slug === slug)?.name ?? s.anyProject;
    const typology = String(d.get("typology") ?? "") || s.anyTypology;
    const message = String(d.get("message") ?? "").trim();
    return [
      intro,
      "",
      `${s.name} : ${values.name.trim()}`,
      `${s.phone} : ${values.phone.trim()}`,
      `${s.project} : ${projectName}`,
      `${s.typology} : ${typology}`,
      message ? `\n${message}` : "",
    ]
      .join("\n")
      .trim();
  }

  function send(form: HTMLFormElement, channel: "whatsapp" | "email") {
    setTouched({ name: true, phone: true });
    if (errors.name || errors.phone) {
      form.querySelector<HTMLInputElement>(`[name="${errors.name ? "name" : "phone"}"]`)?.focus();
      return;
    }
    const text = compose(form);
    const d = new FormData(form);
    sendLead({
      kind: "contact",
      name: values.name.trim(),
      phone: values.phone.trim(),
      project: String(d.get("project") ?? "") || null,
      typology: String(d.get("typology") ?? "") || null,
      message: String(d.get("message") ?? "").trim() || null,
      website: String(d.get("website") ?? ""),
    });
    const url =
      channel === "whatsapp"
        ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
        : `mailto:${email}?subject=${encodeURIComponent(s.title)}&body=${encodeURIComponent(text)}`;
    window.open(url, channel === "whatsapp" ? "_blank" : "_self", "noopener");
    setSent(channel);
  }

  const field =
    "mt-1.5 block w-full rounded-btn border bg-white px-3.5 py-3 text-base text-encre placeholder:text-beton/70 transition-[border-color,box-shadow] duration-150 focus:outline-none focus:ring-2";
  const ok = "border-beton-clair focus:border-fenetre focus:ring-fenetre/25";
  const bad = "border-rouge focus:border-rouge focus:ring-rouge/20";

  const input = (f: Field, extra: Record<string, string>) => (
    <label className="block text-sm font-medium text-encre-2" htmlFor={`${id}-${f}`}>
      {f === "name" ? s.name : s.phone}
      <input
        id={`${id}-${f}`}
        name={f}
        required
        value={values[f]}
        onChange={(e) => {
          setValues((v) => ({ ...v, [f]: e.target.value }));
          setSent("");
        }}
        onBlur={() => values[f] && setTouched((t) => ({ ...t, [f]: true }))}
        aria-invalid={show(f) ? true : undefined}
        aria-describedby={show(f) ? `${id}-${f}-err` : undefined}
        className={`${field} ${show(f) ? bad : ok}`}
        {...extra}
      />
      {show(f) ? (
        <span id={`${id}-${f}-err`} className="mt-1.5 block text-sm font-normal text-rouge-2">
          {show(f)}
        </span>
      ) : null}
    </label>
  );

  return (
    <form
      noValidate
      onSubmit={(e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        send(e.currentTarget, "whatsapp");
      }}
      className="relative grid gap-4"
      aria-describedby={`${id}-hint`}
    >
      {showTitle ? <h2 className="heading text-2xl text-marine">{s.title}</h2> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        {input("name", { autoComplete: "name" })}
        {input("phone", { type: "tel", inputMode: "tel", autoComplete: "tel", dir: "ltr" })}
        <label className="block text-sm font-medium text-encre-2">
          {s.project}
          <select name="project" defaultValue={defaultProject} className={`${field} ${ok}`}>
            <option value="">{s.anyProject}</option>
            {projects.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-encre-2">
          {s.typology}
          <select name="typology" defaultValue="" className={`${field} ${ok}`}>
            <option value="">{s.anyTypology}</option>
            <option>F2</option>
            <option>F3</option>
            <option>F4</option>
            <option value={s.shop}>{s.shop}</option>
          </select>
        </label>
      </div>
      {/* Pot de miel anti-robots : invisible pour les personnes */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -start-[9999px] h-0 w-0 opacity-0" />
      <label className="block text-sm font-medium text-encre-2">
        {s.message}
        <textarea name="message" rows={3} className={`${field} ${ok}`} />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="press inline-flex items-center justify-center gap-2.5 rounded-btn bg-rouge px-5 py-3.5 font-medium text-white transition-colors hover:bg-rouge-2"
        >
          <IconWhatsApp />
          {s.sendWhatsapp}
        </button>
        <button
          type="button"
          onClick={(e) => {
            const form = e.currentTarget.form;
            if (form) send(form, "email");
          }}
          className="press inline-flex items-center justify-center gap-2.5 rounded-btn border border-marine/30 px-5 py-3.5 font-medium text-marine transition-colors hover:border-marine"
        >
          <IconMail />
          {s.sendEmail}
        </button>
      </div>

      <p id={`${id}-hint`} className="text-sm text-beton" aria-live="polite">
        {sent ? (
          <span className="flex items-start gap-2 text-marine">
            <IconCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-700" />
            {sent === "whatsapp" ? s.sentWhatsapp : s.sentEmail}
          </span>
        ) : (
          s.hint
        )}
      </p>
    </form>
  );
}
