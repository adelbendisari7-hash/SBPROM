import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { projects } from "@/content/projects";
import { Container, PageHeader, Photo, StatusTag, TypologyPanel } from "@/components/ui";
import { IconPin } from "@/components/Icons";

const copy = {
  title: { fr: "Nos résidences", ar: "إقاماتنا", en: "Our residences" },
  lead: {
    fr: "Une résidence en construction face à la mer à Kharrouba, une résidence réalisée et habitée, et un nouveau projet à Oran",
    ar: "إقامة قيد الإنجاز أمام البحر بخروبة، وإقامة منجزة ومأهولة، ومشروع جديد بوهران",
    en: "A sea-view residence under construction in Kharrouba, a completed and lived-in residence, and a new project in Oran",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/projets">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/projets", copy.title[lang], copy.lead[lang]);
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projets">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUi(lang);

  return (
    <>
      <PageHeader title={t(copy.title, lang)} lead={t(copy.lead, lang)} />
      <Container className="grid gap-8 py-16 sm:py-20">
        {projects.map((p, i) => (
          <article
            key={p.slug}
            className={`card-press relative grid overflow-hidden rounded-card bg-white ring-1 ring-beton-clair lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <div className="relative aspect-[16/10] bg-marine lg:aspect-auto lg:min-h-[24rem]">
              {p.cover ? (
                <Photo k={p.cover} alt={t(p.coverAlt!, lang)} fill sizes="(min-width: 1024px) 50vw, 100vw" />
              ) : (
                <TypologyPanel
                  className="absolute inset-0"
                  place={`${t(p.place, lang)}, ${t(p.city, lang)}`}
                  rows={(p.typologies ?? []).map((ty) => ({ code: ty.code, area: t(ty.area, lang) }))}
                />
              )}
            </div>
            <div className="flex flex-col gap-5 p-7 sm:p-10">
              <StatusTag status={p.status} label={ui.status[p.status]} />
              <h2 className="heading text-3xl text-marine sm:text-4xl">{t(p.name, lang)}</h2>
              <p className="flex items-center gap-1.5 text-beton">
                <IconPin className="h-4.5 w-4.5" />
                {t(p.place, lang)}, {t(p.city, lang)}
              </p>
              <p className="text-encre-2">{t(p.summary, lang)}</p>
              {p.typologies && p.cover ? (
                <p className="text-sm text-beton">
                  {p.typologies.map((ty, i) => (
                    <span key={ty.code}>
                      {i ? (lang === "ar" ? "، " : ", ") : null}
                      <bdi>
                        {ty.code} {t(ty.area, lang)}
                      </bdi>
                    </span>
                  ))}
                </p>
              ) : null}
              <Link
                href={`/${lang}/projets/${p.slug}`}
                className="press card-link after:absolute after:inset-0 after:content-[''] mt-auto inline-flex self-start rounded-btn bg-marine px-5 py-3.5 font-medium text-white hover:bg-marine-2"
              >
                {ui.cta.seeProject}
              </Link>
            </div>
          </article>
        ))}
      </Container>
    </>
  );
}
