import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, listSentence, t, type L, type Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { projects, delivered420 } from "@/content/projects";
import { progress } from "@/content/progress";
import { offices, telLink } from "@/content/company";
import { ButtonLink, Container, Photo, Section, StatusTag, WhatsAppButton } from "@/components/ui";
import { ContactForm, Explorer3DSlot, viewerItems } from "@/components/blocks";
import { PhotoGrid } from "@/components/PhotoViewer";
import { SevenBars } from "@/components/SevenBars";
import { Reviews } from "@/components/Reviews";
import { IconPhone, IconPin } from "@/components/Icons";

const copy = {
  metaTitle: {
    fr: "SB Prom, promotion immobilière à Mostaganem et Oran",
    ar: "SB Prom، الترقية العقارية بمستغانم ووهران",
    en: "SB Prom, property development in Mostaganem and Oran",
  },
  metaDesc: {
    fr: "Appartements F2 à F4 face à la mer à Kharrouba (Mostaganem) et à Médiouni (Oran). Résidence Les 7 Towers en construction, crédit bancaire bonifié, bureau de vente sur le chantier.",
    ar: "شقق من F2 إلى F4 مطلة على البحر بخروبة (مستغانم) وبالمديوني (وهران). إقامة \u20667 Towers\u2069 قيد الإنجاز، قرض بنكي مدعم، ومكتب بيع في الورشة.",
    en: "Two- to four-room sea-view apartments in Kharrouba (Mostaganem) and Médiouni (Oran). Les 7 Towers under construction, subsidised bank loans, sales office on site.",
  },
  h1: { fr: "Votre appartement face à la mer, à Mostaganem", ar: "شقتكم المطلة على البحر في مستغانم", en: "Your sea-view apartment in Mostaganem" },
  lead: {
    fr: "SB Prom construit à Kharrouba, sur la côte de Mostaganem, et lance la Résidence Azur à Oran. Appartements du F2 au F4, crédit bancaire bonifié et bureau de vente sur le chantier.",
    ar: "تبني SB Prom بخروبة على ساحل مستغانم، وتطلق إقامة أزور بوهران. شقق من F2 إلى F4، قرض بنكي بنسبة مدعمة، ومكتب بيع في الورشة.",
    en: "SB Prom builds in Kharrouba, on the Mostaganem coast, and is launching Résidence Azur in Oran. Apartments from F2 to F4, subsidised bank loans and a sales office on site.",
  },
  heroCaption: { fr: "Chantier des 7 Towers à Kharrouba, photo réelle", ar: "ورشة \u20667 Towers\u2069 بخروبة، صورة حقيقية", en: "The 7 Towers site in Kharrouba, real photo" },
  projectsTitle: { fr: "Nos résidences", ar: "إقاماتنا", en: "Our residences" },
  progressTitle: { fr: "Le chantier des 7 Towers avance", ar: "أشغال \u20667 Towers\u2069 تتقدم", en: "The 7 Towers are rising" },
  progressLead: {
    fr: "Nous publions les photos du chantier à chaque étape. Voici les dernières.",
    ar: "ننشر صور الورشة في كل مرحلة. هذه آخرها.",
    en: "We publish site photos at every stage. Here are the latest.",
  },
  financeTitle: { fr: "Deux façons de payer votre logement", ar: "طريقتان لدفع ثمن مسكنكم", en: "Two ways to pay for your home" },
  finance: [
    {
      title: { fr: "Apport et crédit bancaire", ar: "مساهمة وقرض بنكي", en: "Down payment and bank loan" },
      body: {
        fr: "Vous réservez avec 50 % du prix. Le reste est financé par un crédit bancaire, à taux bonifié de 1 % pour les salariés et les commerçants éligibles.",
        ar: "تحجزون بدفع 50% من السعر، ويُموَّل الباقي بقرض بنكي بنسبة مدعمة 1% للموظفين والتجار المؤهلين.",
        en: "You reserve with 50% of the price. The rest is financed by a bank loan, at a subsidised 1% rate for eligible employees and traders.",
      },
    },
    {
      title: { fr: "Paiement en quatre versements", ar: "الدفع على أربع دفعات", en: "Four instalments" },
      body: {
        fr: "Vous réglez votre logement en quatre versements échelonnés. Le calendrier exact vous est remis au bureau de vente.",
        ar: "تسددون ثمن مسكنكم على أربع دفعات. يُسلَّم لكم الجدول الدقيق في مكتب البيع.",
        en: "You pay for your home in four staged instalments. The exact schedule is given to you at the sales office.",
      },
    },
  ],
  financeNote: {
    fr: "Modalités publiées pour la Résidence El Amir. Demandez-nous celles de la résidence qui vous intéresse.",
    ar: "طرق الدفع المعلنة لإقامة الأمير. اسألونا عن طرق الدفع الخاصة بالإقامة التي تهمكم.",
    en: "Terms published for Résidence El Amir. Ask us for the terms of the residence you are interested in.",
  },
  deliveredTitle: { fr: "Nous livrons ce que nous annonçons", ar: "نسلّم ما نعلن عنه", en: "We deliver what we announce" },
  deliveredBody2: {
    fr: "La Résidence El Amir est habitée aujourd'hui : le tramway passe au pied de l'immeuble, les locaux commerciaux ouvrent sur la mer.",
    ar: "إقامة الأمير مأهولة اليوم: الترامواي يمر أمام العمارة، والمحلات التجارية تطل على البحر.",
    en: "Résidence El Amir is lived in today: the tram stops at the foot of the building, and the shops open onto the sea.",
  },
  contactTitle: { fr: "Parlons de votre projet", ar: "لنتحدث عن مشروعكم", en: "Let's talk about your plans" },
  contactLead: {
    fr: "Écrivez-nous ou appelez : nous vous donnons les disponibilités et les prix du jour, et nous organisons votre visite.",
    ar: "راسلونا أو اتصلوا بنا: نقدم لكم الشقق المتوفرة وأسعار اليوم، وننظم زيارتكم.",
    en: "Write or call us: we give you today's availability and prices, and arrange your visit.",
  },
} satisfies Record<string, L | unknown>;

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/", copy.metaTitle[lang], copy.metaDesc[lang]);
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang: l } = await params;
  if (!isLocale(l)) notFound();
  const lang: Locale = l;
  const ui = getUi(lang);
  const [towers, elAmir, azur] = projects;
  const latest = progress[0];

  return (
    <>
      {/* ───── Hero ───── */}
      <section className="relative overflow-hidden bg-white">
        <Container className="grid items-center gap-10 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-16">
          <div className="pb-16 lg:pb-28">
            <h1 className="display text-[2.5rem] text-marine sm:text-6xl xl:text-[4.25rem]">{t(copy.h1, lang)}</h1>
            <p className="mt-6 max-w-xl text-lg text-encre-2 sm:text-xl">{t(copy.lead, lang)}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message={ui.waMessage.general} label={ui.cta.whatsapp} />
              <ButtonLink href={`/${lang}/projets`}>{ui.cta.seeProjects}</ButtonLink>
            </div>
          </div>

          <figure className="relative">
            <div className="unveil relative aspect-[4/5] overflow-hidden sm:aspect-[4/3] lg:aspect-[5/6] lg:max-h-[78vh]">
              <Photo k="progress-052" alt={t(towers.coverAlt!, lang)} fill priority sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <figcaption className="absolute bottom-0 start-0 bg-marine px-4 py-2.5 text-sm text-white">
              {t(copy.heroCaption, lang)}
            </figcaption>
          </figure>
        </Container>
        {/* Ligne d'horizon et sept tours */}
        <div className="relative border-t border-marine/15">
          <Container className="relative h-0">
            <SevenBars animate className="absolute bottom-0 start-5 h-16 w-auto lg:start-8" />
          </Container>
        </div>
      </section>

      {/* ───── Projets ───── */}
      <Section labelledBy="projets-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="projets-title" className="display text-4xl text-marine sm:text-5xl">
            {t(copy.projectsTitle, lang)}
          </h2>
          <ButtonLink href={`/${lang}/projets`}>{ui.cta.seeProjects}</ButtonLink>
        </div>

        {/* 7 Towers en vedette */}
        <article className="card-press relative mt-12 grid overflow-hidden rounded-card bg-white ring-1 ring-beton-clair lg:grid-cols-[1.3fr_1fr]">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[28rem]">
            <Photo k="progress-053" alt={t(towers.coverAlt!, lang)} fill sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
            <div>
              <StatusTag status={towers.status} label={ui.status[towers.status]} />
              <h3 className="heading mt-5 text-3xl text-marine sm:text-4xl">{t(towers.name, lang)}</h3>
              <p className="mt-2 flex items-center gap-1.5 text-beton">
                <IconPin className="h-4.5 w-4.5" />
                {t(towers.place, lang)}, {t(towers.city, lang)}
              </p>
              <p className="mt-5 text-encre-2">{t(towers.summary, lang)}</p>
              <p className="mt-4 text-sm text-beton">{listSentence(towers.amenities, lang)}</p>
            </div>
            <ButtonLink href={`/${lang}/projets/${towers.slug}`} variant="marine" className="self-start card-link after:absolute after:inset-0 after:content-['']">
              {ui.cta.seeProject}
            </ButtonLink>
          </div>
        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <article className="card-press relative flex flex-col overflow-hidden rounded-card bg-white ring-1 ring-beton-clair">
            <div className="relative aspect-[16/10]">
              <Photo k="elamir-093" alt={t(elAmir.gallery[0].alt, lang)} fill sizes="(min-width: 768px) 45vw, 100vw" />
            </div>
            <div className="flex flex-1 flex-col gap-5 p-7">
              <StatusTag status={elAmir.status} label={ui.status[elAmir.status]} />
              <div>
                <h3 className="heading text-2xl text-marine">{t(elAmir.name, lang)}</h3>
                <p className="mt-3 text-encre-2">{t(elAmir.summary, lang)}</p>
              </div>
              <p className="text-sm text-beton" dir="ltr">
                F3 111 m², F4 134 m²
              </p>
              <Link href={`/${lang}/projets/${elAmir.slug}`} className="card-link after:absolute after:inset-0 after:content-[''] mt-auto font-medium text-marine underline decoration-marine/30 decoration-1 underline-offset-6 hover:decoration-marine">
                {ui.cta.seeProject}
              </Link>
            </div>
          </article>

          <article className="card-press relative flex flex-col overflow-hidden rounded-card bg-marine text-white">
            <div className="flex flex-col gap-10 p-7">
              <span className="text-sm text-white/60">
                {t(azur.place, lang)}, {t(azur.city, lang)}
              </span>
              <dl className="divide-y divide-white/12 border-y border-white/12">
                {azur.typologies!.map((ty) => (
                  <div key={ty.code} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-2xl" style={{ fontStretch: "118%" }}>
                      {ty.code}
                    </dt>
                    <dd className="text-white/80 tabular-nums">{t(ty.area, lang)}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-1 flex-col gap-5 px-7 pb-7">
              <StatusTag status={azur.status} label={ui.status[azur.status]} light />
              <div>
                <h3 className="heading text-2xl">{t(azur.name, lang)}</h3>
                <p className="mt-3 text-white/80">{t(azur.summary, lang)}</p>
              </div>
              <Link href={`/${lang}/projets/${azur.slug}`} className="card-link after:absolute after:inset-0 after:content-[''] mt-auto font-medium underline decoration-white/40 decoration-1 underline-offset-6 hover:decoration-white">
                {ui.cta.seeProject}
              </Link>
            </div>
          </article>
        </div>
      </Section>

      {/* ───── Avancement ───── */}
      <section aria-labelledby="avancement-title" className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-sm text-beton">{latest.date ? t(latest.date, lang) : null}</p>
              <h2 id="avancement-title" className="display mt-2 text-4xl text-marine sm:text-5xl">
                {t(copy.progressTitle, lang)}
              </h2>
              <p className="mt-4 max-w-2xl text-encre-2">
                {t(copy.progressLead, lang)} {t(latest.body, lang)}
              </p>
            </div>
            <ButtonLink href={`/${lang}/avancement`}>{ui.cta.seeProgress}</ButtonLink>
          </div>
          <PhotoGrid
            items={viewerItems(latest.photos, lang)}
            labels={ui.lightbox}
            className="mt-10 grid auto-rows-[10rem] grid-cols-2 gap-2 sm:auto-rows-[14rem] lg:grid-cols-4"
            itemClassNames={["col-span-2 row-span-2 h-full", "col-span-2 h-full", "h-full", "h-full"]}
            sizes={["(min-width: 1024px) 50vw, 100vw", "(min-width: 1024px) 50vw, 100vw"]}
            defaultSizes="(min-width: 1024px) 25vw, 50vw"
          />
        </Container>
      </section>

      {/* ───── Financement ───── */}
      <Section labelledBy="financement-title">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 id="financement-title" className="display text-4xl text-marine sm:text-5xl">
              {t(copy.financeTitle, lang)}
            </h2>
            <p className="mt-5 max-w-md text-encre-2">{t(copy.financeNote, lang)}</p>
            <ButtonLink href={`/${lang}/financement`} variant="marine" className="mt-8">
              {ui.cta.simulate}
            </ButtonLink>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-card bg-beton-clair sm:grid-cols-2">
            {copy.finance.map((f, i) => (
              <li key={i} className="bg-white p-7 sm:p-9">
                <h3 className="heading text-2xl text-marine">{t(f.title, lang)}</h3>
                <p className="mt-3 text-encre-2">{t(f.body, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ───── Emplacement 3D réservé ───── */}
      <Container className="pb-16 sm:pb-24">
        <Explorer3DSlot lang={lang} compact />
      </Container>

      {/* ───── Preuve de livraison ───── */}
      <section aria-labelledby="livre-title" className="bg-white py-16 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-5 gap-2">
            <div className="relative col-span-3 aspect-[3/4] overflow-hidden">
              <Photo k="elamir-112" alt={t(elAmir.coverAlt!, lang)} fill sizes="(min-width: 1024px) 30vw, 60vw" />
            </div>
            <div className="relative col-span-2 mt-16 aspect-[3/4] overflow-hidden">
              <Photo k={delivered420.photo} alt={t(delivered420.photoAlt, lang)} fill sizes="(min-width: 1024px) 20vw, 40vw" />
            </div>
          </div>
          <div>
            <h2 id="livre-title" className="display text-4xl text-marine sm:text-5xl">
              {t(copy.deliveredTitle, lang)}
            </h2>
            <p className="mt-6 text-lg text-encre-2">{t(delivered420.body, lang)}</p>
            <p className="mt-4 text-encre-2">{t(copy.deliveredBody2, lang)}</p>
            <ButtonLink href={`/${lang}/a-propos`} className="mt-8">
              {ui.nav.about}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ───── Avis réels (affichés seulement s'il y en a) ───── */}
      <Reviews lang={lang} />

      {/* ───── Contact ───── */}
      <Section labelledBy="contact-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="contact-title" className="display text-4xl text-marine sm:text-5xl">
              {t(copy.contactTitle, lang)}
            </h2>
            <p className="mt-5 text-encre-2">{t(copy.contactLead, lang)}</p>
            <ul className="mt-8 grid gap-6">
              {offices.map((o) => (
                <li key={o.id}>
                  <p className="font-medium text-marine">{t(o.name, lang)}</p>
                  <p className="mt-1 text-sm text-beton">{t(o.address, lang)}</p>
                  <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                    {o.phones.map((p) => (
                      <a key={p.intl} href={telLink(p)} className="inline-flex items-center gap-1.5 font-medium text-marine hover:underline underline-offset-4" dir="ltr">
                        <IconPhone className="h-4.5 w-4.5" />
                        {p.display}
                      </a>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-card bg-white p-6 ring-1 ring-beton-clair sm:p-9">
            <ContactForm lang={lang} />
          </div>
        </div>
      </Section>
    </>
  );
}
