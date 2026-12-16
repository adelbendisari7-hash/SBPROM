# SB Prom : ce qui reste à faire

> Ce fichier est relu automatiquement au début de chaque session (voir `CLAUDE.md`).
> Cocher `[x]` et dater chaque point terminé. Ajouter ici tout nouveau point en attente.
> Dernière mise à jour : 16/12/2026, fin de la phase 1 (site vitrine construit, non publié).

---

## 1. Informations à recevoir du client

Chaque point indique où le reporter dans le code.

- [ ] **Logo officiel** (SVG, AI ou PNG haute définition).
  - Le logo actuel est **redessiné** d'après la photo de profil Facebook.
  - À remplacer dans `site/src/components/Logo.tsx`, `site/src/app/icon.svg` et `site/scripts/og-image.mjs`, puis relancer `node scripts/og-image.mjs`.
- [ ] **Nom de domaine** (`sbprom.dz` ou `.com`).
  - Renseigner `NEXT_PUBLIC_SITE_URL`. La valeur par défaut actuelle, `https://www.sbprom.dz`, est provisoire.
- [ ] **Informations légales** : raison sociale, forme juridique, RC, NIF, agrément de promoteur, hébergeur.
  - À reporter dans `site/src/content/company.ts` (`legalName`) et `site/src/app/[lang]/mentions-legales/page.tsx` (champs `[À compléter]`).
- [ ] **Résidence Les 7 Towers**, à reporter dans `site/src/content/projects.ts` :
  - nombre de tours, d'étages et de logements ;
  - typologies et surfaces ;
  - date de livraison prévue ;
  - prestations complètes ;
  - locaux commerciaux éventuels.
  - Attention : Facebook parle de « 6 tours » en cours alors que le projet s'appelle « 7 Towers ». À clarifier.
- [ ] **Liste des logements** (tour, étage, numéro, type, surface, vue mer, statut, prix ou « sur demande »).
  - À remplir dans `site/src/content/units.ts`. La grille de disponibilité s'affiche automatiquement.
- [ ] **Prix** : décider s'ils sont affichés (« à partir de… ») ou donnés uniquement sur demande.
- [ ] **Résidence El Amir** :
  - confirmer qu'elle est livrée (statut « Réalisée ») ;
  - préciser s'il reste des logements ou des locaux à vendre ;
  - préciser son lien exact avec le programme de 420 logements.
- [ ] **Résidence Azur (Oran)** :
  - photos réelles (chantier ou terrain) ;
  - nombre de logements, nombre d'étages, date de livraison ;
  - modalités de paiement ;
  - préciser si le numéro 0550 46 06 01 a WhatsApp.
  - À reporter dans `projects.ts` (`gallery`, `cover`, `payment`) et `company.ts`.
- [ ] **Coordonnées GPS exactes** du bureau de vente de Kharrouba et de la Résidence Azur.
  - Les cartes sont actuellement centrées approximativement, sans marqueur.
  - À reporter dans `company.ts` (`mapQuery`) et `projects.ts` (`mapBbox`), puis ajouter un marqueur dans `MapEmbed`.
- [ ] **Horaires** du bureau de vente. Facebook indique « Toujours ouvert », ce qui n'est pas fiable.
- [ ] **Dates des étapes du chantier.** Seule « Novembre 2026 » est confirmée. Compléter `site/src/content/progress.ts` et ajouter les nouvelles photos d'avancement au fil de l'eau.
- [ ] **Validation des textes** par SB Prom :
  - FAQ (`site/src/content/faq.ts`) ;
  - parcours diaspora ;
  - modalités de paiement ;
  - banques partenaires et conditions exactes du crédit à 1 %.
- [ ] **Relecture de toute la version arabe** par un arabophone, de préférence de l'équipe SB Prom.
- [ ] **À propos** : histoire de la société, date de création, chiffres clés validés, éventuellement l'équipe.
- [ ] **Photos et vidéos originales en haute définition**, et une vidéo de drone si possible.
  - Celles du site viennent de Facebook (1080 à 2048 px, filigrane du téléphone recadré).
- [ ] **Photos de la remise des clés avec des clients** : à n'utiliser qu'avec leur accord écrit. Elles sont exclues pour l'instant.
- [ ] **Avis et témoignages réels** de clients, pour un futur bloc « Ils nous ont fait confiance ».

## 2. Phase 3D et visite interactive (priorité de l'utilisateur)

**Préalable** : recevoir les plans 2D et 3D **définitifs**. Ne jamais reprendre les plans ni les rendus publiés sur Facebook, qui sont obsolètes.

Emplacements déjà prêts dans le site :
- la page `/[lang]/explorer` ;
- le composant `Explorer3DSlot` dans `site/src/components/blocks.tsx` (bloc `data-slot="explorer-3d"`), placé sur chaque page projet (ancre `#visite-3d`) et sur l'accueil ;
- le modèle de données `site/src/content/units.ts`, avec un champ `meshId` réservé ;
- le motif `SevenBars`, prévu comme point d'entrée (une barre par tour, paramètre `levels` pour l'avancement).

Tâches :

- [ ] Préparer et optimiser les modèles (GLB, compression Draco ou meshopt, textures WebP). Skills : `blender-core`, `blender-export-pipelines`, `blender-pbr-materials`.
- [ ] Construire l'explorateur 3D (survol d'une tour, puis d'un étage, puis ouverture de la fiche logement), en Three.js chargé à la demande (`next/dynamic`, sans rendu serveur) et alimenté par `units.ts`. Skills : `threejs-fundamentals`, `threejs-interaction`, `threejs-loaders`, `threejs-performance`.
- [ ] Soigner l'éclairage et les matériaux, avec une ambiance « coucher de soleil sur la mer ». Skills : `threejs-lighting`, `threejs-materials`, `blender-lighting-lookdev`, `blender-time-of-day`.
- [ ] Plans 2D interactifs par typologie : pièces, surfaces, cotes.
- [ ] Visite intérieure. Choisir entre un modèle GLB, des panoramas 360° ou du Gaussian Splatting (bibliothèque Spark). Skills : `threejs-postprocessing`, `interior-design-expert`.
- [ ] « Vue depuis votre appartement » : photos de drone prises à la hauteur de chaque étage.
- [ ] Film de présentation et Reels à partir des rendus. Skills : `hyperframes` ou `remotion-best-practices`, `storyboard-creation`.
- [ ] Relier la grille de disponibilité et l'explorateur (sélection synchronisée par `id`).

## 3. Mise en ligne et technique

- [x] **Déploiement sur Vercel** (16/12/2026) : chaque envoi sur la branche `main` de GitHub redéploie le site automatiquement.
- [ ] **Variables secrètes à saisir par l'utilisateur sur Vercel** (Project Settings → Environment Variables, pour Production et Preview) : `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_USER`, `ADMIN_PASSWORD` (mot de passe solide). Redéployer ensuite. Déjà renseignées : `SUPABASE_URL`, `SITE_NOINDEX=1`, `NEXT_PUBLIC_SITE_URL`.
- [ ] Jour du lancement officiel : retirer `SITE_NOINDEX`, brancher le nom de domaine, mettre à jour `NEXT_PUBLIC_SITE_URL`, puis soumettre le sitemap à Google Search Console.
- [ ] Le dépôt GitHub est **public** : envisager de le passer en privé (Vercel fonctionne aussi avec un dépôt privé).
- [x] Enregistrement des demandes et alerte à l'équipe : code fait le 16/12/2026 (voir « Activation » ci-dessous).
- [x] Mesure d'audience avec bandeau de consentement : code fait le 16/12/2026 (voir « Activation »).
- [ ] Fiche Google Business Profile : à créer **par SB Prom**, en suivant `docs/fiche-google-business-profile.md`.
- [ ] Brochure PDF téléchargeable par projet. Skills : `lead-magnets`, `anthropic-skills:pdf`.
- [x] Audits Lighthouse mobile (16/12/2026) : accessibilité, bonnes pratiques et référencement à 100, performance de 90 à 92 sur 4 pages (fr, projet, ar/financement, en). Contrôle des 57 URL du sitemap (statut, langue, hreflang, JSON-LD).
- [ ] Refaire l'audit Lighthouse sur le site en ligne. Piste d'amélioration : l'affichage de la photo principale (LCP ≈ 3,3 à 3,6 s en 4G simulée).
- [ ] Initialiser git et faire un premier commit, uniquement si l'utilisateur le demande.
- [x] Version anglaise (/en) : faite le 16/12/2026. À faire relire par un anglophone.
- [ ] Revoir le texte de la page Confidentialité au regard de la loi algérienne n° 18-07.

## 3 bis. Propositions en attente de votre choix (16/12/2026)

Issues d'une recherche sur les meilleurs sites de promoteurs. Les reprendre au début de la prochaine session si l'utilisateur n'a pas encore choisi.

**A. Faisables tout de suite, sans information du client**
- [ ] A1. Page « Acheter en confiance » : vente sur plan, loi 11-04, garantie FGCMPI, différence entre contrat VSP et promesse, documents à demander, versements. À faire relire par un notaire.
- [ ] A2. Film timelapse du chantier, réalisé à partir des 40 photos réelles, pour l'accueil, le journal et les Reels (skill `hyperframes` ou `remotion`).
- [ ] A3. Brochure PDF par résidence, générée automatiquement depuis le contenu du site et téléchargeable sans formulaire.
- [ ] A4. Image de partage propre à chaque résidence et à chaque page, plus un bouton « Envoyer à un proche » sur WhatsApp.
- [x] A5. Calculateur « Quel budget puis-je viser ? » (revenu → prix maximum), indicatif, à côté du simulateur. **Fait le 16/12/2026 : `BudgetCalculator.tsx`, page Financement.**
- [x] A6. Prise de rendez-vous : visite du chantier ou appel vidéo pour la diaspora, avec choix d'un créneau qui prépare un message WhatsApp. **Fait le 16/12/2026 : page `/rendez-vous`, liens depuis les projets, la diaspora et le contact.**
- [x] A7. Guides pour le référencement Google, en français et en arabe : acheter sur plan en Algérie, le crédit bonifié à 1 %, vivre à Kharrouba. **Fait le 16/12/2026 : 3 guides en FR, AR et EN, `src/content/guides.ts`.**
- [x] A8. Site installable sur téléphone et très léger sur réseau 4G (PWA, mise en cache). **Fait le 16/12/2026 : manifeste, icônes, `public/sw.js`, page `offline.html`.**
- [x] A9. Audits d'accessibilité et de performance, et tests de bout en bout (déjà prévus en section 3). **Fait le 16/12/2026 : voir section 3.**
- [x] A10. Version anglaise pour la diaspora hors pays francophones. **Fait le 16/12/2026.**

**B. Faisables maintenant, mais avec un compte ou votre accord** (déploiement, base de données, outils de mesure)
- [x] B1. Mise en ligne sur Vercel. **Fait le 16/12/2026** : https://sbprom-liard.vercel.app (projet Vercel « sbprom », dépôt GitHub adelbendisari7-hash/SBPROM, branche `main`, dossier racine `site`). Indexation Google désactivée (`SITE_NOINDEX=1`) en attendant la validation du client.
- [x] B2. Mini back-office protégé : l'équipe SB Prom met à jour les disponibilités (libre, réservé, vendu) et les photos du chantier sans développeur (Supabase). **Fait le 16/12/2026 : code prêt, page `/admin`, à activer.**
- [x] B3. Demandes de contact enregistrées et transmises en quelques minutes (e-mail ou Telegram), avec la page d'origine de chaque demande. Répondre vite est ce qui décide la visite. **Fait le 16/12/2026 : code prêt, `/api/leads`, à activer.**
- [x] B4. Mesure d'audience (GA4, Meta Pixel), avec bandeau de consentement, pour mesurer les clics WhatsApp et les appels. **Fait le 16/12/2026 : code prêt, à activer.**

**C. Plus tard, avec le client**
- [ ] C1. Espace acquéreur : son logement, ses documents, son échéancier et ses appels de fonds, les photos de son étage.
- [ ] C2. Ensoleillement et vue par appartement (course du soleil, vue réelle depuis l'étage). À faire avec la phase 3D et des photos de drone.
- [ ] C3. Caméra de chantier en direct, ou timelapse mensuel par drone pris toujours du même point.
- [ ] C4. Configurateur de finitions (carrelage, cuisine), à partir du catalogue du client.
- [ ] C5. Témoignages vidéo d'acquéreurs (remise des clés 2023), avec leur accord écrit.
- [x] C6. Fiche Google Business Profile et avis clients. **Préparé le 16/12/2026** : bloc d'avis (`Reviews.tsx`, affiché seulement avec de vrais avis), lien « Donner votre avis », lien de la fiche dans le JSON-LD, guide client `docs/fiche-google-business-profile.md`. La fiche elle-même reste à créer par SB Prom.

## 3 ter. Activation des fonctions préparées (B2, B3, B4, C6)

Le code est prêt, mais ces fonctions restent inactives tant que les variables ne sont pas renseignées (modèle : `site/.env.example`). Elles ne marchent que sur le site **déployé**, et B1 (mise en ligne) n'a pas encore été choisi.

- [x] **Base Supabase** : projet « SBPROM » créé par l'utilisateur le 16/12/2026 (id `viwesllgbsftjvmangrw`, région eu-west-1). Schéma appliqué le 16/12/2026 : tables `leads` et `units`, accès réservé au serveur. `SUPABASE_URL` est renseigné dans `site/.env.local`.
- [x] Clé secrète renseignée dans `site/.env.local` par l'utilisateur. Deuxième migration le 16/12/2026 (`20261216000100_grants.sql`) : droits réservés au rôle serveur ; les nouveaux projets Supabase ne les accordent plus automatiquement.
- [x] Tests de bout en bout le 16/12/2026, données de test supprimées ensuite :
  - demandes enregistrées depuis le site ;
  - clé publique bien refusée sur les données ;
  - back-office : liste et suivi des demandes, ajout de logement, import en lot (les lignes invalides sont ignorées) ;
  - affichage immédiat sur la page publique ;
  - action refusée sans mot de passe.
- [ ] Au déploiement : saisir les mêmes variables chez l'hébergeur (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_USER`, `ADMIN_PASSWORD`).
- [x] **Accès au back-office** : identifiants renseignés le 16/12/2026, accès vérifié (refus sans identifiants ou avec de mauvais, accès avec les bons, base connectée).
- [ ] **Mot de passe du back-office en ligne** : utiliser un mot de passe solide chez l'hébergeur, différent de celui de développement. Il en faut au moins 16, mélangeant lettres, chiffres et symboles, à saisir chez l'hébergeur.
- [ ] **Alerte des demandes** (reportée par l'utilisateur le 16/12/2026, à lui reproposer avant la mise en ligne) : un bot Telegram (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) et/ou des e-mails Resend (`RESEND_API_KEY`, `LEADS_EMAIL_TO`).
- [ ] **Mesure d'audience** : obtenir `NEXT_PUBLIC_GA_ID` (GA4) et `NEXT_PUBLIC_META_PIXEL_ID` auprès de l'utilisateur ou du client.
- [ ] **Fiche Google** : une fois créée, renseigner `NEXT_PUBLIC_GOOGLE_BUSINESS_URL` et `NEXT_PUBLIC_GOOGLE_REVIEW_URL`, puis ajouter de vrais avis dans `src/content/reviews.ts`.
- [ ] **Compléter le back-office** : ajouter et publier des photos d'avancement depuis `/admin` (Supabase Storage). Aujourd'hui, le back-office gère les demandes et les logements ; les photos passent encore par le code (`src/content/progress.ts` et `scripts/prepare-photos.mjs`).
- [ ] **À valider avec le client** :
  - horaires des rendez-vous (aujourd'hui 9 h à 12 h et 13 h à 17 h, pas de rendez-vous le vendredi) ;
  - seuils du crédit bonifié (1 % jusqu'à 144 000 DA, 3 % jusqu'à 288 000 DA) ;
  - contenu des 3 guides (relecture juridique par un notaire).

## 4. Journal

- 16/12/2026 : plan validé (`PLAN.md`).
  - Phase 1 construite dans `site/` : Next.js 16.5, FR et AR (sens de lecture inversé pour l'arabe), 12 pages, 3 projets.
  - Photos réelles du chantier, journal d'avancement, simulateur de crédit, grille de disponibilité vide prête, emplacement 3D réservé.
  - SEO : métadonnées, hreflang, sitemap, données structurées schema.org, image de partage.
  - Compilation de production OK. Non déployé.
  - Nouveau projet découvert sur Facebook : **Résidence Azur, Médiouni (Oran)**.
- 16/12/2026 : passe « Apple Design ».
  - Visionneuse photo fluide (`src/components/PhotoViewer.tsx` et `src/lib/spring.ts`) : la photo s'ouvre depuis sa vignette ; balayage qui suit le doigt avec l'élan du geste ; élastique en bout de série ; glisser vers le bas pour fermer ; animation interruptible.
  - Menu mobile en feuille ancrée à son bouton (`MobileMenu.tsx`), retour visuel immédiat à l'appui (`.press`).
  - En-tête translucide avec fondu au défilement ; prise en compte des réglages « réduire la transparence » et « augmenter le contraste ».
  - Validation du formulaire en ligne (numéro algérien ou international) et confirmation après envoi.
- 16/12/2026 : passe « Unslop » (finition).
  - Rouge réservé à WhatsApp et à la barre signature ; texte ramené à 3 rôles ; graisses 400 à 500 ; arrondis selon la taille (8, 14 et 4 px).
  - Pastilles remplacées par du texte ; halo et dégradés supprimés ; « Azur » affiche ses typologies réelles ; rangée de chiffres retirée de l'accueil ; une seule courbe de mouvement.
  - Une image de la galerie El Amir (`elamir-101`) était en fait un **rendu 3D**, pas une photo : elle est retirée.
- [ ] Demander au client de confirmer que les autres photos d'El Amir (`elamir-062`, `093`, `112`, intérieurs `057` à `061` et `079`) sont bien des photos réelles et non des rendus.
- 16/12/2026 : A5, A6, A7, A8, A9, A10 faits ; B2, B3, B4 et C6 préparés.
  - Ajouts : version anglaise, calculateur de budget, rendez-vous, 3 guides, site installable, back-office `/admin`, API des demandes, consentement et mesure d'audience, bloc d'avis, en-têtes de sécurité.
  - Lighthouse : 100 en accessibilité, bonnes pratiques et référencement ; 90 à 92 en performance mobile.
