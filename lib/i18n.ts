// shortcut: Telugu + Hindi ship in one bundle (~13 KB gzipped) on every page; split per language if the dictionary grows a lot.
import translations from "@/lib/translations.json";

export const LANGUAGES = [
  { code: "en", label: "English", short: "EN" },
  { code: "te", label: "తెలుగు", short: "తె" },
  { code: "hi", label: "हिन्दी", short: "हि" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

// English text is the key, so a string without an entry still renders (in English).
export type TKey = keyof typeof translations;
type Vars = Record<string, string | number>;

export function isLang(value: unknown): value is Lang {
  return LANGUAGES.some((language) => language.code === value);
}

// Number/date formatting per UI language. Digits stay Latin in all three (the default for te-IN / hi-IN).
export const LOCALES: Record<Lang, string> = { en: "en-IN", te: "te-IN", hi: "hi-IN" };

const RUPEE = String.fromCharCode(0x20b9);

export function formatNumber(lang: Lang, value: number, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(LOCALES[lang], options).format(value);
}

export function formatRupees(lang: Lang, value: number): string {
  return `${RUPEE}${formatNumber(lang, value)}`;
}

export function formatDate(lang: Lang, date: Date, options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }): string {
  return new Intl.DateTimeFormat(LOCALES[lang], options).format(date);
}

/**
 * Re-formats a stored English date label ("Jun 24, 2026", "Jul 03", "1 May") in the UI language.
 * Labels without a year keep showing day + month only; anything that doesn't parse ("Upcoming") is returned as is.
 */
export function localizeDateText(lang: Lang, text: string): string {
  if (lang === "en") return text;
  const parsed = Date.parse(text);
  if (!Number.isFinite(parsed)) return text;
  const withYear = /\b\d{4}\b/.test(text);
  return formatDate(lang, new Date(parsed), withYear ? undefined : { day: "numeric", month: "short" });
}

// Dev only: report each untranslated string once (it still renders in English).
const reportedMissing = new Set<string>();
function warnMissing(key: string) {
  if (reportedMissing.has(key) || typeof window === "undefined") return;
  reportedMissing.add(key);
  console.warn(`[i18n] missing translation: ${JSON.stringify(key)}`);
}

export function translate(lang: Lang, key: string, vars?: Vars): string {
  const entry = (translations as Record<string, { te: string; hi: string }>)[key];
  if (!entry && lang !== "en" && process.env.NODE_ENV !== "production") warnMissing(key);
  let text = lang === "en" || !entry ? key : entry[lang];
  if (vars) for (const [name, value] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, String(value));
  return text;
}
