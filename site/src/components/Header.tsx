import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getUi, langLabels } from "@/i18n/ui";
import { phones, telLink, waLink } from "@/content/company";
import { Logo } from "./Logo";
import { IconPhone, IconWhatsApp } from "./Icons";
import { MobileMenu } from "./MobileMenu";
import { NavLinks, LangSwitch } from "./HeaderClient";

export function Header({ lang }: { lang: Locale }) {
  const ui = getUi(lang);
  const items = [
    { href: `/${lang}/projets`, label: ui.nav.projects },
    { href: `/${lang}/avancement`, label: ui.nav.progress },
    { href: `/${lang}/financement`, label: ui.nav.financing },
    { href: `/${lang}/explorer`, label: ui.nav.explorer },
    { href: `/${lang}/diaspora`, label: ui.nav.diaspora },
    { href: `/${lang}/contact`, label: ui.nav.contact },
  ];

  return (
    <header className="site-header sticky top-0 z-40">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-btn focus:bg-marine focus:px-4 focus:py-2 focus:text-white"
      >
        {ui.skip}
      </a>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link href={`/${lang}`}>
          <Logo tagline={ui.brandTagline} />
        </Link>

        <nav aria-label={ui.nav.menu} className="hidden lg:block">
          <NavLinks items={items} className="flex items-center gap-1" />
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LangSwitch current={lang} labels={langLabels} />
          <a
            href={waLink(ui.waMessage.general)}
            className="press inline-flex items-center gap-2 rounded-btn bg-rouge px-4 py-2.5 text-sm font-medium text-white hover:bg-rouge-2"
          >
            <IconWhatsApp className="h-4.5 w-4.5" />
            {ui.cta.whatsappShort}
          </a>
        </div>

        {/* Mobile : appel direct + menu en feuille ancrée au bouton */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={telLink(phones.main)}
            aria-label={`${ui.cta.call} ${phones.main.display}`}
            className="press grid h-11 w-11 place-items-center rounded-btn border border-beton-clair text-marine"
          >
            <IconPhone />
          </a>
          <MobileMenu label={ui.nav.menu} closeLabel={ui.nav.close}>
            <nav aria-label={ui.nav.menu}>
              <NavLinks
                items={[
                  { href: `/${lang}`, label: ui.nav.home },
                  ...items,
                  { href: `/${lang}/rendez-vous`, label: ui.booking.cta },
                  { href: `/${lang}/guides`, label: ui.guides.nav },
                  { href: `/${lang}/faq`, label: ui.nav.faq },
                ]}
                className="flex flex-col"
                itemClassName="py-3 text-lg border-b border-marine/10"
              />
            </nav>
            <div className="mt-5 flex items-center justify-between gap-3">
              <LangSwitch current={lang} labels={langLabels} />
              <a
                href={waLink(ui.waMessage.general)}
                className="press inline-flex items-center gap-2 rounded-btn bg-rouge px-4 py-3 font-medium text-white"
              >
                <IconWhatsApp />
                {ui.cta.whatsapp}
              </a>
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
