"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

export function NavLinks({
  items,
  className = "",
  itemClassName = "rounded-btn px-3 py-2 text-[0.95rem]",
}: {
  items: { href: string; label: string }[];
  className?: string;
  itemClassName?: string;
}) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {items.map((item) => {
        const isHome = item.href.split("/").length === 2;
        const active = isHome ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`block ${itemClassName} transition-colors ${
                active ? "font-medium text-marine" : "text-encre-2 hover:text-marine"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function LangSwitch({ current, labels }: { current: Locale; labels: Record<Locale, string> }) {
  const pathname = usePathname();
  const hrefFor = (target: Locale) =>
    pathname.replace(new RegExp(`^/${current}(?=/|$)`), `/${target}`) || `/${target}`;
  return (
    <ul className="flex items-center rounded-btn border border-beton-clair p-0.5 text-sm" dir="ltr">
      {locales.map((l) => (
        <li key={l}>
          {l === current ? (
            <span aria-current="true" className="block rounded-sm bg-white px-2.5 py-1.5 text-marine shadow-[0_1px_2px_rgba(0,0,0,0.06)]" lang={l}>
              {labels[l]}
            </span>
          ) : (
            <Link
              href={hrefFor(l)}
              hrefLang={l}
              lang={l}
              className="press block rounded-sm px-2.5 py-1.5 text-encre-2 hover:text-marine"
            >
              {labels[l]}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
