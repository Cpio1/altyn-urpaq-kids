"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_LANG, LANG_STORAGE_KEY, dictionaries, type Dict } from "@/config/i18n";
import type { Lang } from "@/config/site";

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void };

const LangContext = createContext<Ctx>({
  lang: DEFAULT_LANG,
  t: dictionaries[DEFAULT_LANG],
  setLang: () => {},
});

/**
 * Язык выбирается ТОЛЬКО вручную (RU/KZ). Никакого определения по браузеру,
 * геолокации или IP. Восстанавливаем только ранее сохранённый выбор пользователя.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "ru" || saved === "kz") setLangState(saved);
    } catch {
      /* localStorage недоступен — остаёмся на русском */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "kz" ? "kk" : "ru";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  return <LangContext.Provider value={{ lang, t: dictionaries[lang], setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
