/*
  Logements, un par ligne. Source unique de vérité pour :
  - la grille de disponibilité (maintenant),
  - l'explorateur 3D (plus tard) : chaque logement sera relié à son volume 3D par `id`.

  Vide pour l'instant : TODO, à remplir avec la liste du client (voir A-FAIRE.md).
  Exemple de ligne :
  { id: "T1-05-B", project: "7-towers", building: "T1", floor: 5, number: "B",
    type: "F4", area: 134, seaView: true, status: "available", price: null }
*/

export type UnitStatus = "available" | "reserved" | "sold";

export type Unit = {
  id: string;
  project: string;
  building: string;
  floor: number;
  number: string;
  type: "F2" | "F3" | "F4" | "F5" | "Local";
  area: number;
  seaView?: boolean;
  status: UnitStatus;
  /** Prix en DA, ou null si « sur demande ». */
  price?: number | null;
  /** Réservé à la phase 3D : identifiant du maillage dans le modèle. */
  meshId?: string;
};

export const units: Unit[] = [];

export const unitsOf = (project: string) => units.filter((u) => u.project === project);
