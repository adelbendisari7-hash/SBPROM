import Link from "next/link";
import { notFound } from "next/navigation";
import { formatNumber, isLocale, listSentence, siteUrl, t, type Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { getProject, projects } from "@/content/projects";
import { photos } from "@/content/photos";
import { progress } from "@/content/progress";
import { getUnits } from "@/content/units-data";
import { mapsLink, telLink } from "@/content/company";
import { ButtonLink, Container, Photo, StatusTag, TypologyPanel, WhatsAppButton } from "@/components/ui";
import { ContactForm, Explorer3DSlot, JsonLd, MapEmbed, viewerItems } from "@/components/blocks";
import { PhotoGrid } from "@/components/PhotoViewer";
import { AvailabilityGrid } from "@/components/AvailabilityGrid";
import { IconCheck, IconPhone, IconPin } from "@/components/Icons";

// Pages pré-générées (generateStaticParams) : on accepte un chargement bloquant au clic
// plutôt qu'un squelette en streaming, le contenu étant statique.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projets/[slug]">) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(lang) || !p) return {};
  return pageMeta(
    lang,
    `/projets/${slug}`,
    {
      fr: `${t(p.name, lang)}, appartements à ${t(p.place, lang)} (${t(p.city, lang)})`,
      ar: `${t(p.name, lang)}، شقق في ${t(p.place, lang)} (${t(p.city, lang)})`,
      en: `${t(p.name, lang)}, apartments in ${t(p.place, lang)} (${t(p.city, lang)})`,
    }[lang],
    `${t(p.summary, lang)}. ${t(p.intro[0], lang)}`.slice(0, 300),
  );
}

const copy = {
  modalities: {
    fr: [
      "Réservation avec un versement de 50 % du prix du logement.",
      "Le reste par crédit bancaire, avec un taux bonifié de 1 % pour les salariés et les commerçants éligibles.",
      "Ou paiement en quatre versements échelonnés.",
    ],
    ar: [
      "الحجز بدفع 50% من سعر الشقة.",
      "الباقي عبر قرض بنكي بنسبة أرباح مدعمة 1% للموظفين والتجار المؤهلين.",
      "أو الدفع على أربع دفعات.",
    ],
    en: [
      "Reservation with a payment of 50% of the price.",
      "The rest by bank loan, at a subsidised 1% rate for eligible employees and traders.",
      "Or payment in four instalments.",
    ],
  },
  modalitiesNote: {
    fr: "Modalités publiées par SB Prom. Confirmez-les au bureau de vente avant toute réservation.",
    ar: "طرق دفع أعلنتها SB Prom. تأكدوا منها في مكتب البيع قبل أي حجز.",
    en: "Terms published by SB Prom. Please confirm them at the sales office before reserving.",
  },
  progressTeaser: {
    fr: "Suivez le chantier étape par étape, en photos.",
    ar: "تابعوا الورشة مرحلة بمرحلة بالصور.",
    en: "Follow the site step by step, in photos.",
  },
  contactTitle: { fr: "Recevoir les disponibilités et les prix", ar: "احصلوا على الشقق المتوفرة والأسعار", en: "Get availability and prices" },
  shopsUnit: { fr: "m²", ar: "م²", en: "m²" },
};

export default async function ProjectPage({ params }: PageProps<"/[lang]/projets/[slug]">) {
  const { lang: l, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(l) || !p) notFound();
  const lang: Locale = l;
  const ui = getUi(lang);
  const name = t(p.name, lang);
  const lastStep = p.hasProgress ? progress.find((s) => s.project === p.slug) : undefined;

  const ld = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name,
    description: t(p.summary, lang),
    url: `${siteUrl}/${lang}/projets/${p.slug}`,
    address: { "@type": "PostalAddress", addressLocality: t(p.city, lang), addressRegion: t(p.place, lang), addressCountry: "DZ" },
    ...(p.cover ? { image: `${siteUrl}${photos[p.cover].src}` } : {}),
    amenityFeature: p.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: t(a, lang), value: true })),
  };

  return (
    <>
      <JsonLd data={ld} />

      {/* ───── En-tête projet ───── */}
      <section className="bg-white">
        <Container className="grid gap-10 py-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:py-14">
          <div className="flex flex-col justify-center">
            <nav aria-label="Fil d'Ariane" className="text-sm text-beton">
              <Link href={`/${lang}/projets`} className="hover:text-marine">
                {ui.nav.projects}
              </Link>
              <span aria-hidden className="mx-2">/</span>
              <span>{name}</span>
            </nav>
            <div className="mt-6">
              <StatusTag status={p.status} label={ui.status[p.status]} />
            </div>
            <h1 className="display mt-5 text-4xl text-marine sm:text-6xl">{name}</h1>
            <p className="mt-3 flex items-center gap-1.5 text-lg text-beton">
              <IconPin className="h-4.5 w-4.5" />
              {t(p.place, lang)}, {t(p.city, lang)}
            </p>
            <p className="mt-6 max-w-xl text-lg text-encre-2">{t(p.summary, lang)}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message={ui.waMessage.project(name)} label={ui.cta.whatsapp} />
              <a
                href={telLink(p.phones[0])}
                className="press inline-flex items-center justify-center gap-2 rounded-btn border border-marine/30 px-5 py-3.5 font-medium text-marine hover:border-marine"
              >
                <IconPhone />
                <span dir="ltr">{p.phones[0].display}</span>
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-marine lg:aspect-auto lg:min-h-[32rem]">
            {p.cover ? (
              <>
                <Photo k={p.cover} alt={t(p.coverAlt!, lang)} fill priority sizes="(min-width: 1024px) 55vw, 100vw" />
                <span className="absolute bottom-0 start-0 bg-marine px-3 py-2 text-sm text-white">{ui.common.photoCaptionReal}</span>
              </>
            ) : (
              <TypologyPanel
                className="absolute inset-0"
                place={t(p.facts[1].value, lang)}
                rows={(p.typologies ?? []).map((ty) => ({ code: ty.code, area: t(ty.area, lang) }))}
              />
            )}
          </div>
        </Container>
        <Container>
          <dl className="grid grid-cols-2 gap-px overflow-hidden border-t border-beton-clair lg:grid-cols-4">
            {p.facts.map((f) => (
              <div key={f.label.fr} className="py-6 pe-4">
                <dt className="text-sm text-beton">{t(f.label, lang)}</dt>
                <dd className="mt-1 font-medium text-marine">{t(f.value, lang)}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container className="grid gap-20 py-16 sm:py-24">
        {/* Présentation */}
        <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="heading text-3xl text-marine">{ui.common.facts}</h2>
          <div className="prose-sb max-w-2xl text-lg text-encre-2">
            {p.intro.map((para, i) => (
              <p key={i}>{t(para, lang)}</p>
            ))}
          </div>
        </section>

        {/* Typologies */}
        <section aria-labelledby="typo" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 id="typo" className="heading text-3xl text-marine">
            {ui.common.typologies}
          </h2>
          {p.typologies ? (
            <ul
              className={`grid gap-px overflow-hidden rounded-card bg-beton-clair ${
                p.typologies.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
              }`}
            >
              {p.typologies.map((ty) => (
                <li key={ty.code} className="bg-white p-6">
                  <span className="block text-4xl font-medium text-marine" style={{ fontStretch: "118%" }}>
                    {ty.code}
                  </span>
                  <span className="mt-1 block text-sm text-beton">{ui.common.rooms(ty.rooms)}</span>
                  <span className="mt-4 block text-lg font-medium" dir={lang === "ar" ? "rtl" : "ltr"}>
                    {t(ty.area, lang)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-card bg-white p-6 text-encre-2 ring-1 ring-beton-clair">{ui.common.sizesOnRequest}</p>
          )}
        </section>

        {/* ★ Emplacement réservé : visite 3D et plans de ce projet */}
        <Explorer3DSlot lang={lang} project={p.slug} />

        {/* Disponibilités */}
        <section aria-labelledby="dispo" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 id="dispo" className="heading text-3xl text-marine">
            {ui.grid.title}
          </h2>
          <AvailabilityGrid
            units={await getUnits(p.slug)}
            s={ui.grid}
            emptyAction={<WhatsAppButton message={ui.waMessage.project(name)} label={ui.cta.whatsapp} />}
          />
        </section>

        {/* Locaux commerciaux */}
        {p.shops ? (
          <section aria-labelledby="locaux" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 id="locaux" className="heading text-3xl text-marine">
              {ui.common.shops}
            </h2>
            <div>
              <p className="max-w-2xl text-encre-2">{t(p.shops.note, lang)}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.shops.areas.map((a) => (
                  <li key={a} className="rounded-card bg-white px-4 py-2.5 font-medium text-marine ring-1 ring-beton-clair" dir="ltr">
                    {formatNumber(a, lang)} {t(copy.shopsUnit, lang)}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* Prestations */}
        <section aria-labelledby="presta" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 id="presta" className="heading text-3xl text-marine">
            {ui.common.amenities}
          </h2>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {p.amenities.map((a) => (
              <li key={a.fr} className="flex gap-3 border-b border-beton-clair pb-4">
                <IconCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-beton" />
                <span>{t(a, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Modalités */}
        {p.payment ? (
          <section aria-labelledby="paiement" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 id="paiement" className="heading text-3xl text-marine">
              {ui.common.payment}
            </h2>
            <div>
              <ol className="grid gap-3">
                {copy.modalities[lang].map((m, i) => (
                  <li key={i} className="flex gap-4 rounded-card bg-white p-5 ring-1 ring-beton-clair">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-marine text-sm font-medium text-white">
                      {i + 1}
                    </span>
                    <span className="pt-1">{m}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm text-beton">{t(copy.modalitiesNote, lang)}</p>
              <ButtonLink href={`/${lang}/financement`} className="mt-6">
                {ui.cta.simulate}
              </ButtonLink>
            </div>
          </section>
        ) : null}

        {/* Localisation */}
        <section aria-labelledby="loc" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="loc" className="heading text-3xl text-marine">
              {ui.common.location}
            </h2>
            {p.nearby ? (
              <>
                <p className="mt-6 text-sm text-beton">{ui.common.nearby}</p>
                <p className="mt-2 text-encre-2">{listSentence(p.nearby, lang)}</p>
              </>
            ) : null}
            <a
              href={mapsLink(p.mapQuery)}
              rel="noopener"
              className="mt-6 inline-flex items-center gap-2 font-medium text-marine underline decoration-marine/30 decoration-1 underline-offset-6 hover:decoration-marine"
            >
              <IconPin className="h-4.5 w-4.5" />
              {ui.cta.directions}
            </a>
          </div>
          {p.mapBbox ? <MapEmbed bbox={p.mapBbox} title={ui.common.mapTitle(`${t(p.place, lang)}, ${t(p.city, lang)}`)} /> : null}
        </section>

        {/* Avancement */}
        {lastStep ? (
          <section aria-labelledby="chantier" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 id="chantier" className="heading text-3xl text-marine">
                {ui.nav.progress}
              </h2>
              {lastStep.date ? <p className="mt-2 text-sm text-beton">{t(lastStep.date, lang)}</p> : null}
              <p className="mt-4 text-encre-2">
                {t(lastStep.body, lang)} {t(copy.progressTeaser, lang)}
              </p>
              <ButtonLink href={`/${lang}/avancement`} className="mt-6">
                {ui.cta.seeProgress}
              </ButtonLink>
            </div>
            <PhotoGrid
              items={viewerItems(lastStep.photos.slice(0, 4), lang)}
              labels={ui.lightbox}
              className="grid grid-cols-2 gap-2"
              defaultSizes="(min-width: 1024px) 30vw, 50vw"
            />
          </section>
        ) : null}

        {/* Galerie */}
        <section aria-labelledby="galerie">
          <h2 id="galerie" className="heading text-3xl text-marine">
            {ui.common.gallery}
          </h2>
          {p.gallery.length ? (
            <PhotoGrid
              items={viewerItems(p.gallery, lang)}
              labels={ui.lightbox}
              className="mt-8 grid grid-cols-2 gap-2 lg:grid-cols-3"
              captions
            />
          ) : (
            <p className="mt-6 rounded-card border border-dashed border-marine/30 bg-white p-8 text-encre-2">{ui.common.noPhotosYet}</p>
          )}
        </section>

        {/* Contact */}
        <section aria-labelledby="contact-projet" className="grid gap-10 rounded-card bg-white p-6 ring-1 ring-beton-clair sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="contact-projet" className="heading text-3xl text-marine">
              {t(copy.contactTitle, lang)}
            </h2>
            <p className="mt-4 text-sm font-medium text-encre-2">{ui.common.phones}</p>
            <ul className="mt-2 grid gap-2">
              {p.phones.map((ph) => (
                <li key={ph.intl}>
                  <a href={telLink(ph)} className="inline-flex items-center gap-2 text-lg font-medium text-marine hover:underline underline-offset-4" dir="ltr">
                    <IconPhone className="h-4.5 w-4.5" />
                    {ph.display}
                  </a>
                </li>
              ))}
            </ul>
            <ButtonLink href={`/${lang}/rendez-vous${p.slug === "azur" ? "?type=oran" : ""}`} className="mt-6">
              {ui.booking.cta}
            </ButtonLink>
          </div>
          <ContactForm lang={lang} project={p.slug} showTitle={false} />
        </section>
      </Container>
    </>
  );
}
