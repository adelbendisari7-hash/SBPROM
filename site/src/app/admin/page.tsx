import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { dbEnabled, listLeads, listUnitRows, type Lead, type UnitRow } from "@/lib/db";
import { projects } from "@/content/projects";
import { LogoMark } from "@/components/Logo";
import { importUnits, removeUnit, saveUnit, setLeadStatus } from "./actions";

/* Back-office SB Prom : demandes reçues et disponibilités des logements. Interface en français. */

const leadStatus: Record<Lead["status"], string> = {
  new: "Nouvelle",
  contacted: "Rappelé",
  visit: "Visite prévue",
  won: "Réservation",
  lost: "Sans suite",
};
const kindLabel: Record<Lead["kind"], string> = { contact: "Information", booking: "Rendez-vous", notify3d: "Alerte 3D" };
const unitStatus: Record<UnitRow["status"], string> = { available: "Disponible", reserved: "Réservé", sold: "Vendu" };
const projectName = (slug?: string | null) => projects.find((p) => p.slug === slug)?.name.fr ?? slug ?? "";

const input = "rounded-btn border border-beton-clair bg-white px-2.5 py-2 text-sm focus:border-fenetre focus:outline-none";
const btn = "press rounded-btn px-3 py-2 text-sm font-medium";

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 py-8">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <LogoMark className="h-8 w-8" />
          <h1 className="heading text-2xl text-marine">Back-office</h1>
        </div>
        <Link href="/fr" className="text-sm text-encre-2 underline decoration-marine/30 underline-offset-4">
          Voir le site
        </Link>
      </header>
      <Suspense fallback={<p className="mt-10 text-beton">Chargement…</p>}>
        <AdminContent />
      </Suspense>
    </div>
  );
}

async function AdminContent() {
  await connection();
  if (!dbEnabled) return <Setup />;
  const [leads, units] = await Promise.all([listLeads(), listUnitRows()]);
  const fresh = leads.filter((l) => l.status === "new").length;

  return (
    <div className="mt-10 grid gap-16">
      {/* ───── Demandes ───── */}
      <section aria-labelledby="leads">
        <div className="flex items-baseline justify-between">
          <h2 id="leads" className="heading text-xl text-marine">
            Demandes
          </h2>
          <p className="text-sm text-beton tabular-nums">
            {leads.length} au total, {fresh} nouvelle{fresh > 1 ? "s" : ""}
          </p>
        </div>
        {leads.length === 0 ? (
          <p className="mt-4 rounded-card bg-white p-6 text-encre-2 ring-1 ring-beton-clair">
            Aucune demande pour l&apos;instant. Elles apparaissent ici dès qu&apos;un visiteur envoie le formulaire.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-card bg-white ring-1 ring-beton-clair">
            <table className="w-full min-w-[64rem] text-sm">
              <thead className="text-start text-beton">
                <tr className="border-b border-beton-clair">
                  {["Date", "Type", "Nom", "Téléphone", "Résidence", "Détail", "Suivi"].map((h) => (
                    <th key={h} className="px-4 py-3 text-start font-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr key={l.id} className={`border-b border-beton-clair/70 align-top ${l.status === "new" ? "bg-fenetre-pale/40" : ""}`}>
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums text-encre-2">
                      {new Intl.DateTimeFormat("fr-DZ", { dateStyle: "short", timeStyle: "short", hourCycle: "h23", timeZone: "Africa/Algiers" }).format(new Date(l.created_at))}
                    </td>
                    <td className="px-4 py-3">{kindLabel[l.kind]}</td>
                    <td className="px-4 py-3 font-medium text-marine">{l.name}</td>
                    <td className="whitespace-nowrap px-4 py-3" dir="ltr">
                      <a href={`tel:${l.phone}`} className="underline decoration-marine/30 underline-offset-4">
                        {l.phone}
                      </a>
                      <a
                        href={`https://wa.me/${l.phone.replace(/[^\d]/g, "").replace(/^0/, "213")}`}
                        className="ms-3 text-beton underline decoration-marine/20 underline-offset-4"
                        rel="noopener"
                      >
                        WhatsApp
                      </a>
                    </td>
                    <td className="px-4 py-3">{projectName(l.project)}</td>
                    <td className="max-w-sm px-4 py-3 text-encre-2">
                      {[
                        l.typology,
                        l.booking_type ? `${l.booking_type}, ${l.booking_date ?? ""} (${l.booking_slot ?? ""})` : null,
                        l.message,
                        l.utm_source ? `Source : ${l.utm_source}` : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </td>
                    <td className="px-4 py-3">
                      <form action={setLeadStatus} className="grid gap-2">
                        <input type="hidden" name="id" value={l.id} />
                        <select name="status" defaultValue={l.status} className={input}>
                          {Object.entries(leadStatus).map(([k, v]) => (
                            <option key={k} value={k}>
                              {v}
                            </option>
                          ))}
                        </select>
                        <input name="notes" defaultValue={l.notes ?? ""} placeholder="Note interne" className={input} />
                        <button className={`${btn} bg-marine text-white`}>Enregistrer</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ───── Logements ───── */}
      {projects.map((p) => {
        const rows = units.filter((u) => u.project === p.slug);
        const counts = { available: 0, reserved: 0, sold: 0 };
        rows.forEach((r) => counts[r.status]++);
        return (
          <section key={p.slug} aria-labelledby={`u-${p.slug}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id={`u-${p.slug}`} className="heading text-xl text-marine">
                {p.name.fr}
              </h2>
              <p className="text-sm text-beton tabular-nums">
                {rows.length} logements : {counts.available} disponibles, {counts.reserved} réservés, {counts.sold} vendus
              </p>
            </div>

            <div className="mt-4 overflow-x-auto rounded-card bg-white ring-1 ring-beton-clair">
              <table className="w-full min-w-[60rem] text-sm">
                <thead className="text-beton">
                  <tr className="border-b border-beton-clair">
                    {["Bâtiment", "Étage", "N°", "Type", "Surface m²", "Vue mer", "Statut", "Prix DA", ""].map((h) => (
                      <th key={h} className="px-3 py-3 text-start font-normal">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((u) => (
                    <UnitRowForm key={u.id} project={p.slug} u={u} />
                  ))}
                  <UnitRowForm project={p.slug} />
                </tbody>
              </table>
            </div>

            <details className="mt-3">
              <summary className="cursor-pointer text-sm text-encre-2 underline decoration-marine/30 underline-offset-4">
                Importer une liste
              </summary>
              <form action={importUnits} className="mt-3 grid max-w-3xl gap-2">
                <input type="hidden" name="project" value={p.slug} />
                <p className="text-sm text-beton">
                  Une ligne par logement : bâtiment;étage;numéro;type;surface;vue mer (oui/non);statut (libre/réservé/vendu);prix
                </p>
                <textarea name="lines" rows={6} className={`${input} font-mono`} placeholder={"T1;5;B;F4;134;oui;libre;\nT1;5;C;F3;111;non;réservé;"} />
                <button className={`${btn} justify-self-start bg-marine text-white`}>Importer</button>
              </form>
            </details>
          </section>
        );
      })}
    </div>
  );
}

function UnitRowForm({ project, u }: { project: string; u?: UnitRow }) {
  const formId = `f-${u?.id ?? `new-${project}`}`;
  return (
    <tr className="border-b border-beton-clair/70">
      <td className="px-3 py-2">
        <form id={formId} action={saveUnit} />
        <input form={formId} type="hidden" name="project" value={project} />
        <input form={formId} type="hidden" name="previous_id" value={u?.id ?? ""} />
        <input form={formId} name="building" defaultValue={u?.building} required className={`${input} w-20`} placeholder="T1" />
      </td>
      <td className="px-3 py-2">
        <input form={formId} name="floor" type="number" defaultValue={u?.floor} required className={`${input} w-16`} />
      </td>
      <td className="px-3 py-2">
        <input form={formId} name="number" defaultValue={u?.number} required className={`${input} w-16`} placeholder="B" />
      </td>
      <td className="px-3 py-2">
        <select form={formId} name="type" defaultValue={u?.type ?? "F3"} className={input}>
          {["F2", "F3", "F4", "F5", "Local"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </td>
      <td className="px-3 py-2">
        <input form={formId} name="area" defaultValue={u?.area} required className={`${input} w-24`} inputMode="decimal" />
      </td>
      <td className="px-3 py-2">
        <input form={formId} name="sea_view" type="checkbox" defaultChecked={u?.sea_view} className="h-4 w-4 accent-[var(--color-marine)]" />
      </td>
      <td className="px-3 py-2">
        <select form={formId} name="status" defaultValue={u?.status ?? "available"} className={input}>
          {Object.entries(unitStatus).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </td>
      <td className="px-3 py-2">
        <input form={formId} name="price" defaultValue={u?.price ?? ""} className={`${input} w-32`} inputMode="numeric" placeholder="sur demande" />
      </td>
      <td className="whitespace-nowrap px-3 py-2">
        <button form={formId} className={`${btn} bg-marine text-white`}>
          {u ? "Enregistrer" : "Ajouter"}
        </button>
        {u ? (
          <form action={removeUnit} className="ms-2 inline">
            <input type="hidden" name="id" value={u.id} />
            <button className={`${btn} border border-beton-clair text-encre-2`}>Supprimer</button>
          </form>
        ) : null}
      </td>
    </tr>
  );
}

function Setup() {
  return (
    <div className="mt-10 max-w-2xl rounded-card bg-white p-8 ring-1 ring-beton-clair">
      <h2 className="heading text-xl text-marine">Base de données à connecter</h2>
      <p className="mt-3 text-encre-2">
        Le back-office est prêt. Pour l&apos;activer, renseignez ces variables d&apos;environnement puis redémarrez le site :
      </p>
      <ul className="mt-4 grid gap-1 font-mono text-sm text-encre-2">
        <li>SUPABASE_URL</li>
        <li>SUPABASE_SERVICE_ROLE_KEY</li>
      </ul>
      <p className="mt-4 text-sm text-beton">Le schéma est dans supabase/migrations/20261216000000_init.sql.</p>
    </div>
  );
}
