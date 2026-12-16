import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { progress } from "@/content/progress";
import { getProject } from "@/content/projects";
import { company } from "@/content/company";
import { Container, PageHeader, WhatsAppButton } from "@/components/ui";
import { ProgressTimeline } from "@/components/blocks";
import { IconFacebook } from "@/components/Icons";

const copy = {
  title: { fr: "Le chantier des 7 Towers, étape par étape", ar: "ورشة \u20667 Towers\u2069 مرحلة بمرحلة", en: "The 7 Towers site, step by step" },
  lead: {
    fr: "Des fondations à la maçonnerie des façades : toutes les photos sont prises sur le chantier de Kharrouba. L'étape la plus récente est en haut.",
    ar: "من الأساسات إلى بناء الواجهات: كل الصور ملتقطة في ورشة خروبة. أحدث مرحلة في الأعلى.",
    en: "From foundations to façade brickwork: every photo was taken on the Kharrouba site. The most recent stage is at the top.",
  },
  follow: { fr: "Suivre le chantier sur Facebook", ar: "تابعوا الورشة على فيسبوك", en: "Follow the site on Facebook" },
  ask: {
    fr: "Vous voulez voir le chantier de vos yeux ? Notre bureau de vente est sur place.",
    ar: "تريدون رؤية الورشة بأعينكم؟ مكتب البيع موجود في عين المكان.",
    en: "Want to see the site for yourself? Our sales office is right there.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/avancement">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/avancement", copy.title[lang], copy.lead[lang]);
}

export default async function ProgressPage({ params }: PageProps<"/[lang]/avancement">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);
  return (
    <>
      <PageHeader title={t(copy.title, lang)} lead={t(copy.lead, lang)}>
        <a
          href={company.facebook}
          rel="noopener"
          className="mt-8 inline-flex items-center gap-2 font-medium text-marine underline decoration-marine/30 decoration-1 underline-offset-6 hover:decoration-marine"
        >
          <IconFacebook />
          {t(copy.follow, lang)}
        </a>
      </PageHeader>
      <Container className="py-16 sm:py-24">
        <ProgressTimeline lang={lang} steps={progress} />
        <div className="mt-20 flex flex-col items-start gap-5 rounded-card bg-white p-8 ring-1 ring-beton-clair sm:flex-row sm:items-center sm:justify-between">
          <p className="heading text-xl text-marine">{t(copy.ask, lang)}</p>
          <WhatsAppButton message={ui.waMessage.project(t(getProject("7-towers")!.name, lang))} label={ui.cta.whatsapp} />
        </div>
      </Container>
    </>
  );
}
