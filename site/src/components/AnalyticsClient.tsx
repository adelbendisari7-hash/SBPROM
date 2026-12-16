"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_KEY, track, type Consent } from "@/lib/track";
import { rememberUtm } from "@/lib/lead-client";

type Strings = { text: string; accept: string; decline: string; more: string };

export function AnalyticsClient({
  gaId,
  pixelId,
  s,
  privacyHref,
}: {
  gaId: string;
  pixelId: string;
  s: Strings;
  privacyHref: string;
}) {
  const enabled = Boolean(gaId || pixelId);
  const [consent, setConsent] = useState<Consent | null | "unknown">("unknown");

  useEffect(() => {
    rememberUtm();
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(stored === "granted" || stored === "denied" ? stored : null);

    const onReset = () => setConsent(null);
    window.addEventListener("sbprom:consent-reset", onReset);

    // Clics sur WhatsApp et sur les numéros : les deux conversions principales du site.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("contact_whatsapp", { page: location.pathname });
      else if (href.startsWith("tel:")) track("contact_phone", { page: location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("sbprom:consent-reset", onReset);
    };
  }, []);

  if (!enabled) return null;

  const choose = (c: Consent) => {
    try {
      localStorage.setItem(CONSENT_KEY, c);
    } catch {}
    setConsent(c);
  };

  return (
    <>
      {consent === "granted" && gaId ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {consent === "granted" && pixelId ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
        </Script>
      ) : null}

      {consent === null ? (
        <div
          role="dialog"
          aria-live="polite"
          aria-label={s.more}
          className="fixed bottom-4 start-4 z-50 max-w-sm rounded-card bg-white p-5 text-sm shadow-[0_8px_24px_rgba(0,0,0,0.12)] ring-1 ring-beton-clair"
        >
          <p className="text-encre-2">
            {s.text}{" "}
            <Link href={privacyHref} className="text-marine underline decoration-marine/30 underline-offset-4 hover:decoration-marine">
              {s.more}
            </Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => choose("denied")} className="press rounded-btn border border-marine/30 px-4 py-2.5 font-medium text-marine hover:border-marine">
              {s.decline}
            </button>
            <button type="button" onClick={() => choose("granted")} className="press rounded-btn bg-marine px-4 py-2.5 font-medium text-white hover:bg-marine-2">
              {s.accept}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

/** Bouton « Modifier mon choix » (page Confidentialité). */
export function ConsentReset({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch {}
        window.dispatchEvent(new Event("sbprom:consent-reset"));
      }}
      className="press mt-4 rounded-btn border border-marine/30 px-4 py-2.5 font-medium text-marine hover:border-marine"
    >
      {label}
    </button>
  );
}
