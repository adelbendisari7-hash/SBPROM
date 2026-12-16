# Site SB Prom

Site du promoteur SB Prom (Mostaganem et Oran), en français, en arabe et en anglais.

## Lancer en local

```bash
npm install
npm run dev -- --port 3210
```

Ouvrir http://localhost:3210 : la page redirige vers `/fr`, `/ar` ou `/en` selon la langue du navigateur.

## Où modifier quoi

| Contenu | Fichier |
|---|---|
| Téléphones, e-mail, bureaux | `src/content/company.ts` |
| Résidences (textes, typologies, prestations, photos) | `src/content/projects.ts` |
| Logements disponibles (grille) | `src/content/units.ts` |
| Journal de chantier | `src/content/progress.ts` |
| Questions fréquentes | `src/content/faq.ts` |
| Guides | `src/content/guides.ts` |
| Avis clients (réels uniquement) | `src/content/reviews.ts` |
| Textes d'interface (boutons, menus) | `src/i18n/ui.ts` |
| Couleurs et typographies | `src/app/globals.css` |

## Photos

1. Déposer les originaux dans `../sources/facebook/originals/` (ou un autre dossier, en adaptant le script).
2. Lancer `node scripts/prepare-photos.mjs` : le script recadre le filigrane du téléphone, optimise les images et régénère `src/content/photos.ts`.
3. Lancer `node scripts/og-image.mjs` pour régénérer l'image de partage.

## Back-office

`/admin` affiche les demandes reçues (avec leur suivi) et permet de gérer les logements : ajout, modification du statut et du prix, import en lot. Pour l'activer :

1. Créer un projet Supabase, puis exécuter `supabase/migrations/20261216000000_init.sql`.
2. Renseigner `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_USER` et `ADMIN_PASSWORD`.

Les disponibilités enregistrées apparaissent aussitôt sur les pages projet.

## Variables d'environnement

Toutes les variables sont décrites dans `.env.example`. Les principales :

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL publique (sitemap, liens canoniques). Par défaut : `https://www.sbprom.dz`, valeur provisoire. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 (inactif si vide) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel (inactif si vide) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Base des demandes et des logements |
| `ADMIN_USER`, `ADMIN_PASSWORD` | Accès au back-office |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` ou `RESEND_API_KEY`, `LEADS_EMAIL_TO` | Alerte à chaque demande |

## Vérifications

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Ce qui reste à faire est listé dans `../A-FAIRE.md`.
