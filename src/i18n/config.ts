import en from "./en.json";
import id from "./id.json";

export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  id,
};

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export interface LocalizedText {
  en: string;
  id: string;
}

export function pickLocale(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text[defaultLocale];
}

export function pickLocaleList(
  list: { en: string[]; id: string[] },
  locale: Locale,
): string[] {
  return list[locale] ?? list[defaultLocale];
}
