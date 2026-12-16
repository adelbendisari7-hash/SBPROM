import { NextResponse, type NextRequest } from "next/server";
import { adminConfigured, isAdminAuthorization } from "@/lib/admin-auth";

const locales = ["fr", "ar", "en"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Back-office : protégé par identifiant et mot de passe, jamais indexé.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (!adminConfigured()) {
      return new NextResponse("Back-office non configuré : définir ADMIN_USER et ADMIN_PASSWORD.", {
        status: 503,
        headers: { "X-Robots-Tag": "noindex" },
      });
    }
    if (!isAdminAuthorization(request.headers.get("authorization"))) {
      return new NextResponse("Authentification requise.", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="SB Prom", charset="UTF-8"', "X-Robots-Tag": "noindex" },
      });
    }
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  // Redirige vers /fr, /ar ou /en selon la langue du navigateur.
  const accept = request.headers.get("accept-language") ?? "";
  const first = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  // Arabe → /ar ; anglais (diaspora hors pays francophones) → /en ; sinon français.
  const lang = first.startsWith("ar") ? "ar" : first.startsWith("en") ? "en" : "fr";

  request.nextUrl.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Ignore les fichiers statiques, l'API, l'optimiseur d'images et les fichiers de métadonnées.
  matcher: ["/((?!_next|api|photos|og|icon|favicon|robots.txt|sitemap.xml|.*\\..*).*)"],
};
