import Link from "next/link";
import { t, type Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { company, waLink } from "@/content/company";
import { projects } from "@/content/projects";
import type { ProgressStep } from "@/content/progress";
import { IconCube, IconWhatsApp } from "./Icons";
import { LeadForm } from "./LeadForm";
import { SevenBars } from "./SevenBars";
import { PhotoGrid, type ViewerItem } from "./PhotoViewer";
import { photos, type PhotoKey } from "@/content/photos";
import type { L } from "@/i18n/config";

/** Convertit une liste { key, alt } en éléments pour la visionneuse. */
export function viewerItems(list: { key: PhotoKey; alt: L }[], lang: Locale): ViewerItem[] {
  return list.map(({ key, alt }) => ({ ...photos[key], alt: t(alt, lang) }));
}

/* ───────────── Emplacement réservé à la 3D ─────────────
   PHASE 3D (A-FAIRE.md) : remplacer le contenu de <div data-slot="explorer-3d">
   par le composant <Explorer3D project=… /> chargé à la demande (next/dynamic, ssr:false),
   alimenté par src/content/units.ts. Le reste du bloc (titre, alerte) peut rester. */
export function Explorer3DSlot({
  lang,
  project,
  compact = false,
}: {
  lang: Locale;
  project?: string;
  compact?: boolean;
}) {
  const ui = getUi(lang);
  return (
    <div className="overflow-hidden rounded-card bg-marine text-white" id="visite-3d">
      <div className={`grid gap-10 p-7 sm:p-10 ${compact ? "" : "lg:grid-cols-[1.1fr_1fr] lg:p-14"}`}>
        <div>
          <span className="inline-flex items-center gap-2 text-sm text-white/60">
            <IconCube className="h-4.5 w-4.5" />
            {ui.explorer.soon}
          </span>
          <h2 className="heading mt-5 text-3xl sm:text-4xl">{ui.explorer.title}</h2>
          <p className="mt-4 max-w-xl text-white/80">{ui.explorer.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink(ui.waMessage.notify3d)}
              className="press inline-flex items-center gap-2.5 rounded-card bg-white px-5 py-3.5 font-medium text-marine hover:bg-fenetre-pale"
            >
              <IconWhatsApp />
              {ui.cta.notifyMe}
            </a>
            {compact ? (
              <Link
                href={`/${lang}/explorer`}
                className="press inline-flex items-center rounded-btn border border-white/35 px-5 py-3.5 font-medium hover:border-white"
              >
                {ui.common.readMore}
              </Link>
            ) : null}
          </div>
        </div>

        <div
          data-slot="explorer-3d"
          data-project={project ?? "all"}
          className="relative flex min-h-64 items-end justify-center rounded-sm border border-white/15 p-8"
        >
          <SevenBars tone="light" className="h-44 w-auto opacity-90" label={ui.explorer.title} />
          <div className="absolute inset-x-6 bottom-6 h-px bg-white/30" aria-hidden />
        </div>
      </div>

      {compact ? null : (
        <ul className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {ui.explorer.features.map((f) => (
            <li key={f.title} className="border-white/10 p-7 sm:border-e lg:last:border-e-0">
              <p className="font-medium">{f.title}</p>
              <p className="mt-2 text-sm text-white/60">{f.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function WhatsAppFloat({ lang }: { lang: Locale }) {
  const ui = getUi(lang);
  return (
    <a
      href={waLink(ui.waMessage.general)}
      className="press fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 rounded-full bg-marine px-4 py-3.5 font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.16)] hover:bg-marine-2 sm:px-5"
      aria-label={ui.cta.whatsapp}
    >
      <IconWhatsApp className="h-4.5 w-4.5" />
      <span className="hidden sm:inline">{ui.cta.whatsappShort}</span>
    </a>
  );
}

export function MapEmbed({ bbox, title }: { bbox: string; title: string }) {
  return (
    <iframe
      title={title}
      src={`https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik`}
      className="h-80 w-full rounded-card border border-beton-clair bg-white"
      loading="lazy"
      referrerPolicy="no-referrer"
    />
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function ContactForm({ lang, project, showTitle = true }: { lang: Locale; project?: string; showTitle?: boolean }) {
  const ui = getUi(lang);
  return (
    <LeadForm
      s={ui.form}
      projects={projects.map((p) => ({ slug: p.slug, name: t(p.name, lang) }))}
      defaultProject={project}
      whatsappNumber={company.whatsappNumber}
      email={company.email}
      intro={ui.waMessage.general}
      showTitle={showTitle}
    />
  );
}

export function ProgressTimeline({ lang, steps }: { lang: Locale; steps: ProgressStep[] }) {
  return (
    <ol className="relative grid gap-14 border-s-2 border-marine/15 ps-7 sm:ps-10">
      {steps.map((step, i) => (
        <li key={step.id} className="relative">
          <span
            className={`absolute -start-[calc(1.75rem+7px)] top-1.5 h-3 w-3 rounded-full sm:-start-[calc(2.5rem+7px)] ${
              i === 0 ? "bg-rouge ring-4 ring-rouge/20" : "bg-marine"
            }`}
            aria-hidden
          />
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="heading text-2xl text-marine">{t(step.title, lang)}</h3>
            {step.date ? <span className="text-sm text-beton">{t(step.date, lang)}</span> : null}
          </div>
          <p className="mt-2 max-w-2xl text-encre-2">{t(step.body, lang)}</p>
          <PhotoGrid
            items={viewerItems(step.photos, lang)}
            labels={getUi(lang).lightbox}
            className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4"
            defaultSizes="(min-width: 640px) 25vw, 50vw"
          />
        </li>
      ))}
    </ol>
  );
}
