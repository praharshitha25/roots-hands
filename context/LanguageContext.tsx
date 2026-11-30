"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { isLang, translate, type Lang, type TKey } from "@/lib/i18n";

const STORAGE_KEY = "artisan-connect-lang";

const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void } | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLang(saved)) setLangState(saved);
    } catch {
      // Storage blocked (private mode): stay on English.
    }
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

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useT() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useT must be used within LanguageProvider");
  const { lang, setLang } = ctx;
  // t: fixed UI strings (type-checked keys). tx: strings that arrive as data (tabs, statuses, error messages).
  const t = useCallback((key: TKey, vars?: Record<string, string | number>) => translate(lang, key, vars), [lang]);
  const tx = useCallback((key: string, vars?: Record<string, string | number>) => translate(lang, key, vars), [lang]);
  return { t, tx, lang, setLang };
}
