import React, { useState } from 'react';
import { Settings, Type, Eye, Keyboard, Globe, Volume2, X } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useAccessibility, FontSize, ContrastMode, Language } from '../hooks/useAccessibility';
export function AccessibilityMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    settings,
    updateFontSize,
    updateContrastMode,
    updateLanguage,
    toggleReducedMotion,
    toggleScreenReaderMode,
    toggleKeyboardNavigation,
    toggleClosedCaptions,
    resetSettings
  } = useAccessibility();
  const fontSizes: {
    value: FontSize;
    label: string;
  }[] = [{
    value: 'small',
    label: 'Small'
  }, {
    value: 'medium',
    label: 'Medium'
  }, {
    value: 'large',
    label: 'Large'
  }, {
    value: 'extra-large',
    label: 'Extra Large'
  }];
  const languages: {
    value: Language;
    label: string;
    flag: string;
  }[] = [{
    value: 'en',
    label: 'English',
    flag: '🇺🇸'
  }, {
    value: 'es',
    label: 'Español',
    flag: '🇪🇸'
  }, {
    value: 'fr',
    label: 'Français',
    flag: '🇫🇷'
  }, {
    value: 'de',
    label: 'Deutsch',
    flag: '🇩🇪'
  }, {
    value: 'ja',
    label: '日本語',
    flag: '🇯🇵'
  }, {
    value: 'pt',
    label: 'Português',
    flag: '🇧🇷'
  }];
  return <>
      {/* Accessibility Button */}
      <button onClick={() => setIsOpen(true)} className="fixed bottom-4 right-4 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg flex items-center justify-center z-40 transition-transform hover:scale-110" aria-label="Open accessibility settings" title="Accessibility Settings">
        <Settings className="w-6 h-6" />
      </button>

      {/* Accessibility Panel */}
      {isOpen && <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between sticky top-0 bg-white dark:bg-gray-800 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center">
                  <Settings className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Accessibility Settings
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Customize your experience
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" aria-label="Close accessibility settings">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Font Size */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Type className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Font Size
                  </h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {fontSizes.map(size => <button key={size.value} onClick={() => updateFontSize(size.value)} className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${settings.fontSize === size.value ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`} aria-label={`Set font size to ${size.label}`} aria-pressed={settings.fontSize === size.value}>
                      {size.label}
                    </button>)}
                </div>
              </div>

              {/* Contrast Mode */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Eye className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Contrast Mode
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => updateContrastMode('normal')} className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${settings.contrastMode === 'normal' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`} aria-label="Set normal contrast" aria-pressed={settings.contrastMode === 'normal'}>
                    Normal
                  </button>
                  <button onClick={() => updateContrastMode('high')} className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${settings.contrastMode === 'high' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`} aria-label="Set high contrast" aria-pressed={settings.contrastMode === 'high'}>
                    High Contrast
                  </button>
                </div>
              </div>

              {/* Language */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Globe className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Language
                  </h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {languages.map(lang => <button key={lang.value} onClick={() => updateLanguage(lang.value)} className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${settings.language === lang.value ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`} aria-label={`Set language to ${lang.label}`} aria-pressed={settings.language === lang.value}>
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>)}
                </div>
              </div>

              {/* Toggle Options */}
              <div className="space-y-3">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Keyboard className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  Additional Options
                </h3>

                <label className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Reduced Motion
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Minimize animations
                    </p>
                  </div>
                  <input type="checkbox" checked={settings.reducedMotion} onChange={toggleReducedMotion} className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500" aria-label="Toggle reduced motion" />
                </label>

                <label className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Screen Reader Mode
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Enhanced ARIA labels
                    </p>
                  </div>
                  <input type="checkbox" checked={settings.screenReaderMode} onChange={toggleScreenReaderMode} className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500" aria-label="Toggle screen reader mode" />
                </label>

                <label className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Keyboard Navigation
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Full keyboard support
                    </p>
                  </div>
                  <input type="checkbox" checked={settings.keyboardNavigationEnabled} onChange={toggleKeyboardNavigation} className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500" aria-label="Toggle keyboard navigation" />
                </label>

                <label className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Closed Captions
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        For video content
                      </p>
                    </div>
                  </div>
                  <input type="checkbox" checked={settings.closedCaptionsEnabled} onChange={toggleClosedCaptions} className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500" aria-label="Toggle closed captions" />
                </label>
              </div>

              {/* Reset Button */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button onClick={resetSettings} variant="outline" fullWidth aria-label="Reset all accessibility settings to default">
                  Reset to Default
                </Button>
              </div>
            </div>
          </Card>
        </div>}
    </>;
}