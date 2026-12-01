"use client";

import { useT } from "@/context/LanguageContext";
import { LANGUAGES } from "@/lib/i18n";

/** Compact EN | te | hi segmented switcher. Each option is labelled with the language's own name. */
export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { t, lang, setLang } = useT();
  return (
    <div role="group" aria-label={t("Language")} className={`inline-flex shrink-0 rounded-full border border-brand-border bg-white p-0.5 shadow-sm ${className}`}>
      {LANGUAGES.map((language) => {
        const active = language.code === lang;
        return (
          <button
            key={language.code}
            type="button"
            lang={language.code}
            aria-pressed={active}
            aria-label={language.label}
            title={language.label}
            onClick={() => setLang(language.code)}
            className={`min-w-[2.5rem] cursor-pointer rounded-full px-2.5 py-1 text-sm font-bold leading-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${
              active ? "bg-brand-brown text-white" : "text-textPrimary hover:bg-primaryLight"
            }`}
          >
            {language.short}
          </button>
        );
      })}
    </div>
  );
}
