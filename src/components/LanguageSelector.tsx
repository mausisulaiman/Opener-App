import React, { useEffect, useState, useRef } from 'react';
import { Globe, Check } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
interface LanguageSelectorProps {
  variant?: 'header' | 'settings';
  showLabel?: boolean;
}
export function LanguageSelector({
  variant = 'header',
  showLabel = false
}: LanguageSelectorProps) {
  const {
    language,
    setLanguage,
    availableLanguages
  } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentLanguage = availableLanguages.find(l => l.code === language);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const handleLanguageChange = (langCode: string) => {
    setLanguage(langCode as any);
    setIsOpen(false);
  };
  if (variant === 'settings') {
    return <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Language / Idioma / Langue / Sprache / 言語 / Idioma
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {availableLanguages.map(lang => <button key={lang.code} onClick={() => handleLanguageChange(lang.code)} className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${language === lang.code ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}>
              <span className="text-3xl">{lang.flag}</span>
              <div className="flex-1 text-left">
                <p className="font-medium text-gray-900 dark:text-white">
                  {lang.nativeName}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {lang.name}
                </p>
              </div>
              {language === lang.code && <Check className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />}
            </button>)}
        </div>
      </div>;
  }
  return <div className="relative" ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20" aria-label="Select language" aria-expanded={isOpen}>
        <Globe className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        {showLabel && <span className="hidden sm:inline text-sm font-medium text-gray-700 dark:text-gray-300">
            {currentLanguage?.nativeName}
          </span>}
        <span className="text-lg">{currentLanguage?.flag}</span>
      </button>

      {isOpen && <div className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 mt-2 w-[calc(100vw-2rem)] max-w-xs sm:w-64 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Select Language
            </p>
          </div>

          <div className="py-1">
            {availableLanguages.map(lang => <button key={lang.code} onClick={() => handleLanguageChange(lang.code)} className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${language === lang.code ? 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-300' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300'}`}>
                <span className="text-2xl">{lang.flag}</span>
                <div className="flex-1">
                  <p className="font-medium text-sm">{lang.nativeName}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {lang.name}
                  </p>
                </div>
                {language === lang.code && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
              </button>)}
          </div>

          <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              More languages coming soon
            </p>
          </div>
        </div>}
    </div>;
}