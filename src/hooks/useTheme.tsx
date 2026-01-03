import React, { useEffect, useState } from 'react';
type Theme = 'light' | 'dark';
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    // Check localStorage first
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as Theme;
      if (savedTheme) {
        return savedTheme;
      }
      // Fallback to system preference
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });
  useEffect(() => {
    const root = window.document.documentElement;
    // Add transitioning class for smooth effect
    root.classList.add('theme-transitioning');
    // Remove both classes first to avoid conflicts
    root.classList.remove('light', 'dark');
    // Add current theme class
    root.classList.add(theme);
    // Save to localStorage
    localStorage.setItem('theme', theme);
    // Remove transitioning class after animation completes
    const timer = setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 500);
    return () => clearTimeout(timer);
  }, [theme]);
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  return {
    theme,
    toggleTheme
  };
}