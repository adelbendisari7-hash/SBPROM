import type { L } from "@/i18n/config";

/*
  Informations société. Source : page Facebook SB Prom (relevé du 16/12/2026).
  Les champs marqués TODO sont listés dans ../../../A-FAIRE.md.
*/

export type Phone = { display: string; intl: string; whatsapp: boolean };

export const phones = {
  main: { display: "0662 67 06 06", intl: "+213662670606", whatsapp: true },
  second: { display: "0561 65 05 05", intl: "+213561650505", whatsapp: true },
  oran: { display: "0550 46 06 01", intl: "+213550460601", whatsapp: false },
} satisfies Record<string, Phone>;

export const company = {
  name: "SB Prom",
  legalName: "SB Prom", // TODO : raison sociale exacte (EURL/SARL…), RC, NIF, agrément promoteur.
  email: "sb.prom27comercial@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=100063669293084",
  whatsappNumber: "213662670606",
  city: { fr: "Mostaganem", ar: "مستغانم", en: "Mostaganem" } as L,
  description: {
    fr: "SB Prom est une société de promotion immobilière basée à Mostaganem. Elle construit des résidences face à la mer à Kharrouba et lance la Résidence Azur à Oran.",
    ar: "SB Prom مؤسسة للترقية العقارية مقرها مستغانم. تنجز إقامات مطلة على البحر بخروبة وتطلق إقامة أزور بوهران.",
    en: "SB Prom is a property developer based in Mostaganem. It builds sea-view residences in Kharrouba and is launching Résidence Azur in Oran.",
  } as L,
};

export type Office = {
  id: string;
  name: L;
  address: L;
  mapQuery: string;
  phones: Phone[];
};

export const offices: Office[] = [
  {
    id: "mostaganem",
    name: { fr: "Bureau de vente de Kharrouba", ar: "مكتب البيع بخروبة", en: "Kharrouba sales office" },
    address: {
      fr: "Sur le chantier de la Résidence Les 7 Towers, Kharrouba, Mostaganem 27000",
      ar: "في ورشة إقامة \u20667 Towers\u2069، خروبة، مستغانم 27000",
      en: "On the Les 7 Towers site, Kharrouba, Mostaganem 27000",
    },
    mapQuery: "Kharrouba, Mostaganem, Algérie", // TODO : coordonnées GPS exactes du bureau.
    phones: [phones.main, phones.second],
  },
  {
    id: "oran",
    name: { fr: "Résidence Azur, Oran", ar: "إقامة أزور، وهران", en: "Résidence Azur, Oran" },
    address: {
      fr: "Rue Sidi Hasni, Médiouni, Oran",
      ar: "شارع سيدي حسني، المديوني، وهران",
      en: "Rue Sidi Hasni, Médiouni, Oran",
    },
    mapQuery: "Rue Sidi Hasni, Médiouni, Oran, Algérie",
    phones: [phones.oran, phones.main],
  },
];

export const waLink = (message: string, number = company.whatsappNumber) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const telLink = (p: Phone) => `tel:${p.intl}`;

export const mapsLink = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
