"use client";

import { Languages } from "lucide-react";
import { useT } from "@/context/LanguageContext";
import { LANGUAGES, isLang } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { t, lang, setLang } = useT();
  return (
    <label className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-3 py-1.5 text-sm font-semibold text-textPrimary">
      <Languages className="h-4 w-4 text-primary" aria-hidden />
      <span className="sr-only">{t("Language")}</span>
      <select
        value={lang}
        onChange={(event) => isLang(event.target.value) && setLang(event.target.value)}
        className="cursor-pointer bg-transparent outline-none"
      >
        {LANGUAGES.map((language) => (
          <option key={language.code} value={language.code}>
            {language.label}
          </option>
        ))}
      </select>
    </label>
  );
}
