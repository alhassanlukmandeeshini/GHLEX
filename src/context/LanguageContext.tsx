import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Language } from "@/lib/types";

interface LanguageCtx {
  lang: Language;
  isTwi: boolean;
  setLang: (l: Language) => void;
  toggle: () => void;
}

const Ctx = createContext<LanguageCtx | null>(null);
const STORAGE_KEY = "ghlex-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("english");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved === "english" || saved === "twi") setLangState(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback(() => {
    setLang(lang === "english" ? "twi" : "english");
  }, [lang, setLang]);

  return (
    <Ctx.Provider value={{ lang, isTwi: lang === "twi", setLang, toggle }}>
      {children}
    </Ctx.Provider>
  );
}

export function useLanguage(): LanguageCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
