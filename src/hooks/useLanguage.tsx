import React, { useEffect, useState, createContext, useContext } from 'react';
import { Language, translations, Translations } from '../utils/translations';
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  availableLanguages: LanguageOption[];
}
export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
  rtl?: boolean;
}
export const AVAILABLE_LANGUAGES: LanguageOption[] = [{
  code: 'en',
  name: 'English',
  nativeName: 'English',
  flag: '🇺🇸'
}, {
  code: 'es',
  name: 'Spanish',
  nativeName: 'Español',
  flag: '🇪🇸'
}, {
  code: 'fr',
  name: 'French',
  nativeName: 'Français',
  flag: '🇫🇷'
}, {
  code: 'de',
  name: 'German',
  nativeName: 'Deutsch',
  flag: '🇩🇪'
}, {
  code: 'ja',
  name: 'Japanese',
  nativeName: '日本語',
  flag: '🇯🇵'
}, {
  code: 'pt',
  name: 'Portuguese',
  nativeName: 'Português',
  flag: '🇧🇷'
}];
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
export function LanguageProvider({
  children
}: {
  children: ReactNode;
}) {
  const [language, setLanguageState] = useState<Language>(() => {
    // Check localStorage first
    const stored = localStorage.getItem('opener_language');
    if (stored && translations[stored as Language]) {
      return stored as Language;
    }
    // Try to detect browser language
    const browserLang = navigator.language.split('-')[0];
    if (translations[browserLang as Language]) {
      return browserLang as Language;
    }
    // Default to English
    return 'en';
  });
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('opener_language', lang);
    // Update HTML lang attribute for accessibility
    document.documentElement.lang = lang;
    // Update dir attribute for RTL languages (if we add Arabic, Hebrew, etc.)
    const langOption = AVAILABLE_LANGUAGES.find(l => l.code === lang);
    document.documentElement.dir = langOption?.rtl ? 'rtl' : 'ltr';
  };
  useEffect(() => {
    // Set initial HTML attributes
    document.documentElement.lang = language;
    const langOption = AVAILABLE_LANGUAGES.find(l => l.code === language);
    document.documentElement.dir = langOption?.rtl ? 'rtl' : 'ltr';
  }, [language]);
  const t = translations[language];
  return <LanguageContext.Provider value={{
    language,
    setLanguage,
    t,
    availableLanguages: AVAILABLE_LANGUAGES
  }}>
      {children}
    </LanguageContext.Provider>;
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
// Helper hook for getting nested translation keys
export function useTranslate() {
  const {
    t,
    language
  } = useLanguage();
  const translate = (key: string, fallback?: string): string => {
    const keys = key.split('.');
    let value: any = t;
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    return value || fallback || key;
  };
  return {
    translate,
    t,
    language
  };
}