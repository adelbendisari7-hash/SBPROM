"use client";

import { useId, useState } from "react";
import { numberLocale, type Locale } from "@/i18n/config";

/*
  « Quel budget puis-je viser ? » : du revenu vers le prix maximum (indicatif).
  Barème du crédit bonifié (sources publiques, à vérifier auprès des banques) :
  1 % jusqu'à 6 × SNMG, 3 % jusqu'à 12 × SNMG, taux bancaire classique au-delà.
  SNMG = 24 000 DA (2026). TODO (A-FAIRE.md) : faire valider ces seuils par SB Prom ou une banque partenaire.
*/
const SNMG = 24_000;
const MARKET_RATE = 6;

export function suggestedRate(income: number) {
  if (income <= 0) return 1;
  if (income <= 6 * SNMG) return 1;
  if (income <= 12 * SNMG) return 3;
  return MARKET_RATE;
}

/** Capital empruntable pour une mensualité donnée. */
function principalFor(monthly: number, annualRate: number, years: number) {
  const n = years * 12;
  const r = annualRate / 100 / 12;
  if (n <= 0) return 0;
  if (r === 0) return monthly * n;
  return (monthly * (1 - Math.pow(1 + r, -n))) / r;
}

export type BudgetStrings = {
  title: string;
  income: string;
  incomePlaceholder: string;
  savings: string;
  savingsPlaceholder: string;
  share: string;
  years: string;
  yearsUnit: string;
  rate: string;
  rateNote: string;
  maxMonthly: string;
  loan: string;
  budget: string;
  enterIncome: string;
  disclaimer: string;
};

export function BudgetCalculator({ s, lang }: { s: BudgetStrings; lang: Locale }) {
  const id = useId();
  const [incomeText, setIncomeText] = useState("");
  const [savingsText, setSavingsText] = useState("");
  const [share, setShare] = useState(30);
  const [years, setYears] = useState(20);
  const [rateEdited, setRateEdited] = useState<number | null>(null);

  const parse = (t: string) => Number(t.replace(/[^\d]/g, "")) || 0;
  const income = parse(incomeText);
  const savings = parse(savingsText);
  const rate = rateEdited ?? suggestedRate(income);
  const monthly = (income * share) / 100;
  const loan = principalFor(monthly, rate, years);
  const total = loan + savings;

  const fmt = (n: number) => new Intl.NumberFormat(numberLocale(lang), { maximumFractionDigits: 0 }).format(n);
  const da = lang === "ar" ? "دج" : lang === "en" ? "DZD" : "DA";
  const field =
    "mt-1.5 block w-full rounded-btn border border-beton-clair px-3.5 py-3 text-lg tabular-nums focus:border-fenetre focus:outline-none focus:ring-2 focus:ring-fenetre/25";

  return (
    <div className="grid gap-8 rounded-card bg-white p-6 ring-1 ring-beton-clair sm:p-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="grid gap-6">
        <h2 className="heading text-2xl text-marine">{s.title}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium" htmlFor={`${id}-inc`}>
            {s.income}
            <input
              id={`${id}-inc`}
              inputMode="numeric"
              dir="ltr"
              placeholder={s.incomePlaceholder}
              value={incomeText ? fmt(income) : ""}
              onChange={(e) => setIncomeText(e.target.value)}
              className={field}
            />
          </label>
          <label className="block text-sm font-medium" htmlFor={`${id}-sav`}>
            {s.savings}
            <input
              id={`${id}-sav`}
              inputMode="numeric"
              dir="ltr"
              placeholder={s.savingsPlaceholder}
              value={savingsText ? fmt(savings) : ""}
              onChange={(e) => setSavingsText(e.target.value)}
              className={field}
            />
          </label>
        </div>

        <div>
          <label htmlFor={`${id}-share`} className="flex justify-between text-sm font-medium">
            <span>{s.share}</span>
            <span className="tabular-nums text-marine">{share} %</span>
          </label>
          <input
            id={`${id}-share`}
            type="range"
            min={20}
            max={40}
            step={5}
            value={share}
            onChange={(e) => setShare(Number(e.target.value))}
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

        <div>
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
                onChange={(e) => setRateEdited(Math.max(0, Number(e.target.value)))}
                className="block w-28 rounded-btn border border-beton-clair px-3.5 py-2.5 tabular-nums focus:border-fenetre focus:outline-none"
              />
              <span>%</span>
            </span>
          </label>
          <p className="mt-2 text-sm text-beton">{s.rateNote}</p>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-sm bg-marine p-6 text-white sm:p-8" aria-live="polite">
        {income > 0 ? (
          <dl className="grid gap-6">
            <div>
              <dt className="text-sm text-white/60">{s.budget}</dt>
              <dd className="mt-1 text-4xl tabular-nums" style={{ fontStretch: "115%" }} dir="ltr">
                {fmt(total)} {da}
              </dd>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-white/12 pt-5">
              <div>
                <dt className="text-sm text-white/60">{s.maxMonthly}</dt>
                <dd className="mt-1 text-lg tabular-nums" dir="ltr">
                  {fmt(monthly)} {da}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-white/60">{s.loan}</dt>
                <dd className="mt-1 text-lg tabular-nums" dir="ltr">
                  {fmt(loan)} {da}
                </dd>
              </div>
            </div>
          </dl>
        ) : (
          <p className="text-lg text-white/80">{s.enterIncome}</p>
        )}
        <p className="mt-8 text-xs leading-relaxed text-white/60">{s.disclaimer}</p>
      </div>
    </div>
  );
}
