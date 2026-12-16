import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { company } from "@/content/company";
import { getUi } from "@/i18n/ui";
import { ConsentReset } from "@/components/AnalyticsClient";
import { Container, PageHeader } from "@/components/ui";

/*
  TODO (A-FAIRE.md) : mettre à jour cette page quand les demandes seront enregistrées
  (Supabase/e-mail) et quand GA4 / Meta Pixel seront activés. Faire relire au regard
  de la loi algérienne n° 18-07 sur la protection des données personnelles.
*/

const copy = {
  title: { fr: "Confidentialité", ar: "الخصوصية", en: "Privacy" },
  sections: [
    {
      h: { fr: "Vos demandes", ar: "طلباتكم", en: "Your enquiries" },
      p: {
        fr: "Quand vous envoyez un formulaire, votre nom, votre téléphone et votre message nous sont transmis et enregistrés pour vous répondre et suivre votre demande. Ils ne sont ni vendus ni partagés. Le message s'ouvre aussi dans WhatsApp ou votre messagerie.",
        ar: "عند إرسال نموذج، يُرسل إلينا اسمكم ورقم هاتفكم ورسالتكم ويُحفظ للرد عليكم ومتابعة طلبكم. لا تُباع هذه المعطيات ولا تُشارك. كما تُفتح الرسالة في واتساب أو بريدكم الإلكتروني.",
        en: "When you send a form, your name, phone number and message are sent to us and stored so we can reply and follow up. They are never sold or shared. The message also opens in WhatsApp or your email app.",
      },
    },
    {
      h: { fr: "Mesure d'audience", ar: "قياس الجمهور", en: "Audience measurement" },
      p: {
        fr: "Avec votre accord seulement, nous mesurons la fréquentation du site (Google Analytics) et l'efficacité de nos annonces (Meta). Refuser ne change rien à l'utilisation du site.",
        ar: "بموافقتكم فقط، نقيس عدد زوار الموقع (Google Analytics) وفعالية إعلاناتنا (Meta). الرفض لا يغير شيئًا في استعمال الموقع.",
        en: "Only with your agreement, we measure site visits (Google Analytics) and how well our ads work (Meta). Declining changes nothing about using the site.",
      },
    },
    {
      h: { fr: "Cartes", ar: "الخرائط", en: "Maps" },
      p: {
        fr: "Les cartes sont fournies par OpenStreetMap. Elles se chargent depuis leurs serveurs lorsque vous consultez une page de projet.",
        ar: "توفر OpenStreetMap الخرائط، وتُحمَّل من خوادمها عند تصفح صفحة مشروع.",
        en: "Maps are provided by OpenStreetMap. They load from its servers when you view a residence page.",
      },
    },
    {
      h: { fr: "Vos droits", ar: "حقوقكم", en: "Your rights" },
      p: {
        fr: `Pour consulter, corriger ou supprimer les informations que vous nous avez transmises, écrivez à ${company.email}.`,
        ar: `للاطلاع على المعلومات التي أرسلتموها لنا أو تصحيحها أو حذفها، راسلونا على ${company.email}.`,
        en: `To see, correct or delete the information you sent us, write to ${company.email}.`,
      },
    },
  ],
};

export async function generateMetadata({ params }: PageProps<"/[lang]/confidentialite">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { ...pageMeta(lang, "/confidentialite", copy.title[lang], copy.title[lang]), robots: { index: false } };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/confidentialite">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <>
      <PageHeader title={t(copy.title, lang)} />
      <Container className="grid max-w-3xl gap-10 py-16">
        {copy.sections.map((s) => (
          <section key={s.h.fr}>
            <h2 className="heading text-2xl text-marine">{t(s.h, lang)}</h2>
            <p className="mt-3 text-encre-2">{t(s.p, lang)}</p>
            {s.h.fr === "Mesure d'audience" ? <ConsentReset label={getUi(lang).consent.reset} /> : null}
          </section>
        ))}
      </Container>
    </>
  );
}
