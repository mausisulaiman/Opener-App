import React from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';
import { useOfflineMode } from '../hooks/useOfflineMode';
export function OfflineModeBanner() {
  const {
    isOffline,
    pendingActions
  } = useOfflineMode();
  if (!isOffline) return null;
  return <div className="bg-gray-900 text-white px-4 py-2 flex items-center justify-between text-sm sticky top-0 z-50">
      <div className="flex items-center">
        <WifiOff className="w-4 h-4 mr-2 text-gray-400" />
        <span>You are offline. Viewing cached content.</span>
      </div>
      {pendingActions > 0 && <div className="flex items-center text-xs bg-gray-800 px-2 py-1 rounded">
          <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
          {pendingActions} actions queued
        </div>}
    </div>;
}