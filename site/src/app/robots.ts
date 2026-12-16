import type { MetadataRoute } from "next";
import { siteUrl } from "@/i18n/config";

export default function robots(): MetadataRoute.Robots {
  // Préproduction : SITE_NOINDEX=1 tient le site hors des moteurs de recherche jusqu'à sa validation.
  if (process.env.SITE_NOINDEX === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
