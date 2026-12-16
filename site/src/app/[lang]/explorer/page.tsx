import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { projects } from "@/content/projects";
import { Container, PageHeader } from "@/components/ui";
import { Explorer3DSlot } from "@/components/blocks";

/*
  ★ PAGE RÉSERVÉE À LA VISITE 3D (phase suivante, voir A-FAIRE.md).
  Aujourd'hui : présentation + alerte « Me prévenir ».
  Demain : explorateur Three.js par projet (tour → étage → logement), plans 2D,
  visite intérieure (GLB / 360° / Gaussian splats), vue réelle par étage.
*/

const copy = {
  title: { fr: "Visitez votre appartement avant qu'il soit construit", ar: "زوروا شقتكم قبل أن تُبنى", en: "Visit your apartment before it is built" },
  lead: {
    fr: "Nous préparons une visite 3D interactive de nos résidences. Elle s'ouvrira ici, projet par projet.",
    ar: "نحضّر زيارة تفاعلية ثلاثية الأبعاد لإقاماتنا. ستُفتح هنا، مشروعًا بمشروع.",
    en: "We are preparing an interactive 3D tour of our residences. It will open here, one residence at a time.",
  },
  byProject: { fr: "Par résidence", ar: "حسب الإقامة", en: "By residence" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/explorer">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/explorer", copy.title[lang], copy.lead[lang]);
}

export default async function ExplorerPage({ params }: PageProps<"/[lang]/explorer">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);
  return (
    <>
      <PageHeader title={t(copy.title, lang)} lead={t(copy.lead, lang)} />
      <Container className="grid gap-14 py-16 sm:py-24">
        <Explorer3DSlot lang={lang} />
        <section aria-labelledby="par-projet">
          <h2 id="par-projet" className="heading text-3xl text-marine">
            {t(copy.byProject, lang)}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {projects.map((p) => (
              <li key={p.slug} className="rounded-card bg-white p-6 ring-1 ring-beton-clair">
                <p className="heading text-xl text-marine">{t(p.name, lang)}</p>
                <p className="mt-1 text-sm text-beton">
                  {t(p.place, lang)}, {t(p.city, lang)}
                </p>
                <p className="mt-4 text-sm text-beton">{ui.explorer.soon}</p>
                <Link
                  href={`/${lang}/projets/${p.slug}#visite-3d`}
                  className="mt-5 block font-medium text-marine underline decoration-marine/30 decoration-1 underline-offset-6 hover:decoration-marine"
                >
                  {ui.cta.seeProject}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
