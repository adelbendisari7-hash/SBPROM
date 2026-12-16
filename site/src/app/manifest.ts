import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "SB Prom, promotion immobilière",
    short_name: "SB Prom",
    description: "Appartements face à la mer à Kharrouba (Mostaganem) et Résidence Azur à Oran.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f3f5f4",
    theme_color: "#101646",
    lang: "fr",
    categories: ["business", "lifestyle"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Résidence Les 7 Towers", url: "/fr/projets/7-towers" },
      { name: "Avancement du chantier", url: "/fr/avancement" },
      { name: "Prendre rendez-vous", url: "/fr/rendez-vous" },
    ],
  };
}
