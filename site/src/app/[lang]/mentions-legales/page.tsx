import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { company, phones } from "@/content/company";
import { Container, PageHeader } from "@/components/ui";

/* TODO (A-FAIRE.md) : compléter les champs [À compléter] avec les informations légales de SB Prom. */
const MISSING = { fr: "[À compléter]", ar: "[يُستكمل لاحقًا]", en: "[To be completed]" };

const copy = {
  title: { fr: "Mentions légales", ar: "الإشعار القانوني", en: "Legal notice" },
  rows: [
    { k: { fr: "Éditeur du site", ar: "ناشر الموقع", en: "Site publisher" }, v: { fr: company.legalName, ar: company.legalName, en: company.legalName } },
    { k: { fr: "Forme juridique", ar: "الشكل القانوني", en: "Legal form" }, v: MISSING },
    { k: { fr: "Registre du commerce (RC)", ar: "السجل التجاري", en: "Trade register (RC)" }, v: MISSING },
    { k: { fr: "NIF", ar: "رقم التعريف الجبائي", en: "Tax ID (NIF)" }, v: MISSING },
    { k: { fr: "Agrément de promoteur immobilier", ar: "اعتماد المرقي العقاري", en: "Property developer licence" }, v: MISSING },
    { k: { fr: "Siège", ar: "المقر", en: "Head office" }, v: { fr: "Mostaganem 27000, Algérie", ar: "مستغانم 27000، الجزائر", en: "Mostaganem 27000, Algeria" } },
    { k: { fr: "Téléphone", ar: "الهاتف", en: "Phone" }, v: { fr: phones.main.display, ar: phones.main.display, en: phones.main.display } },
    { k: { fr: "E-mail", ar: "البريد الإلكتروني", en: "Email" }, v: { fr: company.email, ar: company.email, en: company.email } },
    { k: { fr: "Hébergement", ar: "الاستضافة", en: "Hosting" }, v: MISSING },
  ],
  photos: {
    fr: "Les photos publiées sur ce site sont la propriété de SB Prom. Les illustrations des projets en cours sont indicatives et peuvent évoluer.",
    ar: "الصور المنشورة على هذا الموقع ملك لـ SB Prom. الرسوم التوضيحية للمشاريع الجارية إرشادية وقابلة للتغيير.",
    en: "Photos published on this site belong to SB Prom. Illustrations of ongoing projects are indicative and may change.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/mentions-legales">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { ...pageMeta(lang, "/mentions-legales", copy.title[lang], copy.title[lang]), robots: { index: false } };
}

export default async function LegalPage({ params }: PageProps<"/[lang]/mentions-legales">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <>
      <PageHeader title={t(copy.title, lang)} />
      <Container className="py-16">
        <dl className="max-w-3xl divide-y divide-beton-clair border-y border-beton-clair">
          {copy.rows.map((r) => (
            <div key={r.k.fr} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr]">
              <dt className="text-beton">{t(r.k, lang)}</dt>
              <dd className="font-medium">{t(r.v, lang)}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-3xl text-encre-2">{t(copy.photos, lang)}</p>
      </Container>
    </>
  );
}
