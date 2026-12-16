import { dbEnabled, insertLead, type LeadInput, type LeadKind } from "@/lib/db";
import { notifyLead } from "@/lib/notify";

/*
  Réception des demandes du site (contact, rendez-vous, alerte 3D).
  Le formulaire ouvre toujours WhatsApp/e-mail en parallèle : cet appel ne bloque jamais l'utilisateur.
*/

const KINDS: LeadKind[] = ["contact", "booking", "notify3d"];
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

const str = (v: unknown, max: number) => {
  if (typeof v !== "string") return null;
  const t = v.trim().slice(0, max);
  return t ? t : null;
};

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Pot de miel : les robots remplissent ce champ invisible.
  if (typeof body.website === "string" && body.website.length > 0) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const kind = KINDS.includes(body.kind as LeadKind) ? (body.kind as LeadKind) : "contact";
  const name = str(body.name, 120);
  const phone = str(body.phone, 30);
  if (!name || name.length < 2 || !phone || !/^[+\d][\d\s.\-()]{5,29}$/.test(phone)) {
    return Response.json({ ok: false, error: "invalid_fields" }, { status: 422 });
  }

  const date = str(body.booking_date, 10);
  const lead: LeadInput = {
    kind,
    name,
    phone,
    project: str(body.project, 60),
    typology: str(body.typology, 40),
    message: str(body.message, 2000),
    booking_type: str(body.booking_type, 60),
    booking_date: date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null,
    booking_slot: str(body.booking_slot, 40),
    lang: str(body.lang, 5),
    page: str(body.page, 300),
    utm_source: str(body.utm_source, 100),
    utm_medium: str(body.utm_medium, 100),
    utm_campaign: str(body.utm_campaign, 100),
  };

  const [stored, notified] = await Promise.allSettled([
    dbEnabled ? insertLead(lead) : Promise.resolve(null),
    notifyLead(lead),
  ]);
  if (stored.status === "rejected") console.error("[leads] enregistrement impossible", stored.reason);

  return Response.json({
    ok: true,
    stored: dbEnabled && stored.status === "fulfilled",
    notified: notified.status === "fulfilled" ? notified.value : 0,
  });
}
