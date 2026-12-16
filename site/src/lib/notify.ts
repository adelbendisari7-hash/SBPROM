import "server-only";
import type { LeadInput } from "./db";

/*
  Alerte immédiate à l'équipe SB Prom pour chaque demande (répondre vite décide la visite).
  Canaux actifs selon les variables d'environnement :
  - Telegram : TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
  - E-mail (Resend) : RESEND_API_KEY + LEADS_EMAIL_TO (+ LEADS_EMAIL_FROM)
*/

const kindLabel: Record<LeadInput["kind"], string> = {
  contact: "Demande d'information",
  booking: "Demande de rendez-vous",
  notify3d: "Alerte visite 3D",
};

export function formatLead(l: LeadInput) {
  const lines = [
    `${kindLabel[l.kind]} (site, ${l.lang ?? "fr"})`,
    `Nom : ${l.name}`,
    `Téléphone : ${l.phone}`,
    l.project ? `Résidence : ${l.project}` : null,
    l.typology ? `Type : ${l.typology}` : null,
    l.booking_type ? `Rendez-vous : ${l.booking_type}, le ${l.booking_date ?? "?"} (${l.booking_slot ?? "?"})` : null,
    l.message ? `Message : ${l.message}` : null,
    l.page ? `Page : ${l.page}` : null,
    l.utm_source ? `Source : ${[l.utm_source, l.utm_medium, l.utm_campaign].filter(Boolean).join(" / ")}` : null,
  ];
  return lines.filter(Boolean).join("\n");
}

export async function notifyLead(l: LeadInput) {
  const text = formatLead(l);
  const jobs: Promise<unknown>[] = [];

  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChat = process.env.TELEGRAM_CHAT_ID;
  if (tgToken && tgChat) {
    jobs.push(
      fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChat, text, disable_web_page_preview: true }),
      }),
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_EMAIL_TO;
  if (resendKey && to) {
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEADS_EMAIL_FROM ?? "SB Prom <site@resend.dev>",
          to: to.split(",").map((s) => s.trim()),
          subject: `${kindLabel[l.kind]} : ${l.name}`,
          text,
        }),
      }),
    );
  }

  await Promise.allSettled(jobs);
  return jobs.length;
}
