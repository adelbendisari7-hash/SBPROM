import Link from "next/link";
import { t, type Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { company, offices, telLink, waLink, mapsLink } from "@/content/company";
import { googleBusiness } from "@/content/reviews";
import { Logo } from "./Logo";
import { IconFacebook, IconMail, IconPhone, IconPin, IconWhatsApp } from "./Icons";

export function Footer({ lang }: { lang: Locale }) {
  const ui = getUi(lang);
  const links = [
    { href: `/${lang}/projets`, label: ui.nav.projects },
    { href: `/${lang}/avancement`, label: ui.nav.progress },
    { href: `/${lang}/financement`, label: ui.nav.financing },
    { href: `/${lang}/explorer`, label: ui.nav.explorer },
    { href: `/${lang}/diaspora`, label: ui.nav.diaspora },
    { href: `/${lang}/a-propos`, label: ui.nav.about },
    { href: `/${lang}/faq`, label: ui.nav.faq },
    { href: `/${lang}/guides`, label: ui.guides.nav },
    { href: `/${lang}/rendez-vous`, label: ui.booking.cta },
    { href: `/${lang}/contact`, label: ui.nav.contact },
  ];
  return (
    <footer className="bg-marine text-white/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.2fr_2fr_1fr] lg:px-8">
        <div>
          <Logo tagline={ui.brandTagline} light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{t(company.description, lang)}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={waLink(ui.waMessage.general)}
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-btn bg-white/10 hover:bg-white/20"
            >
              <IconWhatsApp />
            </a>
            <a
              href={company.facebook}
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-btn bg-white/10 hover:bg-white/20"
              rel="noopener"
            >
              <IconFacebook />
            </a>
            {googleBusiness.profileUrl ? (
              <a
                href={googleBusiness.profileUrl}
                aria-label="Google"
                className="grid h-10 w-10 place-items-center rounded-btn bg-white/10 text-sm font-medium hover:bg-white/20"
                rel="noopener"
              >
                G
              </a>
            ) : null}
            <a
              href={`mailto:${company.email}`}
              aria-label="E-mail"
              className="grid h-10 w-10 place-items-center rounded-btn bg-white/10 hover:bg-white/20"
            >
              <IconMail />
            </a>
          </div>
        </div>

        <div>
          <h2 className="heading text-lg text-white">{ui.footer.offices}</h2>
          <div className="mt-5 grid gap-8 sm:grid-cols-2">
            {offices.map((o) => (
              <div key={o.id} className="text-sm">
                <p className="font-medium text-white">{t(o.name, lang)}</p>
                <a href={mapsLink(o.mapQuery)} className="mt-2 flex gap-2 text-white/80 hover:text-white" rel="noopener">
                  <IconPin className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                  <span>{t(o.address, lang)}</span>
                </a>
                <ul className="mt-2 space-y-1">
                  {o.phones.map((p) => (
                    <li key={p.intl}>
                      <a href={telLink(p)} className="flex items-center gap-2 text-white/80 hover:text-white" dir="ltr">
                        <IconPhone className="h-4.5 w-4.5" />
                        {p.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a href={`mailto:${company.email}`} className="mt-6 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <IconMail className="h-4.5 w-4.5" />
            {company.email}
          </a>
        </div>

        <nav aria-label={ui.footer.pages}>
          <h2 className="heading text-lg text-white">{ui.footer.pages}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm lg:grid-cols-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            © 2026 {company.name}. {ui.footer.rights} {ui.footer.photosNote}
          </p>
          <p className="flex gap-5">
            <Link href={`/${lang}/mentions-legales`} className="hover:text-white">
              {ui.footer.legal}
            </Link>
            <Link href={`/${lang}/confidentialite`} className="hover:text-white">
              {ui.footer.privacy}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
