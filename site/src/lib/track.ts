"use client";

/*
  Événements de conversion. Sans effet tant que l'utilisateur n'a pas accepté la mesure
  d'audience (gtag / fbq ne sont chargés qu'après consentement).
*/

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const metaEvents: Record<string, string> = {
  generate_lead: "Lead",
  book_appointment: "Schedule",
  contact_whatsapp: "Contact",
  contact_phone: "Contact",
};

export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  const meta = metaEvents[event];
  if (meta) window.fbq?.("track", meta, params);
}

export const CONSENT_KEY = "sbprom-consent";
export type Consent = "granted" | "denied";
