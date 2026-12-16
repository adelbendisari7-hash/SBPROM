import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { faq } from "@/content/faq";
import { ButtonLink, Container, PageHeader, WhatsAppButton } from "@/components/ui";
import { JsonLd } from "@/components/blocks";

const copy = {
  title: { fr: "Vos questions", ar: "أسئلتكم", en: "Your questions" },
  lead: {
    fr: "Réservation, crédit, vente sur plan, visite du chantier : les réponses aux questions qu'on nous pose le plus",
    ar: "الحجز، القرض، البيع على التصاميم، زيارة الورشة: أجوبة الأسئلة الأكثر طرحًا",
    en: "Reservation, loans, off-plan sales, site visits: answers to the questions we hear most",
  },
  more: { fr: "Votre question n'est pas dans la liste ?", ar: "سؤالكم غير موجود في القائمة؟", en: "Can't find your question?" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/faq", copy.title[lang], copy.lead[lang]);
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: t(f.q, lang),
      acceptedAnswer: { "@type": "Answer", text: t(f.a, lang) },
    })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <PageHeader title={t(copy.title, lang)} lead={t(copy.lead, lang)} />
      <Container className="py-16 sm:py-24">
        <div className="max-w-3xl divide-y divide-beton-clair border-y border-beton-clair">
          {faq.map((f) => (
            <details key={f.q.fr} className="faq-item group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-lg font-medium text-marine">
                {t(f.q, lang)}
                <span
                  aria-hidden
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-marine/25 text-xl leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-encre-2">{t(f.a, lang)}</p>
            </details>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <p className="heading text-xl text-marine">{t(copy.more, lang)}</p>
          <WhatsAppButton message={ui.waMessage.general} label={ui.cta.whatsapp} />
          <ButtonLink href={`/${lang}/guides`}>{ui.guides.nav}</ButtonLink>
        </div>
      </Container>
    </>
  );
}
