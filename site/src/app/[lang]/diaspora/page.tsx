import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { ButtonLink, Container, PageHeader, Photo, WhatsAppButton } from "@/components/ui";

/* TODO (A-FAIRE.md) : faire valider ce parcours par SB Prom (procuration, versements depuis l'étranger). */

const copy = {
  title: { fr: "Acheter à Mostaganem depuis l'étranger", ar: "اشتروا بمستغانم وأنتم في الخارج", en: "Buying in Mostaganem from abroad" },
  lead: {
    fr: "Vous vivez en France, au Canada ou ailleurs ? Nous vous accompagnons à distance, de la première question jusqu'à la remise des clés.",
    ar: "تعيشون في فرنسا أو كندا أو غيرهما؟ نرافقكم عن بعد، من أول سؤال إلى تسليم المفاتيح.",
    en: "Living in France, Canada or elsewhere? We guide you remotely, from your first question to the key handover.",
  },
  steps: {
    fr: [
      { t: "Premier contact sur WhatsApp", b: "Dites-nous ce que vous cherchez. Nous vous envoyons les disponibilités et les prix du jour." },
      { t: "Visite en appel vidéo", b: "Nous vous montrons le chantier, le bureau de vente et les logements disponibles, en direct" },
      { t: "Choix et réservation", b: "Vous choisissez votre logement. Nous vous expliquons les modalités de réservation du projet." },
      { t: "Signature chez le notaire", b: "En personne lors de votre séjour en Algérie, ou par un proche muni d'une procuration" },
      { t: "Suivi du chantier en ligne", b: "Photos d'avancement publiées sur ce site et sur notre page Facebook" },
      { t: "Remise des clés", b: "À votre retour, ou à la personne que vous désignez" },
    ],
    ar: [
      { t: "أول اتصال عبر واتساب", b: "أخبرونا بما تبحثون عنه. نرسل لكم الشقق المتوفرة وأسعار اليوم." },
      { t: "زيارة بمكالمة فيديو", b: "نريكم الورشة ومكتب البيع والشقق المتوفرة مباشرة" },
      { t: "الاختيار والحجز", b: "تختارون مسكنكم ونشرح لكم طرق الحجز الخاصة بالمشروع" },
      { t: "الإمضاء عند الموثق", b: "شخصيًا خلال إقامتكم في الجزائر، أو عن طريق قريب بوكالة" },
      { t: "متابعة الورشة عبر الإنترنت", b: "صور تقدم الأشغال منشورة على هذا الموقع وعلى صفحتنا في فيسبوك" },
      { t: "تسليم المفاتيح", b: "عند عودتكم، أو للشخص الذي تعيّنونه" },
    ],
    en: [
      { t: "First contact on WhatsApp", b: "Tell us what you are looking for. We send today's availability and prices." },
      { t: "Video call visit", b: "We show you the site, the sales office and the available homes, live" },
      { t: "Choice and reservation", b: "You choose your home and we explain the residence's reservation terms" },
      { t: "Signing at the notary", b: "In person during your stay in Algeria, or through a relative with power of attorney" },
      { t: "Follow the site online", b: "Progress photos published on this site and on our Facebook page" },
      { t: "Key handover", b: "When you come back, or to the person you appoint" },
    ],
  },
  stepsTitle: { fr: "Comment ça se passe", ar: "كيف تجري العملية", en: "How it works" },
  why: { fr: "Pourquoi Kharrouba", ar: "لماذا خروبة", en: "Why Kharrouba" },
  whyBody: {
    fr: "Face à la mer, à quelques minutes de la plage, desservie par le tramway et proche de l'université : un appartement pour vos vacances en famille, votre retour au pays ou un investissement locatif.",
    ar: "أمام البحر، على بعد دقائق من الشاطئ، يخدمها الترامواي وقريبة من الجامعة: شقة لعطلكم العائلية أو عودتكم إلى الوطن أو استثمار إيجاري.",
    en: "Facing the sea, minutes from the beach, served by the tramway and close to the university: a home for family holidays, for moving back, or a rental investment.",
  },
  waMsg: {
    fr: "Bonjour SB Prom, j'habite à l'étranger et je souhaite acheter un appartement. Pouvons-nous organiser un appel vidéo ?",
    ar: "السلام عليكم SB Prom، أقيم في الخارج وأرغب في شراء شقة. هل يمكننا تنظيم مكالمة فيديو؟",
    en: "Hello SB Prom, I live abroad and would like to buy an apartment. Could we arrange a video call?",
  },
  cta: { fr: "Organiser un appel vidéo", ar: "تنظيم مكالمة فيديو", en: "Arrange a video call" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/diaspora">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/diaspora", copy.title[lang], copy.lead[lang]);
}

export default async function DiasporaPage({ params }: PageProps<"/[lang]/diaspora">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);
  return (
    <>
      <PageHeader title={t(copy.title, lang)} lead={t(copy.lead, lang)}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton message={t(copy.waMsg, lang)} label={t(copy.cta, lang)} />
          <ButtonLink href={`/${lang}/rendez-vous?type=video`}>{ui.booking.cta}</ButtonLink>
        </div>
      </PageHeader>
      <Container className="grid gap-20 py-16 sm:py-24">
        <section aria-labelledby="etapes-diaspora">
          <h2 id="etapes-diaspora" className="heading text-3xl text-marine">
            {t(copy.stepsTitle, lang)}
          </h2>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-card bg-beton-clair sm:grid-cols-2 lg:grid-cols-3">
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

        <section aria-labelledby="pourquoi" className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Photo k="progress-066" alt={t({ fr: "La côte de Kharrouba et le chantier vus du ciel", ar: "ساحل خروبة والورشة من السماء", en: "The Kharrouba coast and the site from the air" }, lang)} fill sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div>
            <h2 id="pourquoi" className="heading text-3xl text-marine">
              {t(copy.why, lang)}
            </h2>
            <p className="mt-5 text-lg text-encre-2">{t(copy.whyBody, lang)}</p>
            <ButtonLink href={`/${lang}/projets/7-towers`} variant="marine" className="mt-8">
              {ui.cta.seeProject}
            </ButtonLink>
          </div>
        </section>
      </Container>
    </>
  );
}
