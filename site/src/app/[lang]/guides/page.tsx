import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { guides } from "@/content/guides";
import { Container, PageHeader } from "@/components/ui";

const copy = {
  title: { fr: "Guides pour acheter sereinement", ar: "أدلة للشراء بطمأنينة", en: "Guides to buy with confidence" },
  lead: {
    fr: "Vente sur plan, crédit bonifié, quartier : ce qu'il faut savoir avant d'acheter un logement neuf à Mostaganem",
    ar: "البيع على التصاميم، القرض المدعم، الحي: ما يجب معرفته قبل شراء مسكن جديد بمستغانم",
    en: "Off-plan sales, subsidised loans, the neighbourhood: what to know before buying a new home in Mostaganem",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/guides">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/guides", copy.title[lang], copy.lead[lang]);
}

export default async function GuidesPage({ params }: PageProps<"/[lang]/guides">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);
  return (
    <>
      <PageHeader title={t(copy.title, lang)} lead={t(copy.lead, lang)} />
      <Container className="py-16 sm:py-24">
        <ul className="grid gap-6 md:grid-cols-3">
          {guides.map((g) => (
            <li key={g.slug} className="card-press relative flex flex-col rounded-card bg-white p-7 ring-1 ring-beton-clair">
              <p className="text-sm text-beton">{ui.guides.readTime(g.readMin)}</p>
              <h2 className="heading mt-3 text-xl text-marine">
                <Link href={`/${lang}/guides/${g.slug}`} className="card-link after:absolute after:inset-0 after:content-['']">
                  {t(g.title, lang)}
                </Link>
              </h2>
              <p className="mt-3 text-encre-2">{t(g.description, lang)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
