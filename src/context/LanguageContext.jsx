import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sst_language') || 'en';
    }
    return 'en';
  });

  useEffect(() => {
    localStorage.setItem('sst_language', language);
    document.documentElement.lang = language === 'ta' ? 'ta' : 'en';
    document.documentElement.setAttribute('data-lang', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ta' : 'en'));
  };

  /**
   * Picks the English or Tamil string from a bilingual value object or pair.
   */
  const pick = (enText, taText) => {
    if (enText && typeof enText === 'object' && !Array.isArray(enText)) {
      return language === 'ta' ? enText.ta || enText.en : enText.en;
    }
    return language === 'ta' ? taText || enText : enText;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, pick, isTamil: language === 'ta' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
