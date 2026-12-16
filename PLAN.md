# SB Prom : plan du site vitrine (phase 1)

> Statut : **phase 1 construite le 16/12/2026** dans `site/`. Ce qui reste à faire est suivi dans `A-FAIRE.md`.
> Découverte faite en cours de route : un 3e projet, la **Résidence Azur** à Médiouni (Oran), annoncé sur Facebook en octobre 2026.
> Hors périmètre de la phase 1 : modélisation 3D, plans 2D et 3D. Leur emplacement est réservé dans le site (voir §5).

---

## 1. Ce que j'ai relevé sur la page Facebook

| Élément | Information |
|---|---|
| Nom | **SB Prom** (« SBPROM »), société de promotion immobilière |
| Siège | Mostaganem 27000, Algérie (bureau de vente sur le chantier, à Kharrouba) |
| Contacts | 0662 67 06 06 · 0561 65 05 05 (WhatsApp, Viber, Imo) · sb.prom27comercial@gmail.com |
| Audience | environ 10 000 abonnés Facebook, publications en **français et en arabe**, Reels très vus (2 000 à 8 000 vues) |
| Logo | toit en « A » rouge et bleu marine, fenêtre bleue, texte « SB PROM ». Seule une version basse définition est disponible : il faut le fichier source. |

**Projets**

1. **Résidence Les 7 Towers (Seven Towers), Kharrouba** : en cours, 6 tours en gros œuvre, îlots B et C. Publications d'avancement régulières (2024 à novembre 2026). Arguments mis en avant : luxe, vue panoramique, espaces verts, salle de sport.
2. **Résidence El Amir, Kharrouba** : 56 logements promotionnels, rattachés au programme de 420 logements.
   - Logements : F3 de 111 m², F4 de 134 m², 4 appartements par étage, double façade (RN11 et mer).
   - Commerces au rez-de-chaussée et au 1er étage : 119, 124, 137, 211, 261 et 265 m², avec 2 ou 3 façades.
   - Prestations : résidence gardée, vidéosurveillance, visiophone, 2 niveaux de parking en sous-sol, 2 ascenseurs, cuisine équipée, double vitrage acoustique, chauffage central, 2 salles de bain par logement, cloisons BA13, aire de jeux, espaces verts.
   - Modalités : réservation avec 50 % du prix, le reste par **crédit bancaire bonifié à 1 %** (salariés et commerçants), ou paiement en **4 tranches**.
   - À proximité : école, mosquée, université, tramway, station-service, parc Mostaland, plage.
3. **Programme de 420 logements, Kharrouba** : remise des clés de la 1re tranche en juillet 2023, avec une vidéo de l'événement. C'est une **preuve de livraison**, un argument de confiance fort.

**À ne pas réutiliser** : les rendus 3D et les plans publiés sur Facebook, qui ne sont plus à jour.
**Réutilisables** : les photos de chantier datées (avancement), la vidéo de remise des clés et les photos réelles de la Résidence El Amir.

---

## 2. Ce que font les meilleurs sites de promoteurs

Sources : Awwwards (catégorie immobilier), études de cas comme ERA Residence, Belgrade Arbor, Damac et Likova, guides UX des sélecteurs d'appartements, et sites de promoteurs algériens (HB Prom Oran, Elite Promotion, Oussama Promotion).

**Fonctionnalités qui font vendre**

1. **Sélecteur d'appartements** : on choisit une tour, puis un étage, puis un logement, avec un statut en couleur (disponible, réservé, vendu). La pastille « vendu » sert de preuve sociale. Le statut doit venir d'une seule source de données pour ne jamais être faux.
2. **Filtres utiles uniquement** : typologie, surface, étage, vue mer, budget, date de livraison. Chaque filtre en trop fait baisser les conversions.
3. **Modalités de paiement sur la page même**, sans PDF obligatoire pour voir les prix, avec un simulateur simple (apport, crédit, tranches).
4. **Suivi de chantier** daté : c'est la preuve que le projet avance, et c'est l'argument numéro un en vente sur plan (VSP).
5. **Plusieurs niveaux de conversion** : brochure, rappel, visite du bureau de vente, réservation. Formulaires courts (nom, téléphone, typologie), avec **WhatsApp en un clic**, qui est le canal principal en Algérie.
6. **Carte du quartier** avec les points d'intérêt (plage, tram, université) et les temps de trajet.
7. **Expérience 3D** : explorateur de bâtiment en WebGL, visite virtuelle, et vue réelle depuis chaque étage. Elle est prévue pour la phase 2 (§5).
8. **Confiance** : réalisations livrées, garanties VSP (FGCMPI), mentions légales, avis réels.
9. **Public de la diaspora** : un guide « acheter depuis l'étranger » et la prise de rendez-vous en visio.
10. **Performance mobile** : la plupart des visiteurs arrivent de Facebook sur un téléphone, avec une connexion 4G moyenne.

---

## 3. Arborescence proposée (FR et AR en RTL, EN en option)

```
/                     Accueil : hero du projet phare, chiffres clés, projets, avancement, confiance, CTA WhatsApp
/projets              Liste des projets (en cours / livrés)
/projets/7-towers     Page projet complète (modèle ci-dessous)
/projets/el-amir      Page projet complète
/projets/420-logements  Réalisation livrée (preuve, vidéo de remise des clés)
/explorer             ★ ESPACE 3D RÉSERVÉ (voir §5), avec « Bientôt disponible » et inscription aux alertes
/avancement           Journal de chantier daté (filtrable par projet)
/financement          Modalités (50 % + crédit bonifié, 4 tranches), simulateur, FAQ banques
/diaspora             Acheter depuis l'étranger : étapes, visio, procuration
/a-propos             Histoire, valeurs, chiffres (logements livrés)
/faq                  VSP, garanties, délais, documents
/contact              Formulaire court, WhatsApp, appel, Viber, carte du bureau de vente
/mentions-legales, /confidentialite
```

**Modèle de page projet**

hero avec photo réelle, points forts et CTA → typologies (F3 et F4 : surfaces, nombre de pièces, étages) → **[emplacement 3D : explorateur et plans, vide pour l'instant]** → grille de disponibilité (prête, alimentée plus tard) → prestations sous forme d'icônes → localisation (carte et proximités) → modalités de paiement et simulateur → avancement (frise et photos) → galerie → brochure → formulaire et WhatsApp.

**Éléments transverses** : bouton WhatsApp flottant, appel en un clic, sélecteur de langue FR/AR, balisage schema.org (RealEstateAgent, Residence, Offer), Open Graph pour des partages propres sur Facebook, Meta Pixel et Google Analytics 4 (avec consentement), bandeau cookies.

---

## 4. Choix techniques

- **Framework** : Next.js (App Router) avec Tailwind. Le multilingue et le RTL sont natifs, et le rendu statique est rapide. Three.js s'intègrera en phase 2 sous forme de composants chargés à la demande, sans alourdir le reste du site.
- **Contenu** : des fichiers JSON et Markdown versionnés dans le projet : `projects.json`, `units.json`, `progress/*.md`. Le fichier **`units.json`** (tour, étage, numéro, type, surface, orientation, vue mer, statut, prix optionnel) alimente dès maintenant la grille de disponibilité, puis **le même fichier** alimentera l'explorateur 3D. On ne refait rien en phase 2.
- **Demandes de contact** : formulaire vers une table Supabase avec notification par e-mail (ou e-mail seul si vous préférez rester simple), plus des liens WhatsApp pré-remplis (« Bonjour, je suis intéressé par un F4 aux 7 Towers »).
- **Hébergement** : Vercel (gratuit pour démarrer), avec un nom de domaine du type `sbprom.dz` ou `sbprom.com`, à acheter par le client.
- **Images** : AVIF/WebP en tailles adaptées, chargement différé, objectif Lighthouse mobile ≥ 90.

---

## 5. Emplacement 3D réservé (pour la phase 2)

On le construit dès maintenant **en tant que coquille** : la page `/explorer` et un bloc dans chaque page projet, avec un visuel d'attente, « Visite 3D bientôt disponible » et un formulaire « Prévenez-moi ».

Ce qui viendra s'y brancher quand vous fournirez les plans 2D et 3D :

1. **Explorateur de résidence 3D** (Three.js) : on survole une tour, puis un étage s'éclaire, puis on clique sur un appartement pour ouvrir sa fiche. Les couleurs de statut viennent de `units.json`.
2. **Plans 2D interactifs** par typologie, avec les cotes et le mobilier en option.
3. **Visite virtuelle intérieure**, au choix :
   - un modèle GLB optimisé ;
   - des panoramas 360° ;
   - du Gaussian Splatting (Spark / three.js), la technologie la plus réaliste en 2026, qui fonctionne sur mobile.
4. **« Vue depuis votre appartement »** : une photo de drone prise à la hauteur de chaque étage (vue mer selon l'étage). C'est un très fort argument de vente pour ce projet en bord de mer.
5. Un **film de présentation** (vidéo générée à partir des rendus) pour le hero et les Reels.

---

## 6. Tâches et skills affectés

### Phase 0 : cadrage (½ journée)

| # | Tâche | Skills |
|---|---|---|
| 0.1 | Benchmark approfondi (Awwwards, promoteurs DZ, MENA et EU), captures et liste des fonctionnalités à retenir | `research`, `anthropic-skills:deep-research`, `competitor-teardown`, `agent-browser` |
| 0.2 | Personas : acheteur local, diaspora, investisseur, commerçant (locaux) | `customer-persona`, `customer-research` |
| 0.3 | Arborescence et parcours de conversion | `site-architecture`, `cro` |

### Phase 1 : identité et contenu (1 jour)

| # | Tâche | Skills |
|---|---|---|
| 1.1 | Récupérer le logo (vectorisation si pas de source HD, **sans le redessiner**), palette tirée du logo (rouge, marine, bleu), typographies FR et AR | `frontend-design`, `background-removal`, `image-upscaling` |
| 1.2 | Textes du site en FR (projets, prestations, financement, FAQ, diaspora), à partir des informations réelles uniquement | `copywriting`, `marketing-psychology`, `writing-guidelines` |
| 1.3 | Relecture et version AR (à faire valider par un arabophone de l'équipe) | `copy-editing` |
| 1.4 | Traitement des photos réelles (chantier, El Amir, remise des clés) : recadrage, upscale, formats web | `image-upscaling`, `media-use` |
| 1.5 | Visuels d'ambiance génériques (mer de Mostaganem, lifestyle), **jamais présentés comme des rendus du projet** | `higgsfield-generate` / `nano-banana-2` |

### Phase 2 : design (1 à 2 jours)

| # | Tâche | Skills |
|---|---|---|
| 2.1 | Direction artistique et maquette de l'accueil et d'une page projet | `frontend-design`, `landing-page-design`, `style-sampling` |
| 2.2 | Design system (boutons, cartes de logement, pastilles de statut, formulaires) en LTR et RTL | `frontend-design`, `emil-design-eng` |
| 2.3 | Micro-animations (révélations au scroll, compteurs, frise d'avancement) | `animate`, `find-animation-opportunities`, `animation-performance` |
| 2.4 | Passe anti « site généré par IA » | `unslop` |

### Phase 3 : développement (3 à 4 jours)

| # | Tâche | Skills |
|---|---|---|
| 3.1 | Squelette Next.js, i18n FR/AR et RTL, mise en page, navigation | `website-builder`, `vercel-react-best-practices`, `vercel-composition-patterns` |
| 3.2 | Pages projets, modèle de données `projects.json` et `units.json` | `vercel-react-best-practices` |
| 3.3 | Grille de disponibilité et filtres (alimentés plus tard) | `frontend-design`, `cro` |
| 3.4 | Simulateur de financement (50 % + crédit à 1 %, 4 tranches), indicatif | `frontend-design` |
| 3.5 | Journal d'avancement (frise et galerie par date) | `dataviz` (barre de progression par tour) |
| 3.6 | Carte et points d'intérêt (OpenStreetMap / Leaflet, sans clé payante) | — |
| 3.7 | **Coquille 3D** `/explorer` et blocs réservés, alerte « Prévenez-moi » | `threejs-fundamentals` (préparer le chargement à la demande) |
| 3.8 | Formulaires, WhatsApp pré-rempli, enregistrement des demandes (Supabase ou e-mail) | Supabase (connecteur), `signup`, `popups` (brochure) |
| 3.9 | Transitions de page | `vercel-react-view-transitions` |

### Phase 4 : SEO, mesure et partage (1 jour)

| # | Tâche | Skills |
|---|---|---|
| 4.1 | SEO local (« appartement Mostaganem », « promotion immobilière Mostaganem », équivalents en arabe), métadonnées, sitemap | `seo-audit`, `ai-seo` |
| 4.2 | Données structurées schema.org | `schema` |
| 4.3 | Images Open Graph (partages Facebook et WhatsApp) | `og-image-design` |
| 4.4 | GA4 et Meta Pixel, événements (clic WhatsApp, appel, formulaire) et consentement | `analytics`, `conversion-tracking` |
| 4.5 | Brochure PDF téléchargeable (aimant à prospects) | `lead-magnets`, `anthropic-skills:pdf` |

### Phase 5 : qualité et mise en ligne (1 jour)

| # | Tâche | Skills |
|---|---|---|
| 5.1 | Tests des parcours (mobile, RTL, formulaires) | `webapp-testing`, `agent-browser-dogfood` |
| 5.2 | Audit d'accessibilité et d'UX | `web-design-guidelines`, `break-ui` |
| 5.3 | Performance (Lighthouse mobile ≥ 90) | `vercel-optimize`, `animation-performance` |
| 5.4 | Déploiement en préproduction, validation, puis production sur le domaine | `deploy-to-vercel` |

### Phase 6 : 3D et visite interactive (plus tard, dès réception des plans)

| Tâche | Skills |
|---|---|
| Préparer et optimiser les modèles (GLB, Draco/meshopt, textures WebP) | `blender-core`, `blender-export-pipelines`, `blender-pbr-materials` |
| Explorateur de bâtiment (survol, étage, logement) | `threejs-fundamentals`, `threejs-interaction`, `threejs-loaders`, `threejs-performance` |
| Éclairage et matériaux réalistes, heure du jour (vue mer au coucher du soleil) | `threejs-lighting`, `threejs-materials`, `blender-lighting-lookdev`, `blender-time-of-day` |
| Visite intérieure (splats, 360° ou GLB), aménagement intérieur | `threejs-postprocessing`, `interior-design-expert` |
| Film de présentation et Reels à partir des rendus | `hyperframes` ou `remotion-best-practices`, `storyboard-creation` |

Également utiles en continu : `social` et `ai-social-media-content` (publications d'avancement synchronisées avec le site), `marketing-plan` (lancement du site).

---

## 7. Informations à demander au client

1. **Logo en haute définition** (AI, SVG, PDF ou PNG) et charte, si elle existe.
2. **Nom de domaine** souhaité, à acheter (`.dz` ou `.com`).
3. **Prix** : à afficher (« à partir de… ») ou « sur demande » ?
4. Pour **7 Towers** : nombre de tours et d'étages, typologies et surfaces, nombre de logements, date de livraison prévue, prestations, présence de commerces.
5. **Disponibilités** actuelles par logement (même une liste Excel).
6. **Statut d'El Amir** : livrée ou en cours ? Logements restants ?
7. Informations légales : raison sociale, RC, NIF, agrément de promoteur, adresse exacte du bureau de vente, horaires.
8. **Photos et vidéos originales** en haute définition (chantier, remise des clés, drone).
9. **Langues** : FR et AR suffisent-ils, ou ajoute-t-on l'anglais ?
10. **Réception des demandes** : quel e-mail ou numéro WhatsApp reçoit les contacts ? Faut-il un mini back-office ?
11. Banques partenaires du crédit bonifié (CNEP, BADR, etc.) et conditions exactes, pour que le simulateur soit juste.

---

## 8. Estimation

Phases 0 à 5 : **environ 7 à 9 jours de travail**, livrables en préproduction au fil de l'eau. Les phases 2 et 3 peuvent démarrer avec des contenus provisoires, en attendant les réponses du §7.
