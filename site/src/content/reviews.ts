/*
  Avis clients. N'ajouter ici que des avis réels et vérifiables (Google, Facebook), avec l'accord
  de leur auteur pour l'affichage du nom. Liste vide : le bloc d'avis ne s'affiche pas.
  TODO (A-FAIRE.md) : créer la fiche Google Business Profile, puis reporter quelques avis réels.
*/

export type Review = {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** Langue du texte de l'avis (affiché tel quel). */
  lang: "fr" | "ar" | "en";
  date: string; // AAAA-MM
  source: "google" | "facebook";
};

export const reviews: Review[] = [];

export const googleBusiness = {
  /** Lien public de la fiche (ex. https://maps.app.goo.gl/…). */
  profileUrl: process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL ?? "",
  /** Lien « Écrire un avis » fourni par Google Business Profile. */
  reviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? "",
};
