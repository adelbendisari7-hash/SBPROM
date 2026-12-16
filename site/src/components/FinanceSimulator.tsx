"use client";

import { useId, useState } from "react";
import { numberLocale, type Locale } from "@/i18n/config";

type Strings = {
  title: string;
  price: string;
  downPayment: string;
  years: string;
  yearsUnit: string;
  rate: string;
  loan: string;
  monthly: string;
  total: string;
  disclaimer: string;
  pricePlaceholder: string;
  enterPrice: string;
};

/** Mensualité d'un prêt amortissable classique. */
function monthlyPayment(principal: number, annualRate: number, years: number) {
  const n = years * 12;
  const r = annualRate / 100 / 12;
  if (n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export function FinanceSimulator({ s, lang }: { s: Strings; lang: Locale }) {
  const id = useId();
  const [priceText, setPriceText] = useState("");
  const [down, setDown] = useState(50);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(1);

  const price = Number(priceText.replace(/[^\d]/g, "")) || 0;
  const loan = Math.max(0, price * (1 - down / 100));
  const monthly = monthlyPayment(loan, rate, years);
  const totalCost = monthly * years * 12 - loan;

  const fmt = (n: number) =>
    new Intl.NumberFormat(numberLocale(lang), { maximumFractionDigits: 0 }).format(n);
  const da = lang === "ar" ? "دج" : lang === "en" ? "DZD" : "DA";

  return (
    <div className="grid gap-8 rounded-card bg-white p-6 ring-1 ring-beton-clair sm:p-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="grid gap-6">
        <h2 className="heading text-2xl text-marine">{s.title}</h2>
        <label className="block text-sm font-medium" htmlFor={`${id}-price`}>
          {s.price}
          <input
            id={`${id}-price`}
            inputMode="numeric"
            dir="ltr"
            placeholder={s.pricePlaceholder}
            value={priceText ? fmt(price) : ""}
            onChange={(e) => setPriceText(e.target.value)}
            className="mt-1.5 block w-full rounded-btn border border-beton-clair px-3.5 py-3 text-lg tabular-nums focus:border-fenetre focus:outline-none focus:ring-2 focus:ring-fenetre/25"
          />
        </label>

        <div>
          <label htmlFor={`${id}-down`} className="flex justify-between text-sm font-medium">
            <span>{s.downPayment}</span>
            <span className="tabular-nums text-marine">{down} %</span>
          </label>
          <input
            id={`${id}-down`}
            type="range"
            min={10}
            max={90}
            step={5}
            value={down}
            onChange={(e) => setDown(Number(e.target.value))}
            className="mt-2 w-full accent-[var(--color-marine)]"
          />
        </div>

        <div>
          <label htmlFor={`${id}-years`} className="flex justify-between text-sm font-medium">
            <span>{s.years}</span>
            <span className="tabular-nums text-marine">
              {years} {s.yearsUnit}
            </span>
          </label>
          <input
            id={`${id}-years`}
            type="range"
            min={5}
            max={30}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="mt-2 w-full accent-[var(--color-marine)]"
          />
        </div>

        <label className="block text-sm font-medium" htmlFor={`${id}-rate`}>
          {s.rate}
          <span className="mt-1.5 flex items-center gap-2">
            <input
              id={`${id}-rate`}
              type="number"
              min={0}
              max={15}
              step={0.25}
              value={rate}
              dir="ltr"
              onChange={(e) => setRate(Math.max(0, Number(e.target.value)))}
              className="block w-28 rounded-btn border border-beton-clair px-3.5 py-2.5 tabular-nums focus:border-fenetre focus:outline-none"
            />
            <span>%</span>
          </span>
        </label>
      </div>

      <div className="flex flex-col justify-between rounded-sm bg-marine p-6 text-white sm:p-8" aria-live="polite">
        {price > 0 ? (
          <dl className="grid gap-6">
            <div>
              <dt className="text-sm text-white/60">{s.monthly}</dt>
              <dd className="mt-1 text-4xl font-medium tabular-nums" style={{ fontStretch: "115%" }} dir="ltr">
                {fmt(monthly)} {da}
              </dd>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
              <div>
                <dt className="text-sm text-white/60">{s.loan}</dt>
                <dd className="mt-1 text-lg font-medium tabular-nums" dir="ltr">
                  {fmt(loan)} {da}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-white/60">{s.total}</dt>
                <dd className="mt-1 text-lg font-medium tabular-nums" dir="ltr">
                  {fmt(totalCost)} {da}
                </dd>
              </div>
            </div>
          </dl>
        ) : (
          <p className="text-lg text-white/80">{s.enterPrice}</p>
        )}
        <p className="mt-8 text-xs leading-relaxed text-white/60">{s.disclaimer}</p>
      </div>
    </div>
  );
}
