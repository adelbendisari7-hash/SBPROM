import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { company, mapsLink, offices, telLink } from "@/content/company";
import { Container, PageHeader } from "@/components/ui";
import { BookingForm } from "@/components/BookingForm";
import { IconPhone, IconPin } from "@/components/Icons";

const copy = {
  meta: {
    fr: "Prenez rendez-vous pour visiter le chantier des 7 Towers à Kharrouba, la Résidence Azur à Oran, ou par appel vidéo depuis l'étranger.",
    ar: "احجزوا موعدًا لزيارة ورشة 7 Towers بخروبة أو إقامة أزور بوهران، أو عبر مكالمة فيديو من الخارج.",
    en: "Book a visit to the 7 Towers site in Kharrouba, Résidence Azur in Oran, or a video call from abroad.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/rendez-vous">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/rendez-vous", getUi(lang).booking.title, copy.meta[lang]);
}

export default async function BookingPage({ params }: PageProps<"/[lang]/rendez-vous">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);
  return (
    <>
      <PageHeader title={ui.booking.title} lead={ui.booking.lead} />
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-card bg-white p-6 ring-1 ring-beton-clair sm:p-10">
          <BookingForm
            s={ui.booking}
            f={{ name: ui.form.name, phone: ui.form.phone, invalidName: ui.form.invalidName, invalidPhone: ui.form.invalidPhone }}
            lang={lang}
            whatsappNumber={company.whatsappNumber}
          />
        </div>
        <aside className="grid content-start gap-8">
          {offices.map((o) => (
            <section key={o.id}>
              <h2 className="heading text-xl text-marine">{t(o.name, lang)}</h2>
              <a href={mapsLink(o.mapQuery)} rel="noopener" className="mt-2 flex gap-2 text-sm text-encre-2 hover:underline">
                <IconPin className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                {t(o.address, lang)}
              </a>
              <ul className="mt-2 grid gap-1">
                {o.phones.map((p) => (
                  <li key={p.intl}>
                    <a href={telLink(p)} className="inline-flex items-center gap-2 font-medium text-marine hover:underline" dir="ltr">
                      <IconPhone />
                      {p.display}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </aside>
      </Container>
    </>
  );
}
