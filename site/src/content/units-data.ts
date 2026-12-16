import { cacheLife, cacheTag } from "next/cache";
import { dbEnabled, listUnitRows } from "@/lib/db";
import { unitsOf, type Unit } from "./units";

/**
 * Logements d'un projet : depuis Supabase (back-office) si configuré, sinon la liste statique.
 * Mis en cache et invalidé par le back-office (tag « units ») dès qu'un logement change.
 */
export async function getUnits(project: string): Promise<Unit[]> {
  "use cache";
  cacheTag("units");
  cacheLife("hours");
  if (!dbEnabled) return unitsOf(project);
  try {
    const rows = await listUnitRows(project);
    return rows.map((r) => ({
      id: r.id,
      project: r.project,
      building: r.building,
      floor: r.floor,
      number: r.number,
      type: r.type,
      area: Number(r.area),
      seaView: r.sea_view,
      status: r.status,
      price: r.price,
      meshId: r.mesh_id ?? undefined,
    }));
  } catch (e) {
    console.error("[units] lecture Supabase impossible, liste statique utilisée", e);
    return unitsOf(project);
  }
}
