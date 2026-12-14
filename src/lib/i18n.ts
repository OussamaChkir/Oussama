import { en } from "@/content/dictionaries/en";
import { fr } from "@/content/dictionaries/fr";
import { defaultLocale, locales, type Dictionary, type Locale } from "@/content/types";

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export { defaultLocale, locales, type Locale };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export const localeNames: Record<Locale, { short: string; long: string; og: string }> = {
  en: { short: "EN", long: "English", og: "en_US" },
  fr: { short: "FR", long: "Français", og: "fr_FR" },
};

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

const months: Record<Locale, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  fr: ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."],
};

/** "2025-08" -> "Aug 2025" / "Août 2025" */
export function formatMonth(value: string, locale: Locale): string {
  const [year, month] = value.split("-").map(Number);
  return `${months[locale][month - 1]} ${year}`;
}

export function formatPeriod(start: string, end: string | null, locale: Locale): string {
  const present = locale === "fr" ? "Aujourd’hui" : "Present";
  return `${formatMonth(start, locale)} — ${end ? formatMonth(end, locale) : present}`;
}
