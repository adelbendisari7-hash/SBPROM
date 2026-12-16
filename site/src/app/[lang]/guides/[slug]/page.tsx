import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, siteUrl, t, type Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { pageMeta } from "@/i18n/meta";
import { getGuide, guides } from "@/content/guides";
import { company } from "@/content/company";
import { ButtonLink, Container, WhatsAppButton } from "@/components/ui";
import { JsonLd } from "@/components/blocks";

// Pages pré-générées : chargement bloquant accepté au clic (contenu statique).
export const instant = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/guides/[slug]">) {
  const { lang, slug } = await params;
  const g = getGuide(slug);
  if (!isLocale(lang) || !g) return {};
  return { ...pageMeta(lang, `/guides/${slug}`, t(g.title, lang), t(g.description, lang)), openGraph: { type: "article" } };
}

export default async function GuidePage({ params }: PageProps<"/[lang]/guides/[slug]">) {
  const { lang: l, slug } = await params;
  const g = getGuide(slug);
  if (!isLocale(l) || !g) notFound();
  const lang: Locale = l;
  const ui = getUi(lang);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t(g.title, lang),
    description: t(g.description, lang),
    inLanguage: lang,
    dateModified: "2026-12-16",
    author: { "@type": "Organization", name: company.name },
    publisher: { "@type": "Organization", name: company.name, logo: { "@type": "ImageObject", url: `${siteUrl}/icon-512.png` } },
    mainEntityOfPage: `${siteUrl}/${lang}/guides/${g.slug}`,
  };

  return (
    <article>
      <JsonLd data={ld} />
      <header className="border-b border-beton-clair bg-white">
        <Container className="py-14 sm:py-20">
          <nav aria-label="Fil d'Ariane" className="text-sm text-beton">
            <Link href={`/${lang}/guides`} className="hover:text-marine">
              {ui.guides.nav}
            </Link>
          </nav>
          <h1 className="display mt-5 max-w-4xl text-4xl text-marine sm:text-5xl">{t(g.title, lang)}</h1>
          <p className="mt-5 max-w-2xl text-lg text-encre-2">{t(g.description, lang)}</p>
          <p className="mt-6 text-sm text-beton">
            {ui.guides.readTime(g.readMin)}, {ui.guides.updated.toLowerCase()}
          </p>
        </Container>
      </header>

      <Container className="grid gap-16 py-16 sm:py-20 lg:grid-cols-[minmax(0,42rem)_1fr]">
        <div className="grid gap-12">
          {g.sections.map((s) => (
            <section key={s.h.fr}>
              <h2 className="heading text-2xl text-marine">{t(s.h, lang)}</h2>
              {s.p?.map((p) => (
                <p key={p.fr} className="mt-4 text-lg leading-relaxed text-encre-2">
                  {t(p, lang)}
                </p>
              ))}
              {s.list ? (
                <ul className="mt-4 grid gap-3">
                  {s.list.map((it) => (
                    <li key={it.fr} className="flex gap-3 text-lg text-encre-2">
                      <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 bg-fenetre" />
                      {t(it, lang)}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <p className="border-s-2 border-marine/20 ps-4 text-sm text-beton">{ui.guides.disclaimer}</p>

          <section>
            <h2 className="text-sm text-beton">{ui.guides.sources}</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {g.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener" className="text-encre-2 underline decoration-marine/30 underline-offset-4 hover:decoration-marine" dir="auto">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="grid content-start gap-6 lg:sticky lg:top-24">
          <div className="rounded-card bg-white p-6 ring-1 ring-beton-clair">
            <div className="grid gap-3">
              <WhatsAppButton message={ui.waMessage.general} label={ui.cta.whatsapp} />
              <ButtonLink href={`/${lang}/rendez-vous`}>{ui.booking.cta}</ButtonLink>
              {g.links?.map((lk) => (
                <ButtonLink key={lk.href} href={`/${lang}${lk.href}`}>
                  {t(lk.label, lang)}
                </ButtonLink>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm text-beton">{ui.guides.others}</p>
            <ul className="mt-3 grid gap-2">
              {guides
                .filter((o) => o.slug !== g.slug)
                .map((o) => (
                  <li key={o.slug}>
                    <Link href={`/${lang}/guides/${o.slug}`} className="text-marine underline decoration-marine/30 underline-offset-4 hover:decoration-marine">
                      {t(o.title, lang)}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </aside>
      </Container>
    </article>
  );
}
