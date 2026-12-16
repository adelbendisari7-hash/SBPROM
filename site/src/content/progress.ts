import type { L } from "@/i18n/config";
import type { PhotoKey } from "./photos";

/*
  Journal de chantier des 7 Towers, du plus récent au plus ancien.
  Ordre établi à partir de l'album Facebook (antéchronologique).
  Seule la date de l'étape la plus récente est confirmée par une publication datée ;
  TODO : dater les autres étapes avec le client (voir A-FAIRE.md).
*/

export type ProgressStep = {
  id: string;
  project: string;
  title: L;
  date?: L;
  body: L;
  photos: { key: PhotoKey; alt: L }[];
};

export const progress: ProgressStep[] = [
  {
    id: "maconnerie",
    project: "7-towers",
    title: { fr: "Maçonnerie des façades", ar: "بناء الواجهات بالآجر", en: "Façade brickwork" },
    date: { fr: "Novembre 2026", ar: "نوفمبر 2026", en: "November 2026" },
    body: {
      fr: "Les six tours en cours reçoivent leur maçonnerie de briques. Les ouvertures des fenêtres et des balcons sont en place.",
      ar: "تتلقى الأبراج الستة الجارية أشغال البناء بالآجر. فتحات النوافذ والشرفات أصبحت جاهزة.",
      en: "The six towers under way are receiving their brick infill. Window and balcony openings are in place.",
    },
    photos: [
      { key: "progress-000", alt: { fr: "Trois tours en briques vues depuis le terrain", ar: "ثلاثة أبراج بالآجر من الأرض", en: "Three brick towers seen from the ground" } },
      { key: "progress-002", alt: { fr: "Les tours alignées sous un ciel bleu", ar: "الأبراج متراصة تحت سماء زرقاء", en: "The towers in a row under a blue sky" } },
      { key: "progress-004", alt: { fr: "Façade en briques d'une tour", ar: "واجهة برج بالآجر", en: "Brick façade of a tower" } },
      { key: "progress-006", alt: { fr: "Une ouverture de fenêtre en briques, vue rapprochée", ar: "فتحة نافذة بالآجر عن قرب", en: "A brick window opening, close up" } },
    ],
  },
  {
    id: "elevation",
    project: "7-towers",
    title: { fr: "Élévation des tours", ar: "تشييد الأبراج", en: "Raising the towers" },
    body: {
      fr: "Les structures en béton montent étage par étage. La tour ronde prend forme face à la mer.",
      ar: "ترتفع الهياكل الخرسانية طابقًا بعد طابق. يأخذ البرج الدائري شكله أمام البحر.",
      en: "The concrete frames rise floor by floor. The round tower takes shape facing the sea.",
    },
    photos: [
      { key: "progress-040", alt: { fr: "Les tours en élévation au bord de la mer", ar: "الأبراج قيد التشييد على شاطئ البحر", en: "The towers rising by the sea" } },
      { key: "progress-042", alt: { fr: "Deux tours en structure béton et briques", ar: "برجان بهيكل خرساني وآجر", en: "Two towers in concrete and brick" } },
      { key: "progress-045", alt: { fr: "La tour ronde vue du dessus", ar: "البرج الدائري من الأعلى", en: "The round tower from above" } },
      { key: "progress-039", alt: { fr: "Les tours vues depuis la route", ar: "الأبراج من الطريق", en: "The towers seen from the road" } },
    ],
  },
  {
    id: "gros-oeuvre",
    project: "7-towers",
    title: { fr: "Gros œuvre des îlots", ar: "الأشغال الكبرى للجزر السكنية", en: "Structural work on the blocks" },
    body: {
      fr: "Les grues travaillent sur plusieurs îlots en parallèle : voiles, poteaux et planchers des premiers niveaux.",
      ar: "تعمل الرافعات على عدة جزر سكنية في وقت واحد: الجدران والأعمدة وأرضيات الطوابق الأولى.",
      en: "Cranes work on several blocks at once: walls, columns and slabs for the first floors.",
    },
    photos: [
      { key: "progress-052", alt: { fr: "Les tours et les grues face à la mer", ar: "الأبراج والرافعات أمام البحر", en: "The towers and cranes facing the sea" } },
      { key: "progress-055", alt: { fr: "Poteaux et planchers en béton armé", ar: "أعمدة وأرضيات من الخرسانة المسلحة", en: "Reinforced concrete columns and slabs" } },
      { key: "progress-063", alt: { fr: "Toupies et pompe à béton sur le chantier", ar: "شاحنات الخرسانة ومضختها في الورشة", en: "Concrete mixers and pump on site" } },
      { key: "progress-068", alt: { fr: "Grue au-dessus d'un îlot en construction", ar: "رافعة فوق جزيرة سكنية قيد البناء", en: "A crane above a block under construction" } },
    ],
  },
  {
    id: "fondations",
    project: "7-towers",
    title: { fr: "Terrassement et fondations", ar: "الحفر والأساسات", en: "Earthworks and foundations" },
    body: {
      fr: "Après le terrassement du site, les radiers et les fondations sont ferraillés puis coulés.",
      ar: "بعد حفر الموقع، تم تسليح الأساسات ثم صبها.",
      en: "After the earthworks, the raft slabs and foundations are reinforced and poured.",
    },
    photos: [
      { key: "progress-099", alt: { fr: "Le terrain face à la mer au début des travaux", ar: "الأرضية أمام البحر في بداية الأشغال", en: "The seafront plot when work began" } },
      { key: "progress-107", alt: { fr: "Ferraillage d'un radier", ar: "تسليح الأساس", en: "Reinforcing a raft slab" } },
      { key: "progress-106", alt: { fr: "Montage d'une grue à tour", ar: "تركيب رافعة برجية", en: "Erecting a tower crane" } },
      { key: "progress-111", alt: { fr: "Engins de terrassement sur le site", ar: "آليات الحفر في الموقع", en: "Earthmoving machines on site" } },
    ],
  },
];
