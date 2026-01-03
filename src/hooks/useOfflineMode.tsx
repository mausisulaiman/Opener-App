import React, { useEffect, useState } from 'react';
export function useOfflineMode() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [lastSync, setLastSync] = useState<Date | null>(new Date());
  const [pendingActions, setPendingActions] = useState<number>(0);
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      // Simulate sync
      setTimeout(() => {
        setLastSync(new Date());
        setPendingActions(0);
      }, 2000);
    };
    const handleOffline = () => {
      setIsOffline(true);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  const queueAction = (action: string, payload: any) => {
    if (isOffline) {
      setPendingActions(prev => prev + 1);
      // In a real app, store in IndexedDB
      console.log('Queued offline action:', action, payload);
      return true; // Queued
    }
    return false; // Not queued, proceed immediately
  };
  return {
    isOffline,
    lastSync,
    pendingActions,
    queueAction
  };
}