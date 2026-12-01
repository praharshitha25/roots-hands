"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { formatDate, formatNumber, formatRupees, isLang, localizeDateText, LOCALES, translate, type Lang, type TKey } from "@/lib/i18n";

const STORAGE_KEY = "ac-lang";
// Read once so people who picked a language before the key was renamed keep it.
const LEGACY_STORAGE_KEY = "artisan-connect-lang";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** True once the saved / browser language has been applied (client only). */
  ready: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readSaved(): Lang | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    return isLang(saved) ? saved : null;
  } catch {
    return null; // Storage blocked (private mode).
  }
}

/** First visit: follow the browser if it prefers Telugu or Hindi, otherwise English. */
function browserLang(): Lang {
  const preferred = (typeof navigator !== "undefined" && navigator.language ? navigator.language : "").toLowerCase();
  if (preferred.startsWith("te")) return "te";
  if (preferred.startsWith("hi")) return "hi";
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLangState(readSaved() ?? browserLang());
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Choice just won't survive a reload.
    }
  }, []);

  return <LanguageContext.Provider value={{ lang, setLang, ready }}>{children}</LanguageContext.Provider>;
}

export function useT() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useT must be used within LanguageProvider");
  const { lang, setLang, ready } = ctx;
  // t: fixed UI strings (type-checked keys). tx: strings that arrive as data (tabs, statuses, error messages).
  const t = useCallback((key: TKey, vars?: Record<string, string | number>) => translate(lang, key, vars), [lang]);
  const tx = useCallback((key: string, vars?: Record<string, string | number>) => translate(lang, key, vars), [lang]);
  const num = useCallback((value: number, options?: Intl.NumberFormatOptions) => formatNumber(lang, value, options), [lang]);
  const rupees = useCallback((value: number) => formatRupees(lang, value), [lang]);
  const date = useCallback((value: Date, options?: Intl.DateTimeFormatOptions) => formatDate(lang, value, options), [lang]);
  const dateText = useCallback((text: string) => localizeDateText(lang, text), [lang]);
  return { t, tx, lang, setLang, ready, locale: LOCALES[lang], num, rupees, date, dateText };
}
