import type { Metadata } from "next";
import { locales, siteUrl, type Locale } from "./config";

export const hreflang: Record<Locale, string> = { fr: "fr-DZ", ar: "ar-DZ", en: "en" };

/** Métadonnées d'une page : titre, description, hreflang FR/AR, Open Graph. */
export function pageMeta(lang: Locale, path: string, title: string, description: string): Metadata {
  const clean = path === "/" ? "" : path;
  const languages = Object.fromEntries(locales.map((l) => [hreflang[l], `${siteUrl}/${l}${clean}`]));
  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${lang}${clean}`,
      languages: { ...languages, "x-default": `${siteUrl}/fr${clean}` },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${lang}${clean}`,
      siteName: "SB Prom",
      locale: { fr: "fr_DZ", ar: "ar_DZ", en: "en_GB" }[lang],
      type: "website",
      images: [{ url: `${siteUrl}/og/sbprom-og.jpg`, width: 1200, height: 630 }],
    },
  };
}
