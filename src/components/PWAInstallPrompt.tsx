import React, { useEffect, useState } from 'react';
/**
 * PWA Install Prompt
 *
 * Prompts users to install the app as a PWA
 */

import { X, Download, Smartphone } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { showInstallPrompt, isAppInstalled } from '../lib/pwa';
export function PWAInstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  useEffect(() => {
    // Check if already installed
    setIsInstalled(isAppInstalled());
    // Listen for install availability
    const handleInstallAvailable = () => {
      // Don't show if already dismissed
      const dismissed = localStorage.getItem('pwa-install-dismissed');
      if (!dismissed && !isAppInstalled()) {
        setShowPrompt(true);
      }
    };
    window.addEventListener('pwa-install-available', handleInstallAvailable);
    return () => {
      window.removeEventListener('pwa-install-available', handleInstallAvailable);
    };
  }, []);
  const handleInstall = async () => {
    const accepted = await showInstallPrompt();
    if (accepted) {
      setShowPrompt(false);
      setIsInstalled(true);
    }
  };
  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('pwa-install-dismissed', 'true');
  };
  if (isInstalled || !showPrompt) {
    return null;
  }
  return <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50 animate-slide-up">
      <Card className="p-6 shadow-2xl border-2 border-indigo-500">
        <button onClick={handleDismiss} className="absolute top-3 right-3 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Dismiss">
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <Smartphone className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              Install Opener App
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Get the full experience with offline access, push notifications,
              and faster loading.
            </p>

            <div className="flex gap-2">
              <Button onClick={handleInstall} variant="primary" size="sm" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Install
              </Button>
              <Button onClick={handleDismiss} variant="ghost" size="sm">
                Not now
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>;
}
/**
 * PWA Update Prompt
 */
export function PWAUpdatePrompt() {
  const [showUpdate, setShowUpdate] = useState(false);
  useEffect(() => {
    const handleUpdate = () => {
      setShowUpdate(true);
    };
    window.addEventListener('pwa-update-available', handleUpdate);
    return () => {
      window.removeEventListener('pwa-update-available', handleUpdate);
    };
  }, []);
  const handleUpdate = () => {
    window.location.reload();
  };
  if (!showUpdate) {
    return null;
  }
  return <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-slide-down">
      <Card className="p-4 shadow-xl border-2 border-green-500 flex items-center gap-4">
        <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
          <Download className="w-5 h-5 text-green-600 dark:text-green-400" />
        </div>

        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            New version available!
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Update now to get the latest features
          </p>
        </div>

        <Button onClick={handleUpdate} variant="primary" size="sm">
          Update
        </Button>
      </Card>
    </div>;
}