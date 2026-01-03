import React, { useEffect, useState } from 'react';
export interface NotificationSettings {
  email: {
    enabled: boolean;
    newOpenings: boolean;
    applications: boolean;
    messages: boolean;
    showReminders: boolean;
  };
  frequency: 'instant' | 'daily' | 'weekly';
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
  };
}
const defaultSettings: NotificationSettings = {
  email: {
    enabled: true,
    newOpenings: true,
    applications: true,
    messages: true,
    showReminders: true
  },
  frequency: 'instant',
  quietHours: {
    enabled: false,
    start: '22:00',
    end: '08:00'
  }
};
export function useNotificationSettings() {
  const [settings, setSettings] = useState<NotificationSettings>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('opener_notification_settings');
      if (saved) {
        return JSON.parse(saved);
      }
    }
    return defaultSettings;
  });
  useEffect(() => {
    localStorage.setItem('opener_notification_settings', JSON.stringify(settings));
  }, [settings]);
  const updateEmailSettings = (key: keyof NotificationSettings['email'], value: boolean) => {
    setSettings(prev => ({
      ...prev,
      email: {
        ...prev.email,
        [key]: value
      }
    }));
  };
  const updateFrequency = (frequency: NotificationSettings['frequency']) => {
    setSettings(prev => ({
      ...prev,
      frequency
    }));
  };
  const updateQuietHours = (quietHours: Partial<NotificationSettings['quietHours']>) => {
    setSettings(prev => ({
      ...prev,
      quietHours: {
        ...prev.quietHours,
        ...quietHours
      }
    }));
  };
  return {
    settings,
    updateEmailSettings,
    updateFrequency,
    updateQuietHours
  };
}