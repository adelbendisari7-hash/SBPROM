# Créer la fiche Google de SB Prom

Une fiche Google Business Profile fait apparaître SB Prom sur Google Maps et dans les recherches comme « promoteur immobilier Mostaganem ». Elle permet aussi de recevoir des avis clients. Elle doit être créée par SB Prom elle-même, car Google vérifie que la personne gère bien l'entreprise.

## 1. Créer la fiche (15 minutes)

1. Aller sur business.google.com avec le compte Google de l'entreprise (par exemple celui de sb.prom27comercial@gmail.com).
2. Nom de l'entreprise : **SB Prom**.
3. Catégorie principale : **Promoteur immobilier**. Catégorie secondaire possible : « Agence de vente de biens immobiliers ».
4. Adresse : celle du **bureau de vente de Kharrouba**, avec le repère placé exactement sur le bureau, sur le chantier des 7 Towers.
5. Zone desservie : Mostaganem et Oran.
6. Téléphone : 0662 67 06 06. Site web : l'adresse du site une fois en ligne.

## 2. Vérifier la fiche

Google propose un moyen de vérification : un appel, un SMS, un e-mail ou une courte vidéo du bureau et de l'enseigne. Suivre ses instructions. La fiche n'est visible qu'après vérification.

## 3. Compléter la fiche

- **Horaires** du bureau de vente, jours fériés compris.
- **Photos réelles** : façade de la Résidence El Amir, chantier des 7 Towers, bureau de vente, intérieurs finis. Pas d'anciens rendus 3D.
- **Description** : reprendre la présentation du site (promoteur de Mostaganem, Résidence Les 7 Towers, Résidence El Amir, Résidence Azur à Oran).
- **Bouton** : « Envoyer un message » ou lien WhatsApp.

## 4. Brancher la fiche sur le site

Une fois la fiche vérifiée, transmettre ces deux liens :

- **Lien de la fiche** (bouton « Partager » de la fiche) → variable `NEXT_PUBLIC_GOOGLE_BUSINESS_URL`
- **Lien « Demander des avis »** (dans le tableau de bord de la fiche) → variable `NEXT_PUBLIC_GOOGLE_REVIEW_URL`

Le site affiche alors automatiquement un bouton « Donner votre avis sur Google » et relie la fiche dans les données lues par Google.

## 5. Obtenir des avis

- Envoyer le lien d'avis aux acquéreurs, en particulier à ceux de la première tranche du programme de 420 logements.
- Répondre à chaque avis, positif ou négatif, poliment et rapidement.
- Ne jamais acheter d'avis ni en écrire soi-même : Google les supprime et peut suspendre la fiche.

Pour afficher quelques avis sur le site, les reporter dans `site/src/content/reviews.ts`, avec l'accord de leurs auteurs.
