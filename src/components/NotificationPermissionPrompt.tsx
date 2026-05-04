import React, { useEffect, useState } from 'react';
import { Bell, X } from 'lucide-react';
import { usePushNotifications } from '../hooks/usePushNotifications';
import { Button } from './ui/Button';
export function NotificationPermissionPrompt() {
  const {
    permission,
    isSupported,
    requestPermission
  } = usePushNotifications();
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    // Show prompt if supported, permission is default (not asked yet),
    // and we haven't dismissed it recently
    const dismissed = localStorage.getItem('notification_prompt_dismissed');
    if (isSupported && permission === 'default' && !dismissed) {
      // Delay showing
      const timer = setTimeout(() => setIsVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSupported, permission]);
  const handleAllow = async () => {
    const granted = await requestPermission();
    if (granted) {
      setIsVisible(false);
    }
  };
  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('notification_prompt_dismissed', 'true');
  };
  if (!isVisible) return null;
  return <div className="fixed bottom-4 left-4 right-4 z-50 animate-in slide-in-from-bottom duration-500">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 border border-gray-200 dark:border-gray-700 max-w-md mx-auto">
        <div className="flex items-start gap-4">
          <div className="bg-indigo-100 dark:bg-indigo-900/30 p-3 rounded-full flex-shrink-0">
            <Bell className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">
              Don't miss out!
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Get notified about new shows in your area and updates on your
              applications.
            </p>
            <div className="flex gap-3">
              <Button size="sm" onClick={handleAllow} className="flex-1">
                Allow Notifications
              </Button>
              <Button size="sm" variant="outline" onClick={handleDismiss} className="flex-1">
                Maybe Later
              </Button>
            </div>
          </div>
          <button onClick={handleDismiss} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>;
}