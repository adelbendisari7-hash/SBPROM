import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { dirOf, isLocale, locales, siteUrl } from "@/i18n/config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd, WhatsAppFloat } from "@/components/blocks";
import { company, offices, phones } from "@/content/company";
import { googleBusiness } from "@/content/reviews";
import { Analytics } from "@/components/Analytics";
import { ServiceWorker } from "@/components/ServiceWorker";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#101646",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "SB Prom", template: "%s | SB Prom" },
  applicationName: "SB Prom",
  formatDetection: { telephone: true },
  ...(process.env.SITE_NOINDEX === "1" ? { robots: { index: false, follow: false } } : {}),
};

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const org = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: company.name,
    description: company.description[lang],
    url: `${siteUrl}/${lang}`,
    email: company.email,
    telephone: phones.main.intl,
    logo: `${siteUrl}/icon.svg`,
    sameAs: [company.facebook, googleBusiness.profileUrl].filter(Boolean),
    address: offices.map((o) => ({
      "@type": "PostalAddress",
      streetAddress: o.address.fr,
      addressCountry: "DZ",
    })),
  };

  return (
    <html lang={lang} dir={dirOf(lang)} className={`${archivo.variable} ${plexArabic.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header lang={lang} />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} />
        <WhatsAppFloat lang={lang} />
        <JsonLd data={org} />
        <Analytics lang={lang} />
        <ServiceWorker />
      </body>
    </html>
  );
}
