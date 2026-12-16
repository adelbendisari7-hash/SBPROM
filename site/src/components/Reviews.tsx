import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { googleBusiness, reviews } from "@/content/reviews";
import { Container } from "./ui";

/** Avis réels (Google / Facebook). Rien ne s'affiche tant qu'il n'y a ni avis ni fiche Google. */
export function Reviews({ lang }: { lang: Locale }) {
  if (reviews.length === 0 && !googleBusiness.reviewUrl) return null;
  const ui = getUi(lang);
  const shown = [...reviews].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section aria-labelledby="avis-title" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="avis-title" className="display text-4xl text-marine sm:text-5xl">
            {ui.reviews.title}
          </h2>
          {googleBusiness.reviewUrl ? (
            <a
              href={googleBusiness.reviewUrl}
              rel="noopener"
              className="press inline-flex rounded-btn border border-marine/30 px-5 py-3.5 font-medium text-marine hover:border-marine"
            >
              {ui.reviews.leave}
            </a>
          ) : null}
        </div>
        {shown.length ? (
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {shown.map((r) => (
              <li key={`${r.author}-${r.date}`} className="flex flex-col rounded-card bg-white p-7 ring-1 ring-beton-clair">
                <p className="text-sm text-beton tabular-nums" aria-label={`${r.rating}/5`}>
                  {r.rating}/5, {r.source === "google" ? "Google" : "Facebook"}
                </p>
                <blockquote lang={r.lang} dir="auto" className="mt-4 flex-1 text-lg text-encre">
                  {r.text}
                </blockquote>
                <p className="mt-5 text-sm text-encre-2">{r.author}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}
