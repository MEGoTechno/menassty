import { createContext, useContext, useEffect, useMemo, useState } from "react";
import translations from "./translations.jsx";

const LOCALES = { en: "en-US", ar: "ar-EG" }; // ar-EG = Arabic-Indic digits (٠١٢٣…)
const LanguageContext = createContext(null);

function initialLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") return saved;
  } catch {}
  return navigator.language?.startsWith("ar") ? "ar" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = translations[lang].title;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);

  const value = useMemo(() => {
    const nf = new Intl.NumberFormat(LOCALES[lang]);
    return {
      lang,
      t: translations[lang],
      fmt: (n) => nf.format(n),
      pct: (n) => nf.format(n) + (lang === "ar" ? "٪" : "%"),
      toggleLang: () => setLang((l) => (l === "ar" ? "en" : "ar")),
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useI18n = () => useContext(LanguageContext);
