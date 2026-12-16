"use client";

import { track } from "./track";

/*
  Envoi d'une demande au serveur (enregistrement + alerte équipe), sans bloquer l'utilisateur :
  l'appel part en arrière-plan (keepalive) pendant que WhatsApp ou la messagerie s'ouvre.
*/

const UTM_KEY = "sbprom-utm";

/** Mémorise les paramètres de campagne de la première page vue (Facebook, Google…). */
export function rememberUtm() {
  try {
    const p = new URLSearchParams(window.location.search);
    const utm = {
      utm_source: p.get("utm_source") ?? (p.get("fbclid") ? "facebook" : null),
      utm_medium: p.get("utm_medium"),
      utm_campaign: p.get("utm_campaign"),
    };
    if (utm.utm_source && !sessionStorage.getItem(UTM_KEY)) sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
  } catch {
    /* navigation privée : on ignore */
  }
}

export function sendLead(payload: Record<string, string | null | undefined>) {
  let utm = {};
  try {
    utm = JSON.parse(sessionStorage.getItem(UTM_KEY) ?? "{}");
  } catch {}
  const body = JSON.stringify({
    ...utm,
    ...payload,
    lang: document.documentElement.lang,
    page: window.location.pathname,
  });
  track(payload.kind === "booking" ? "book_appointment" : "generate_lead", {
    lead_kind: payload.kind ?? "contact",
    project: payload.project ?? "",
  });
  fetch("/api/leads", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body,
  }).catch(() => {});
}
