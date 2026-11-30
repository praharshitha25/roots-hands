// shortcut: Telugu + Hindi ship in one bundle (~13 KB gzipped) on every page; split per language if the dictionary grows a lot.
import translations from "@/lib/translations.json";

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

// English text is the key, so a string without an entry still renders (in English).
export type TKey = keyof typeof translations;
type Vars = Record<string, string | number>;

export function isLang(value: unknown): value is Lang {
  return LANGUAGES.some((language) => language.code === value);
}

export function translate(lang: Lang, key: string, vars?: Vars): string {
  const entry = (translations as Record<string, { te: string; hi: string }>)[key];
  let text = lang === "en" || !entry ? key : entry[lang];
  if (vars) for (const [name, value] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, String(value));
  return text;
}
