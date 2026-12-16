"use server";

import { headers } from "next/headers";
import { updateTag } from "next/cache";
import { deleteUnit, updateLead, upsertUnit, type LeadStatus, type UnitRow } from "@/lib/db";
import { isAdminAuthorization } from "@/lib/admin-auth";
import { projects } from "@/content/projects";

/* Chaque action revérifie l'authentification (une action serveur peut être appelée hors de /admin). */
async function assertAdmin() {
  const h = await headers();
  if (!isAdminAuthorization(h.get("authorization"))) throw new Error("Non autorisé");
}

const TYPES = ["F2", "F3", "F4", "F5", "Local"] as const;
const STATUSES = ["available", "reserved", "sold"] as const;
const LEAD_STATUSES: LeadStatus[] = ["new", "contacted", "visit", "won", "lost"];

const clean = (v: FormDataEntryValue | null, max = 40) => String(v ?? "").trim().slice(0, max);
const slug = (v: string) =>
  v
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Za-z0-9]+/g, "")
    .toUpperCase();

function toRow(input: {
  project: string;
  building: string;
  floor: string;
  number: string;
  type: string;
  area: string;
  sea: boolean;
  status: string;
  price: string;
}): UnitRow {
  if (!projects.some((p) => p.slug === input.project)) throw new Error("Résidence inconnue");
  const floor = Number.parseInt(input.floor, 10);
  const area = Number.parseFloat(input.area.replace(",", "."));
  if (!input.building || !input.number || !Number.isFinite(floor) || !(area > 0)) throw new Error("Champs invalides");
  if (!TYPES.includes(input.type as (typeof TYPES)[number])) throw new Error("Type invalide");
  const status = STATUSES.includes(input.status as (typeof STATUSES)[number]) ? input.status : "available";
  const price = input.price ? Number(input.price.replace(/[^\d]/g, "")) || null : null;
  return {
    id: `${input.project}-${slug(input.building)}-${floor}-${slug(input.number)}`,
    project: input.project,
    building: slug(input.building),
    floor,
    number: slug(input.number),
    type: input.type as UnitRow["type"],
    area,
    sea_view: input.sea,
    status: status as UnitRow["status"],
    price,
    mesh_id: null,
  };
}

export async function saveUnit(form: FormData) {
  await assertAdmin();
  const row = toRow({
    project: clean(form.get("project")),
    building: clean(form.get("building")),
    floor: clean(form.get("floor")),
    number: clean(form.get("number")),
    type: clean(form.get("type")),
    area: clean(form.get("area")),
    sea: form.get("sea_view") === "on",
    status: clean(form.get("status")),
    price: clean(form.get("price")),
  });
  const previous = clean(form.get("previous_id"), 120);
  await upsertUnit(row);
  if (previous && previous !== row.id) await deleteUnit(previous);
  updateTag("units");
}

export async function removeUnit(form: FormData) {
  await assertAdmin();
  const id = clean(form.get("id"), 120);
  if (id) await deleteUnit(id);
  updateTag("units");
}

/**
 * Import en lot : une ligne par logement, séparateur « ; »
 * bâtiment;étage;numéro;type;surface;vue mer (oui/non);statut (libre/réservé/vendu);prix (facultatif)
 */
export async function importUnits(form: FormData) {
  await assertAdmin();
  const project = clean(form.get("project"));
  const text = String(form.get("lines") ?? "").slice(0, 50_000);
  const statusMap: Record<string, string> = { libre: "available", disponible: "available", reserve: "reserved", "réservé": "reserved", vendu: "sold" };
  for (const line of text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
    const [building, floor, number, type, area, sea, status, price] = line.split(";").map((c) => c.trim());
    let row: UnitRow;
    try {
      row = toRow({
        project,
        building,
        floor,
        number,
        type: (type ?? "").toUpperCase() === "LOCAL" ? "Local" : (type ?? "").toUpperCase(),
        area: area ?? "",
        sea: /^(oui|yes|1|x)$/i.test(sea ?? ""),
        status: statusMap[(status ?? "").toLowerCase()] ?? "available",
        price: price ?? "",
      });
    } catch {
      // Ligne incomplète ou mal formée : ignorée, les autres sont importées.
      continue;
    }
    await upsertUnit(row);
  }
  updateTag("units");
}

export async function setLeadStatus(form: FormData) {
  await assertAdmin();
  const id = Number(form.get("id"));
  const status = clean(form.get("status")) as LeadStatus;
  if (!Number.isInteger(id) || !LEAD_STATUSES.includes(status)) throw new Error("Valeurs invalides");
  await updateLead(id, { status, notes: clean(form.get("notes"), 1000) || null });
  updateTag("leads"); // ré-affiche la liste à jour
}
