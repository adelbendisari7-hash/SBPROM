import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide } from "@/content/guides";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { faq } from "@/content/faq";
import { Container, PageHeader, WhatsAppButton } from "@/components/ui";
import { FinanceSimulator } from "@/components/FinanceSimulator";
import { BudgetCalculator } from "@/components/BudgetCalculator";

const copy = {
  title: { fr: "Financer votre logement", ar: "تمويل مسكنكم", en: "Financing your home" },
  lead: {
    fr: "Réservation avec 50 %, crédit bancaire à taux bonifié ou paiement en quatre versements : estimez votre mensualité, puis parlons-en",
    ar: "حجز بدفع 50%، قرض بنكي بنسبة مدعمة أو دفع على أربع دفعات: قدّروا قسطكم الشهري ثم لنتحدث",
    en: "50% at reservation, a subsidised bank loan or four instalments: estimate your monthly payment, then let's talk",
  },
  steps: {
    fr: [
      { t: "Choisissez votre logement", b: "Avec nous, au bureau de vente ou à distance" },
      { t: "Réservez", b: "Versement de 50 % du prix (modalités de la Résidence El Amir)" },
      { t: "Constituez votre dossier de crédit", b: "Nous vous remettons les documents à présenter à votre banque" },
      { t: "Signez chez le notaire", b: "Le contrat est signé chez le notaire, en personne ou par procuration" },
    ],
    ar: [
      { t: "اختاروا مسكنكم", b: "معنا في مكتب البيع أو عن بعد" },
      { t: "احجزوا", b: "دفع 50% من السعر (طرق دفع إقامة الأمير)" },
      { t: "كوّنوا ملف القرض", b: "نسلّمكم الوثائق اللازمة لتقديمها لبنككم" },
      { t: "أمضوا عند الموثق", b: "يُمضى العقد عند الموثق شخصيًا أو بوكالة" },
    ],
    en: [
      { t: "Choose your home", b: "With us, at the sales office or remotely" },
      { t: "Reserve", b: "50% of the price (Résidence El Amir terms)" },
      { t: "Prepare your loan file", b: "We give you the documents to present to your bank" },
      { t: "Sign at the notary", b: "The contract is signed at the notary, in person or by power of attorney" },
    ],
  },
  stepsTitle: { fr: "Les étapes", ar: "المراحل", en: "The steps" },
  help: { fr: "Une question sur votre financement ?", ar: "سؤال حول تمويلكم؟", en: "A question about financing?" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/financement">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/financement", copy.title[lang], copy.lead[lang]);
}

export default async function FinancePage({ params }: PageProps<"/[lang]/financement">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);
  const credit = faq[1];
  const vsp = faq[2];
  return (
    <>
      <PageHeader title={t(copy.title, lang)} lead={t(copy.lead, lang)} />
      <Container className="grid gap-20 py-16 sm:py-24">
        <FinanceSimulator s={ui.sim} lang={lang} />
        <BudgetCalculator s={ui.budget} lang={lang} />

        <section aria-labelledby="etapes">
          <h2 id="etapes" className="heading text-3xl text-marine">
            {t(copy.stepsTitle, lang)}
          </h2>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-card bg-beton-clair sm:grid-cols-2 lg:grid-cols-4">
            {copy.steps[lang].map((s, i) => (
              <li key={i} className="bg-white p-7">
                <span className="text-3xl text-marine tabular-nums" style={{ fontStretch: "118%" }}>
                  {i + 1}
                </span>
                <p className="mt-3 font-medium text-marine">{s.t}</p>
                <p className="mt-2 text-sm text-encre-2">{s.b}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-10 lg:grid-cols-2">
          {[credit, vsp].map((item) => (
            <div key={item.q.fr}>
              <h2 className="heading text-2xl text-marine">{t(item.q, lang)}</h2>
              <p className="mt-4 text-encre-2">{t(item.a, lang)}</p>
            </div>
          ))}
        </section>

        <div className="flex flex-col items-start gap-5 rounded-card bg-marine p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="heading text-2xl">{t(copy.help, lang)}</p>
            <Link href={`/${lang}/guides/credit-immobilier-taux-bonifie`} className="mt-2 inline-block text-white/80 underline decoration-white/40 underline-offset-4 hover:decoration-white">
              {ui.guides.nav} : {t(getGuide("credit-immobilier-taux-bonifie")!.title, lang)}
            </Link>
          </div>
          <WhatsAppButton message={ui.waMessage.general} label={ui.cta.whatsapp} variant="light" />
        </div>
      </Container>
    </>
  );
}
