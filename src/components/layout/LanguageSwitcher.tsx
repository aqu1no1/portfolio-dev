"use client";

import { useLanguage } from "@/content/LanguageProvider";
import { languages } from "@/content/dictionary";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t.langLabel} className="flex items-center gap-1 font-mono text-[11px]">
      {languages.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={`min-h-8 cursor-pointer border-b px-2 uppercase transition-colors ${
              active ? "border-accent text-ink" : "border-transparent text-faint hover:text-ink"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
