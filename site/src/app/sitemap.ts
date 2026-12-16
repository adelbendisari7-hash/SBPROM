import type { MetadataRoute } from "next";
import { locales, siteUrl } from "@/i18n/config";
import { projects } from "@/content/projects";
import { guides } from "@/content/guides";
import { hreflang } from "@/i18n/meta";

const paths = [
  "",
  "/projets",
  ...projects.map((p) => `/projets/${p.slug}`),
  "/avancement",
  "/financement",
  "/explorer",
  "/diaspora",
  "/a-propos",
  "/faq",
  "/guides",
  ...guides.map((g) => `/guides/${g.slug}`),
  "/rendez-vous",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${siteUrl}/${l}${p}`,
      changeFrequency: p === "/avancement" ? "weekly" : "monthly",
      priority: p === "" ? 1 : p.startsWith("/projets") ? 0.9 : 0.6,
      alternates: {
        languages: Object.fromEntries(locales.map((x) => [hreflang[x], `${siteUrl}/${x}${p}`])),
      },
    })),
  );
}
