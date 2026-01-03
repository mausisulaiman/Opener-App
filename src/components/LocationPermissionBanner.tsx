import React, { useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { Button } from './ui/Button';
import { useGeolocation } from '../hooks/useGeolocation';
export function LocationPermissionBanner() {
  const {
    permissionGranted,
    requestLocation,
    loading
  } = useGeolocation();
  const [dismissed, setDismissed] = useState(false);
  // Don't show if already granted or dismissed
  if (permissionGranted || dismissed) return null;
  return <div className="bg-indigo-600 dark:bg-indigo-900 text-white px-4 py-3 relative animate-in slide-in-from-top duration-300">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-full">
            <MapPin className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium">
            Enable location to find opening opportunities near you.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button size="sm" variant="white" onClick={requestLocation} disabled={loading} className="w-full sm:w-auto">
            {loading ? 'Locating...' : 'Allow Location'}
          </Button>
          <button onClick={() => setDismissed(true)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>;
}