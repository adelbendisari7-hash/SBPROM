import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { delivered420, projects } from "@/content/projects";
import { ButtonLink, Container, PageHeader, Photo } from "@/components/ui";

/* TODO (A-FAIRE.md) : histoire, date de création, dirigeants, chiffres clés validés par SB Prom. */

const copy = {
  title: { fr: "SB Prom, promoteur à Mostaganem", ar: "SB Prom، مرقٍّ عقاري بمستغانم", en: "SB Prom, a property developer in Mostaganem" },
  lead: {
    fr: "Nous construisons des logements promotionnels sur la côte de Mostaganem, et désormais à Oran",
    ar: "ننجز مساكن ترقوية على ساحل مستغانم، والآن بوهران أيضًا",
    en: "We build new homes on the Mostaganem coast, and now in Oran",
  },
  commitTitle: { fr: "Nos engagements", ar: "التزاماتنا", en: "Our commitments" },
  commitments: [
    {
      t: { fr: "Une qualité fidèle à ce qui est présenté", ar: "جودة مطابقة لما يُعرض", en: "Quality that matches what we show" },
      b: {
        fr: "Nous tenons à livrer des résidences aussi soignées que leurs maquettes : finitions, équipements et parties communes.",
        ar: "نحرص على تسليم إقامات بنفس جودة مجسماتها: التشطيبات والتجهيزات والأجزاء المشتركة.",
        en: "We make a point of delivering residences as carefully finished as their models: finishes, fittings and common areas.",
      },
    },
    {
      t: { fr: "Un chantier visible", ar: "ورشة مرئية", en: "A site you can see" },
      b: {
        fr: "Nous publions l'avancement des travaux en photos, et notre bureau de vente est installé sur le chantier.",
        ar: "ننشر تقدم الأشغال بالصور، ومكتب البيع موجود في الورشة.",
        en: "We publish construction progress in photos, and our sales office is on the site itself.",
      },
    },
    {
      t: { fr: "Un accompagnement jusqu'aux clés", ar: "مرافقة حتى تسليم المفاتيح", en: "Support until you get your keys" },
      b: {
        fr: "De la réservation au crédit bancaire, puis à la remise des clés, un interlocuteur vous suit.",
        ar: "من الحجز إلى القرض البنكي ثم تسليم المفاتيح، يتابعكم محاور واحد.",
        en: "From reservation to bank loan to key handover, one contact person stays with you.",
      },
    },
  ],
  timelineTitle: { fr: "Nos résidences", ar: "إقاماتنا", en: "Our residences" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/a-propos">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/a-propos", copy.title[lang], copy.lead[lang]);
}

export default async function AboutPage({ params }: PageProps<"/[lang]/a-propos">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);
  return (
    <>
      <PageHeader title={t(copy.title, lang)} lead={t(copy.lead, lang)} />
      <Container className="grid gap-20 py-16 sm:py-24">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Photo k="elamir-093" alt={t(projects[1].gallery[0].alt, lang)} fill sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div>
            <h2 className="heading text-3xl text-marine">{t(delivered420.title, lang)}</h2>
            <p className="mt-5 text-lg text-encre-2">{t(delivered420.body, lang)}</p>
          </div>
        </section>

        <section aria-labelledby="engagements">
          <h2 id="engagements" className="heading text-3xl text-marine">
            {t(copy.commitTitle, lang)}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {copy.commitments.map((c) => (
              <li key={c.t.fr} className="border-t-2 border-marine pt-5">
                <p className="heading text-xl text-marine">{t(c.t, lang)}</p>
                <p className="mt-3 text-encre-2">{t(c.b, lang)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="residences">
          <h2 id="residences" className="heading text-3xl text-marine">
            {t(copy.timelineTitle, lang)}
          </h2>
          <ul className="mt-8 divide-y divide-beton-clair border-y border-beton-clair">
            {projects.map((p) => (
              <li key={p.slug} className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div>
                  <p className="font-medium text-marine">{t(p.name, lang)}</p>
                  <p className="text-sm text-beton">
                    {t(p.place, lang)}, {t(p.city, lang)}
                  </p>
                </div>
                <span className="text-sm text-encre-2">{ui.status[p.status]}</span>
              </li>
            ))}
          </ul>
          <ButtonLink href={`/${lang}/projets`} className="mt-8">
            {ui.cta.seeProjects}
          </ButtonLink>
        </section>
      </Container>
    </>
  );
}
