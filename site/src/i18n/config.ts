export const locales = ["fr", "ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/** Texte localisé : une valeur par langue. */
export type L = Record<Locale, string>;

/** Locale de formatage des nombres (chiffres latins partout). */
export const numberLocale = (lang: Locale) => (lang === "ar" ? "ar-DZ-u-nu-latn" : lang === "en" ? "en-GB" : "fr-DZ");

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const dirOf = (lang: Locale) => (lang === "ar" ? "rtl" : "ltr");

export const t = (text: L, lang: Locale) => text[lang];

/** Formate un nombre selon la langue (chiffres latins, conventions algériennes). */
export const formatNumber = (n: number, lang: Locale, digits = 0) =>
  new Intl.NumberFormat(numberLocale(lang), {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(n);

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sbprom.dz"
).replace(/\/$/, "");

/** Liste en une phrase : « Plage, tramway, université » (minuscule après le premier élément, sauf en arabe). */
export const listSentence = (items: L[], lang: Locale) =>
  items
    .map((it, i) => {
      const v = it[lang];
      if (lang === "ar" || i === 0) return v;
      // garde les sigles et noms propres en tête (ex. « BA13 », « Mostaland »)
      return /^[A-ZÀ-Ý][a-zà-ÿ]/.test(v) ? v[0].toLowerCase() + v.slice(1) : v;
    })
    .join(lang === "ar" ? "، " : ", ");
