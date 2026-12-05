import { useEffect, useState } from "react";
import { LanguageContext } from "@/context/useLanguage";
import { TRANSLATIONS } from "@/data/translations";

const STORAGE_KEY = "ahri-clinic-lang";

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "es" || saved === "en") {
      return saved;
    }
  } catch {
    // Ignorar errores de almacenamiento en contextos restringidos
  }
  return "es";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignorar errores de almacenamiento en contextos restringidos
    }
  }, [lang]);

  const setLanguage = (nextLang) => {
    if (nextLang === "es" || nextLang === "en") {
      setLangState(nextLang);
    }
  };

  const toggleLanguage = () => {
    setLangState((prev) => (prev === "es" ? "en" : "es"));
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
