import en from "@/i18n/en.json";
import fr from "@/i18n/fr.json";
import ar from "@/i18n/ar.json";

export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://badrsec.vercel.app";

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  ar: "ar_MA",
};

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  fr: "FR",
  ar: "ع",
};

export function isRtl(locale: Locale): boolean {
  return locale === "ar";
}

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  fr: fr as Dictionary,
  ar: ar as Dictionary,
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function resumeHref(locale: Locale): string {
  return locale === "fr" ? "/resumes/resume-fr.pdf" : "/resumes/resume-en.pdf";
}
