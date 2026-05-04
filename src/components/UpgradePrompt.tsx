import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Award, Medal, Trophy, Crown, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { SubscriptionTier } from '../data/mockUsers';
interface UpgradePromptProps {
  featureName: string;
  requiredTier: SubscriptionTier;
  description?: string;
  compact?: boolean;
}
export function UpgradePrompt({
  featureName,
  requiredTier,
  description,
  compact = false
}: UpgradePromptProps) {
  const getTierIcon = () => {
    switch (requiredTier) {
      case 'bronze':
        return <Award className="w-5 h-5 text-orange-600" />;
      case 'silver':
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 'gold':
        return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 'platinum':
        return <Crown className="w-5 h-5 text-purple-500" />;
    }
  };
  const getTierColor = () => {
    switch (requiredTier) {
      case 'bronze':
        return 'text-orange-600 dark:text-orange-400';
      case 'silver':
        return 'text-gray-600 dark:text-gray-400';
      case 'gold':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'platinum':
        return 'text-purple-600 dark:text-purple-400';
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
  if (compact) {
    return <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-between group hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
            <Lock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900 dark:text-white">
              {featureName}
            </h4>
            <p className={`text-xs ${getTierColor()} flex items-center gap-1`}>
              {getTierIcon()}
              Available on{' '}
              {requiredTier.charAt(0).toUpperCase() + requiredTier.slice(1)}{' '}
              plan
            </p>
          </div>
        </div>
        <Link to="/pricing">
          <Button size="sm" variant="outline" className={`${getTierColor()} border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800`}>
            Upgrade
          </Button>
        </Link>
      </div>;
  }
  return <Card className="relative overflow-hidden border-2 border-dashed border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center text-center p-8">
        <div className={`w-12 h-12 bg-gradient-to-br ${getTierGradient()} rounded-full flex items-center justify-center mb-4 shadow-lg`}>
          {getTierIcon()}
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Unlock {featureName}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 max-w-sm mb-6">
          {description || `Upgrade to the ${requiredTier.charAt(0).toUpperCase() + requiredTier.slice(1)} plan to access this feature and more.`}
        </p>

        <Link to="/pricing">
          <Button className={`bg-gradient-to-r ${getTierGradient()} border-none shadow-lg hover:shadow-xl transition-all`}>
            View Plans <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </Card>;
}