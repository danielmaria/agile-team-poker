import React, { createContext, useContext, useEffect, useState } from "react";
import { de } from "./de";
import { en, Messages } from "./en";
import { es } from "./es";
import { nl } from "./nl";
import { pt } from "./pt";

export type { Messages };
export type ErrorKey = keyof Messages["errors"];

/** Each language is named in itself, so it can be found by who speaks it. */
export const languages = {
  en: { name: "English", messages: en },
  "pt-BR": { name: "Português (Brasil)", messages: pt },
  es: { name: "Español", messages: es },
  nl: { name: "Nederlands", messages: nl },
  de: { name: "Deutsch", messages: de },
};

export type Language = keyof typeof languages;

const STORAGE_KEY = "language";
const codes = Object.keys(languages) as Language[];

/** The language picked before, or else the browser's first one we speak. */
export const detectLanguage = (
  saved: string | null,
  preferred: readonly string[]
): Language => {
  const chosen = codes.find((code) => code === saved);
  if (chosen) return chosen;

  const base = (tag: string) => tag.split("-")[0].toLowerCase();
  for (const tag of preferred) {
    const match = codes.find((code) => base(code) === base(tag));
    if (match) return match;
  }
  return "en";
};

interface I18n {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Messages;
}

// English without a provider, which is how most component tests run.
const I18nContext = createContext<I18n>({
  language: "en",
  setLanguage: () => {},
  t: en,
});

export const useI18n = () => useContext(I18nContext);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState(() =>
    detectLanguage(localStorage.getItem(STORAGE_KEY), navigator.languages)
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Only an explicit choice is saved, so otherwise the browser's is followed.
  const choose = (next: Language) => {
    localStorage.setItem(STORAGE_KEY, next);
    setLanguage(next);
  };

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage: choose,
        t: languages[language].messages,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
};
