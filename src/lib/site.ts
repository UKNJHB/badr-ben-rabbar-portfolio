import en from "@/i18n/en.json";
import fr from "@/i18n/fr.json";

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.badrbenrabbar.dev";

export const ogLocale: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, fr: fr as Dictionary };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function resumeHref(locale: Locale): string {
  return `/resumes/resume-${locale}.pdf`;
}
