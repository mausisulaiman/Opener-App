import React, { useEffect, useState } from 'react';
import { X, Download, Smartphone } from 'lucide-react';
import { Button } from './ui/Button';
export function MobileAppBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    // Check if mobile device
    const checkMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    setIsMobile(checkMobile);
    // Check if banner was dismissed
    const dismissed = localStorage.getItem('mobile_app_banner_dismissed');
    if (!dismissed && checkMobile) {
      setIsVisible(true);
    }
  }, []);
  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('mobile_app_banner_dismissed', 'true');
  };
  const handleDownload = () => {
    // Detect iOS or Android
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    const url = isIOS ? 'https://apps.apple.com/app/opener' : 'https://play.google.com/store/apps/details?id=com.opener';
    window.open(url, '_blank');
    handleDismiss();
  };
  if (!isVisible || !isMobile) return null;
  return <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 shadow-2xl animate-slide-up">
      <div className="flex items-center gap-4 max-w-4xl mx-auto">
        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
          <Smartphone className="w-6 h-6 text-indigo-600" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-sm mb-1">Get the Opener App</h3>
          <p className="text-xs text-indigo-100">
            Quick apply, push notifications, and offline mode
          </p>
        </div>

        <Button onClick={handleDownload} size="sm" className="bg-white text-indigo-600 hover:bg-gray-100 border-none flex-shrink-0">
          <Download className="w-4 h-4 mr-1" />
          Download
        </Button>

        <button onClick={handleDismiss} className="p-2 hover:bg-white/10 rounded-lg flex-shrink-0">
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>;
}