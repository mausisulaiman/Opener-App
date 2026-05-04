import React, { useCallback, useState } from 'react';
import { mockEmailPreferences, EmailPreferences, getEmailPreferences, getDefaultEmailPreferences } from '../data/mockEmailPreferences';
export function useEmailNotifications() {
  const [preferences, setPreferences] = useState<EmailPreferences[]>(mockEmailPreferences);
  const getPreferences = useCallback((userId: string) => {
    const userPrefs = preferences.find(p => p.userId === userId);
    return userPrefs || getDefaultEmailPreferences(userId);
  }, [preferences]);
  const updatePreferences = useCallback((userId: string, updates: Partial<EmailPreferences>) => {
    setPreferences(prev => {
      const existing = prev.find(p => p.userId === userId);
      if (existing) {
        return prev.map(p => p.userId === userId ? {
          ...p,
          ...updates,
          lastModified: new Date().toISOString()
        } : p);
      } else {
        // Create new preferences
        const newPrefs: EmailPreferences = {
          ...getDefaultEmailPreferences(userId),
          ...updates,
          lastModified: new Date().toISOString()
        };
        return [...prev, newPrefs];
      }
    });
  }, []);
  const toggleNotificationType = useCallback((userId: string, type: keyof EmailPreferences, enabled: boolean) => {
    setPreferences(prev => prev.map(p => p.userId === userId ? {
      ...p,
      [type]: {
        ...p[type as keyof EmailPreferences],
        enabled
      },
      lastModified: new Date().toISOString()
    } : p));
  }, []);
  return {
    preferences,
    getPreferences,
    updatePreferences,
    toggleNotificationType
  };
}