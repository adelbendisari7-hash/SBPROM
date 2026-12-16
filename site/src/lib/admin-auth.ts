/*
  Authentification du back-office : HTTP Basic (identifiant + mot de passe en variables d'environnement
  ADMIN_USER / ADMIN_PASSWORD). Vérifiée dans le proxy pour /admin et de nouveau dans chaque action serveur.
*/

function safeEqual(a: string, b: string) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export const adminConfigured = () => Boolean(process.env.ADMIN_USER && process.env.ADMIN_PASSWORD);

export function isAdminAuthorization(header: string | null) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass || !header?.startsWith("Basic ")) return false;
  let decoded = "";
  try {
    decoded = atob(header.slice(6));
  } catch {
    return false;
  }
  const i = decoded.indexOf(":");
  if (i < 0) return false;
  return safeEqual(decoded.slice(0, i), user) && safeEqual(decoded.slice(i + 1), pass);
}
