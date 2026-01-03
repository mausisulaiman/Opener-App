import React, { useEffect, useState } from 'react';
export function usePushNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isSupported, setIsSupported] = useState(false);
  useEffect(() => {
    if ('Notification' in window) {
      setIsSupported(true);
      setPermission(Notification.permission);
    }
  }, []);
  const requestPermission = async () => {
    if (!isSupported) return false;
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result === 'granted') {
        // In a real app, get push subscription token here
        // const registration = await navigator.serviceWorker.ready;
        // const subscription = await registration.pushManager.subscribe(...)
        console.log('Notification permission granted');
      }
      return result === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission', error);
      return false;
    }
  };
  const sendLocalNotification = (title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };
  return {
    permission,
    isSupported,
    requestPermission,
    sendLocalNotification
  };
}