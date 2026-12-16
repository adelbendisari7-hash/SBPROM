import { getUi } from "@/i18n/ui";
import type { Locale } from "@/i18n/config";
import { AnalyticsClient } from "./AnalyticsClient";

/*
  Mesure d'audience avec consentement préalable.
  Renseigner NEXT_PUBLIC_GA_ID (GA4, « G-… ») et/ou NEXT_PUBLIC_META_PIXEL_ID.
  Sans identifiant : aucun script tiers, aucun bandeau ; seuls les UTM sont mémorisés pour les demandes.
*/
export function Analytics({ lang }: { lang: Locale }) {
  return (
    <AnalyticsClient
      gaId={process.env.NEXT_PUBLIC_GA_ID ?? ""}
      pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID ?? ""}
      s={getUi(lang).consent}
      privacyHref={`/${lang}/confidentialite`}
    />
  );
}
