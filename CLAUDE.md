# Projet SB Prom : site du promoteur immobilier (Mostaganem et Oran)

## À faire au début de chaque session (obligatoire, sans attendre qu'on le demande)

1. Lire `A-FAIRE.md` (à la racine de ce dossier).
2. Rappeler brièvement à l'utilisateur les points en attente qui concernent sa demande du jour, en particulier ceux de la section 1 (informations client) si la demande apporte de nouvelles informations.
3. Quand une tâche est terminée, la cocher dans `A-FAIRE.md` avec la date. Ajouter toute nouvelle tâche en attente, et une ligne au journal (section 4).

## Contexte

- Client : SB Prom, promotion immobilière à Mostaganem (Kharrouba) et Oran (Médiouni). Page Facebook : https://www.facebook.com/profile.php?id=100063669293084
- Projets : Résidence Les 7 Towers (en construction), Résidence El Amir (réalisée, 56 logements, programme de 420 logements), Résidence Azur (lancement, Oran).
- L'utilisateur écrit en français. Il veut surtout, à terme, la **visite 3D et interactive**. Elle n'est pas encore faite, mais son emplacement est réservé dans le site (voir `A-FAIRE.md`, section 2).
- **Ne jamais utiliser** les plans 2D/3D ni les rendus publiés sur Facebook : ils sont obsolètes. Les photos réelles de chantier sont autorisées.
- Le plan initial et l'affectation des skills sont dans `PLAN.md`.

## Code (`site/`)

- Next.js 16.5 (App Router, `cacheComponents`, `proxy.ts` à la place du middleware), Tailwind 4. **Lire `site/node_modules/next/dist/docs/` avant d'utiliser une API Next.js** : elles ont changé.
- Langues : `/fr`, `/ar` (RTL) et `/en`. Tous les textes ont la forme `{ fr, ar, en }` : TypeScript refuse un texte auquel manque une langue. Les textes d'interface sont dans `src/i18n/ui.ts`, les contenus dans `src/content/*`. En arabe, entourer les noms latins commençant par un chiffre avec `\u2066…\u2069` (ex. `\u20667 Towers\u2069` dans le code).
- Photos : originaux dans `sources/facebook/originals/`. Lancer `node scripts/prepare-photos.mjs` (depuis `site/`) pour recadrer, optimiser et régénérer `src/content/photos.ts`.
- Charte (après les passes Apple Design et Unslop du 16/12/2026), à respecter :
  - **Couleurs** : marine `#101646`, chaux `#f3f5f4`, bleu fenêtre `#2a8fd6` (statuts uniquement). Le rouge `#b8141d` est **réservé** au bouton WhatsApp et à la barre rouge des `SevenBars`.
  - **Texte** : trois rôles seulement, `text-encre` (principal), `text-encre-2` (secondaire) et `text-beton` (discret).
  - **Formes** : arrondis `rounded-btn` 8 px (contrôles), `rounded-card` 14 px (cartes), `rounded-sm` 4 px (éléments imbriqués). Pas de pastilles : les listes s'écrivent en texte (`listSentence`).
  - **Typographie** : Archivo (titres élargis, graisse 500) et IBM Plex Sans Arabic. Graisses 400 et 500 seulement. Pas de point final sur les accroches d'une phrase.
  - **Mouvement** : une seule courbe (`--ease-sb`). Classe `.press` sur tout ce qui se touche. Les grilles de photos passent par `PhotoGrid` (visionneuse à ressorts, `src/lib/spring.ts`).
  - **Signature** : le motif `SevenBars`.
- Autres dossiers :
  - `src/app/admin` : back-office protégé par HTTP Basic (`ADMIN_USER` / `ADMIN_PASSWORD`), vérifié dans `proxy.ts` puis à nouveau dans chaque action serveur ;
  - `src/app/api/leads` : réception des demandes, enregistrées dans Supabase et signalées par Telegram ou e-mail ;
  - `supabase/migrations` : schéma de la base ;
  - `src/content/guides.ts` : les guides ;
  - `public/sw.js` : site installable.

  Toutes les clés sont listées dans `site/.env.example`. Sans clés, le site fonctionne avec les données statiques.
- Ne jamais créer de projet Supabase, de compte ni de clé sans l'accord de l'utilisateur. Seul le projet Supabase « SBPROM » concerne ce site : ne pas toucher aux autres projets de l'organisation.
- Vérifier avant de livrer : `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Serveur local : `npm run dev -- --port 3210`.
- Déploiement : projet Vercel « sbprom » (équipe adelbendisari7-hashs-projects, dossier racine `site`), relié au dépôt GitHub public adelbendisari7-hash/SBPROM. Chaque envoi sur `main` redéploie https://sbprom-liard.vercel.app. Ne pousser qu'avec l'accord de l'utilisateur. Le dépôt étant public, n'y mettre aucun secret ni aucune information interne sensible.
- Ne rien publier ni déployer sans l'accord explicite de l'utilisateur.
