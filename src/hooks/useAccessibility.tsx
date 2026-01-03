import React, { useEffect, useState, createContext, useContext } from 'react';
export type FontSize = 'small' | 'medium' | 'large' | 'extra-large';
export type ContrastMode = 'normal' | 'high';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'pt';
interface AccessibilitySettings {
  fontSize: FontSize;
  contrastMode: ContrastMode;
  language: Language;
  reducedMotion: boolean;
  screenReaderMode: boolean;
  keyboardNavigationEnabled: boolean;
  closedCaptionsEnabled: boolean;
}
interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateFontSize: (size: FontSize) => void;
  updateContrastMode: (mode: ContrastMode) => void;
  updateLanguage: (lang: Language) => void;
  toggleReducedMotion: () => void;
  toggleScreenReaderMode: () => void;
  toggleKeyboardNavigation: () => void;
  toggleClosedCaptions: () => void;
  resetSettings: () => void;
}
const defaultSettings: AccessibilitySettings = {
  fontSize: 'medium',
  contrastMode: 'normal',
  language: 'en',
  reducedMotion: false,
  screenReaderMode: false,
  keyboardNavigationEnabled: true,
  closedCaptionsEnabled: false
};
const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);
export function AccessibilityProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    const stored = localStorage.getItem('opener_accessibility');
    if (stored) {
      try {
        return {
          ...defaultSettings,
          ...JSON.parse(stored)
        };
      } catch (e) {
        return defaultSettings;
      }
    }
    return defaultSettings;
  });
  // Apply settings to document
  useEffect(() => {
    const root = document.documentElement;
    // Font size
    const fontSizeMap: Record<FontSize, string> = {
      small: '14px',
      medium: '16px',
      large: '18px',
      'extra-large': '20px'
    };
    root.style.fontSize = fontSizeMap[settings.fontSize];
    // Contrast mode
    if (settings.contrastMode === 'high') {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    // Reduced motion
    if (settings.reducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }
    // Screen reader mode
    if (settings.screenReaderMode) {
      root.classList.add('screen-reader-mode');
    } else {
      root.classList.remove('screen-reader-mode');
    }
    // Language
    root.setAttribute('lang', settings.language);
    // Save to localStorage
    localStorage.setItem('opener_accessibility', JSON.stringify(settings));
  }, [settings]);
  // Detect system preferences
  useEffect(() => {
    // Check for prefers-reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches && !localStorage.getItem('opener_accessibility')) {
      setSettings(prev => ({
        ...prev,
        reducedMotion: true
      }));
    }
    // Check for prefers-contrast
    const contrastQuery = window.matchMedia('(prefers-contrast: high)');
    if (contrastQuery.matches && !localStorage.getItem('opener_accessibility')) {
      setSettings(prev => ({
        ...prev,
        contrastMode: 'high'
      }));
    }
  }, []);
  const updateFontSize = (size: FontSize) => {
    setSettings(prev => ({
      ...prev,
      fontSize: size
    }));
  };
  const updateContrastMode = (mode: ContrastMode) => {
    setSettings(prev => ({
      ...prev,
      contrastMode: mode
    }));
  };
  const updateLanguage = (lang: Language) => {
    setSettings(prev => ({
      ...prev,
      language: lang
    }));
  };
  const toggleReducedMotion = () => {
    setSettings(prev => ({
      ...prev,
      reducedMotion: !prev.reducedMotion
    }));
  };
  const toggleScreenReaderMode = () => {
    setSettings(prev => ({
      ...prev,
      screenReaderMode: !prev.screenReaderMode
    }));
  };
  const toggleKeyboardNavigation = () => {
    setSettings(prev => ({
      ...prev,
      keyboardNavigationEnabled: !prev.keyboardNavigationEnabled
    }));
  };
  const toggleClosedCaptions = () => {
    setSettings(prev => ({
      ...prev,
      closedCaptionsEnabled: !prev.closedCaptionsEnabled
    }));
  };
  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.removeItem('opener_accessibility');
  };
  return <AccessibilityContext.Provider value={{
    settings,
    updateFontSize,
    updateContrastMode,
    updateLanguage,
    toggleReducedMotion,
    toggleScreenReaderMode,
    toggleKeyboardNavigation,
    toggleClosedCaptions,
    resetSettings
  }}>
      {children}
    </AccessibilityContext.Provider>;
}
export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}