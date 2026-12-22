import { createContext, useCallback, useContext, useEffect, useState } from "react";
import translations from "./translations";
import { PRICES } from "../data/site";

const LanguageContext = createContext(null);
const STORAGE_KEY = "lang";

const vars = {
  ...Object.fromEntries(Object.entries(PRICES).map(([k, v]) => [`price_${k}`, v])),
  pack_per_session: PRICES.pack / PRICES.packSessions,
  pack_savings: PRICES.one * PRICES.packSessions - PRICES.pack,
};

export function LanguageProvider({ children }) {
  // Startujemy zawsze od PL (tak jak HTML wygenerowany przy buildzie), a zapisany wybór wczytujemy po hydracji.
  const [lang, setLangState] = useState("pl");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- celowo po hydracji, żeby HTML z buildu się zgadzał
      if (saved && saved !== "pl" && translations[saved]) setLangState(saved);
    } catch {
      /* brak dostępu do localStorage */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignorujemy */
    }
  }, []);

  const t = useCallback(
    (path) => {
      const value = path.split(".").reduce((obj, key) => obj?.[key], translations[lang]);
      if (typeof value !== "string") return value ?? path;
      return value.replace(/\{(\w+)\}/g, (m, key) => (key in vars ? vars[key] : m));
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTranslation = () => useContext(LanguageContext);
