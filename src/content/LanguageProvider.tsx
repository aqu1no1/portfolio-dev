"use client";

import { createContext, use, useCallback, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { defaultLang, dictionary, languages, type Dictionary, type DictionaryKey, type Lang } from "./dictionary";
import type { Text as TextValue } from "@/types/content";

const STORAGE_KEY = "lang";
const listeners = new Set<() => void>();
let currentLang: Lang | null = null;

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
  l: (value: TextValue) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function resolveText(value: TextValue, lang: Lang): string {
  return typeof value === "string" ? value : value[lang];
}

function readStoredLang(): Lang {
  if (currentLang) return currentLang;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return languages.includes(stored as Lang) ? (stored as Lang) : defaultLang;
  } catch {
    return defaultLang;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readStoredLang, () => defaultLang);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    currentLang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    listeners.forEach((listener) => listener());
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: dictionary[lang], l: (v) => resolveText(v, lang) }),
    [lang, setLang],
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}

export function useLanguage() {
  const ctx = use(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

export function T({ k }: { k: DictionaryKey }) {
  return useLanguage().t[k];
}

export function L({ value }: { value: TextValue }) {
  return useLanguage().l(value);
}
