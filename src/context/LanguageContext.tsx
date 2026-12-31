import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Language } from '../../types';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'iac_language_preference';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'FR' || saved === 'EN') {
        return saved;
      }
    } catch {
      // Ignore storage access issues
    }
    return 'FR';
  });

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'FR' ? 'EN' : 'FR');
  }, [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang === 'FR' ? 'fr' : 'en';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
