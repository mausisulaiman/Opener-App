import React from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
interface UpgradeSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  fromTier: 'free' | 'basic' | 'pro';
  toTier: 'basic' | 'pro' | 'enterprise';
  newFeatures: string[];
}
export function UpgradeSuccessModal({
  isOpen,
  onClose,
  fromTier,
  toTier,
  newFeatures
}: UpgradeSuccessModalProps) {
  if (!isOpen) return null;
  const tierNames = {
    free: 'Free',
    basic: 'Basic',
    pro: 'Pro',
    enterprise: 'Enterprise'
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-lg w-full animate-in zoom-in-95 duration-200">
        {/* Celebration Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-indigo-500 to-purple-600 p-8 text-center">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cGF0aCBkPSJNLTEwIDMwaDYwdjJoLTYweiIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNhKSIvPjwvc3ZnPg==')] opacity-20" />
          <div className="relative">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Welcome to {tierNames[toTier]}!
            </h2>
            <p className="text-indigo-100">
              Your account has been upgraded successfully
            </p>
          </div>
        </div>

        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors z-10">
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Content */}
        <div className="p-8">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              New Features Unlocked
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You now have access to these powerful features:
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-3 mb-6">
            {newFeatures.map((feature, index) => <div key={index} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50 rounded-lg animate-in slide-in-from-left duration-300" style={{
            animationDelay: `${index * 100}ms`
          }}>
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {feature}
                </span>
              </div>)}
          </div>

          {/* Upgrade Badge */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <Badge variant="outline" className="text-gray-500 dark:text-gray-400">
              {tierNames[fromTier]}
            </Badge>
            <span className="text-gray-400">→</span>
            <Badge variant="default" className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-none">
              {tierNames[toTier]}
            </Badge>
          </div>

          {/* CTA */}
          <Button onClick={onClose} fullWidth>
            Start Exploring
          </Button>
        </div>
      </div>
    </div>;
}