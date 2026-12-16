"use client";

import { useMemo, useState } from "react";
import type { Unit, UnitStatus } from "@/content/units";

/*
  Grille de disponibilité alimentée par src/content/units.ts.
  Vide tant que la liste n'est pas fournie : affiche un état d'attente utile.
  Phase 3D : la sélection d'un logement ici pourra piloter l'explorateur (même `id`).
*/

type Strings = {
  title: string;
  filterType: string;
  filterFloor: string;
  filterStatus: string;
  all: string;
  available: string;
  reserved: string;
  sold: string;
  floor: string;
  unit: string;
  area: string;
  seaView: string;
  emptyTitle: string;
  emptyBody: string;
  noMatch: string;
};

const statusDot: Record<UnitStatus, string> = {
  available: "bg-emerald-600",
  reserved: "bg-amber-500",
  sold: "bg-beton",
};

export function AvailabilityGrid({
  units,
  s,
  emptyAction,
}: {
  units: Unit[];
  s: Strings;
  emptyAction?: React.ReactNode;
}) {
  const [type, setType] = useState("");
  const [floor, setFloor] = useState("");
  const [status, setStatus] = useState("");

  const types = useMemo(() => [...new Set(units.map((u) => u.type))], [units]);
  const floors = useMemo(() => [...new Set(units.map((u) => u.floor))].sort((a, b) => a - b), [units]);
  const label: Record<UnitStatus, string> = { available: s.available, reserved: s.reserved, sold: s.sold };

  if (units.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-marine/30 bg-white p-8 sm:p-10">
        <p className="heading text-xl text-marine">{s.emptyTitle}</p>
        <p className="mt-3 max-w-2xl text-encre-2">{s.emptyBody}</p>
        <ul className="mt-6 flex flex-wrap gap-5 text-sm text-encre-2" aria-hidden>
          {(Object.keys(label) as UnitStatus[]).map((k) => (
            <li key={k} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${statusDot[k]}`} />
              {label[k]}
            </li>
          ))}
        </ul>
        {emptyAction ? <div className="mt-7">{emptyAction}</div> : null}
      </div>
    );
  }

  const shown = units.filter(
    (u) => (!type || u.type === type) && (!floor || String(u.floor) === floor) && (!status || u.status === status),
  );
  const select =
    "mt-1 block rounded-btn border border-beton-clair bg-white px-3 py-2.5 text-base focus:border-fenetre focus:outline-none";

  return (
    <div>
      <div className="flex flex-wrap gap-4">
        <label className="text-sm font-medium">
          {s.filterType}
          <select className={select} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{s.all}</option>
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          {s.filterFloor}
          <select className={select} value={floor} onChange={(e) => setFloor(e.target.value)}>
            <option value="">{s.all}</option>
            {floors.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          {s.filterStatus}
          <select className={select} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">{s.all}</option>
            {(Object.keys(label) as UnitStatus[]).map((k) => (
              <option key={k} value={k}>
                {label[k]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {shown.length === 0 ? (
        <p className="mt-6 text-encre-2">{s.noMatch}</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-beton-clair text-encre/60">
                <th className="py-2 text-start font-medium">{s.unit}</th>
                <th className="py-2 text-start font-medium">{s.floor}</th>
                <th className="py-2 text-start font-medium">{s.filterType}</th>
                <th className="py-2 text-start font-medium">{s.area}</th>
                <th className="py-2 text-start font-medium">{s.filterStatus}</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((u) => (
                <tr key={u.id} className="border-b border-beton-clair/60">
                  <td className="py-3 font-medium" dir="ltr">
                    {u.building}-{u.floor}-{u.number}
                  </td>
                  <td className="py-3">{u.floor}</td>
                  <td className="py-3">
                    {u.type}
                    {u.seaView ? <span className="ms-2 text-fenetre">{s.seaView}</span> : null}
                  </td>
                  <td className="py-3" dir="ltr">
                    {u.area} m²
                  </td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${statusDot[u.status]}`} />
                      {label[u.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
