import React from 'react';
import { X, Award, Medal, Trophy, Crown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/Button';
import { SubscriptionTier } from '../data/mockUsers';
interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  featureName: string;
  requiredTier: SubscriptionTier;
  description?: string;
}
export function UpgradeModal({
  isOpen,
  onClose,
  featureName,
  requiredTier,
  description
}: UpgradeModalProps) {
  if (!isOpen) return null;
  const getTierIcon = () => {
    switch (requiredTier) {
      case 'bronze':
        return <Award className="w-12 h-12 text-orange-600" />;
      case 'silver':
        return <Medal className="w-12 h-12 text-gray-400" />;
      case 'gold':
        return <Trophy className="w-12 h-12 text-yellow-500" />;
      case 'platinum':
        return <Crown className="w-12 h-12 text-purple-500" />;
    }
  };
  const getTierGradient = () => {
    switch (requiredTier) {
      case 'bronze':
        return 'from-orange-600 to-orange-800';
      case 'silver':
        return 'from-gray-400 to-gray-600';
      case 'gold':
        return 'from-yellow-500 to-orange-500';
      case 'platinum':
        return 'from-purple-600 to-indigo-600';
    }
  };
  return <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-in fade-in duration-200" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 pointer-events-auto animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
          {/* Close button */}
          <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <X className="w-5 h-5" />
          </button>

          {/* Content */}
          <div className="text-center">
            <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${getTierGradient()} flex items-center justify-center shadow-lg`}>
              {getTierIcon()}
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Upgrade to{' '}
              {requiredTier.charAt(0).toUpperCase() + requiredTier.slice(1)}
            </h2>

            <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
              Unlock <span className="font-semibold">{featureName}</span>
            </p>

            <p className="text-gray-600 dark:text-gray-400 mb-8">
              {description || `This feature is available on the ${requiredTier.charAt(0).toUpperCase() + requiredTier.slice(1)} plan and above. Upgrade now to access this and many more premium features.`}
            </p>

            <div className="flex flex-col gap-3">
              <Link to="/pricing" onClick={onClose}>
                <Button fullWidth className={`bg-gradient-to-r ${getTierGradient()} border-none shadow-lg hover:shadow-xl transition-all`}>
                  View Plans <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Button fullWidth variant="ghost" onClick={onClose}>
                Maybe Later
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>;
}