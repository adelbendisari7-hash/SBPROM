import "server-only";

/*
  Accès Supabase côté serveur, via l'API REST (PostgREST), sans dépendance supplémentaire.
  Inactif tant que SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY ne sont pas définis :
  le site retombe alors sur les données statiques (src/content/units.ts).
*/

const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const dbEnabled = Boolean(url && key);

export async function rest<T = unknown>(
  path: string,
  init: RequestInit & { prefer?: string } = {},
): Promise<T> {
  if (!dbEnabled) throw new Error("Supabase non configuré");
  const { prefer, headers, ...rest } = init;
  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...rest,
    cache: "no-store",
    headers: {
      apikey: key!,
      // Ancien format (JWT « service_role ») : aussi en Authorization. Nouveau format « sb_secret_… » : apikey seul.
      ...(key!.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
      "Content-Type": "application/json",
      Prefer: prefer ?? "return=minimal",
      ...headers,
    },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status} : ${await res.text()}`);
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

/* ───────── Demandes ───────── */

export type LeadKind = "contact" | "booking" | "notify3d";
export type LeadStatus = "new" | "contacted" | "visit" | "won" | "lost";

export type LeadInput = {
  kind: LeadKind;
  name: string;
  phone: string;
  project?: string | null;
  typology?: string | null;
  message?: string | null;
  booking_type?: string | null;
  booking_date?: string | null;
  booking_slot?: string | null;
  lang?: string | null;
  page?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
};

export type Lead = LeadInput & { id: number; created_at: string; status: LeadStatus; notes: string | null };

export const insertLead = (lead: LeadInput) => rest("leads", { method: "POST", body: JSON.stringify(lead) });

export const listLeads = (limit = 200) =>
  rest<Lead[]>(`leads?select=*&order=created_at.desc&limit=${limit}`, { method: "GET" });

export const updateLead = (id: number, patch: Partial<Pick<Lead, "status" | "notes">>) =>
  rest(`leads?id=eq.${id}`, { method: "PATCH", body: JSON.stringify(patch) });

/* ───────── Logements ───────── */

export type UnitRow = {
  id: string;
  project: string;
  building: string;
  floor: number;
  number: string;
  type: "F2" | "F3" | "F4" | "F5" | "Local";
  area: number;
  sea_view: boolean;
  status: "available" | "reserved" | "sold";
  price: number | null;
  mesh_id: string | null;
  updated_at?: string;
};

export const listUnitRows = (project?: string) =>
  rest<UnitRow[]>(
    `units?select=*${project ? `&project=eq.${encodeURIComponent(project)}` : ""}&order=project,building,floor,number`,
    { method: "GET" },
  );

export const upsertUnit = (row: UnitRow) =>
  rest("units?on_conflict=id", {
    method: "POST",
    prefer: "resolution=merge-duplicates,return=minimal",
    body: JSON.stringify({ ...row, updated_at: new Date().toISOString() }),
  });

export const deleteUnit = (id: string) => rest(`units?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
