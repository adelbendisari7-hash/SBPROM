import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { company, mapsLink, offices, telLink } from "@/content/company";
import { ButtonLink, Container, PageHeader, WhatsAppButton } from "@/components/ui";
import { ContactForm } from "@/components/blocks";
import { IconMail, IconPhone, IconPin } from "@/components/Icons";

const copy = {
  title: { fr: "Contactez SB Prom", ar: "اتصلوا بـ SB Prom", en: "Contact SB Prom" },
  lead: {
    fr: "Par WhatsApp, par téléphone ou au bureau de vente : nous vous répondons avec les disponibilités et les prix du jour",
    ar: "عبر واتساب أو الهاتف أو في مكتب البيع: نجيبكم بالشقق المتوفرة وأسعار اليوم",
    en: "By WhatsApp, by phone or at the sales office: we reply with today's availability and prices",
  },
  visit: {
    fr: "Pour visiter le chantier ou le bureau de vente, appelez-nous avant de venir.",
    ar: "لزيارة الورشة أو مكتب البيع، اتصلوا بنا قبل المجيء.",
    en: "To visit the site or the sales office, please call us before you come.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/contact", copy.title[lang], copy.lead[lang]);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);
  return (
    <>
      <PageHeader title={t(copy.title, lang)} lead={t(copy.lead, lang)}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton message={ui.waMessage.general} label={ui.cta.whatsapp} />
          <ButtonLink href={`/${lang}/rendez-vous`}>{ui.booking.cta}</ButtonLink>
        </div>
      </PageHeader>
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid content-start gap-6">
          {offices.map((o) => (
            <section key={o.id} className="rounded-card bg-white p-7 ring-1 ring-beton-clair">
              <h2 className="heading text-2xl text-marine">{t(o.name, lang)}</h2>
              <a href={mapsLink(o.mapQuery)} rel="noopener" className="mt-3 flex gap-2 text-encre-2 hover:text-marine">
                <IconPin className="mt-1 h-4.5 w-4.5 shrink-0" />
                {t(o.address, lang)}
              </a>
              <ul className="mt-4 grid gap-2">
                {o.phones.map((p) => (
                  <li key={p.intl}>
                    <a href={telLink(p)} className="inline-flex items-center gap-2 text-lg font-medium text-marine hover:underline underline-offset-4" dir="ltr">
                      <IconPhone className="h-4.5 w-4.5" />
                      {p.display}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 font-medium text-marine hover:underline underline-offset-4">
            <IconMail />
            {company.email}
          </a>
          <p className="text-sm text-beton">{t(copy.visit, lang)}</p>
        </div>
        <div className="rounded-card bg-white p-6 ring-1 ring-beton-clair sm:p-10">
          <ContactForm lang={lang} />
        </div>
      </Container>
    </>
  );
}
