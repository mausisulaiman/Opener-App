import React from 'react';
import { Check, X, Award, Medal, Trophy, Crown } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { PlanFeature } from '../hooks/useSubscription';
import { SubscriptionTier, BillingCycle } from '../data/mockUsers';
interface SubscriptionCardProps {
  id: SubscriptionTier;
  name: string;
  price: number;
  period: BillingCycle;
  description: string;
  features: PlanFeature[];
  isCurrentPlan: boolean;
  isPopular?: boolean;
  onSelect: () => void;
  isLoading?: boolean;
}
export function SubscriptionCard({
  id,
  name,
  price,
  period,
  description,
  features,
  isCurrentPlan,
  isPopular,
  onSelect,
  isLoading
}: SubscriptionCardProps) {
  // Icon based on tier
  const getTierIcon = () => {
    switch (id) {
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
  // Gradient based on tier
  const getTierGradient = () => {
    switch (id) {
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
  return <Card className={`relative flex flex-col h-full transition-all duration-300 ${isPopular ? 'border-2 border-yellow-500 shadow-xl scale-105 z-10' : 'border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}>
      {isPopular && <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-none px-4 py-1 shadow-lg">
            Most Popular
          </Badge>
        </div>}

      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            {getTierIcon()}
            {id === 'bronze' ? 'Free' : name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 min-h-[40px]">
            {description}
          </p>
        </div>

        <div className="mb-6">
          <div className="flex items-baseline">
            <span className="text-4xl font-bold text-gray-900 dark:text-white">
              ${price.toLocaleString()}
            </span>
            <span className="text-gray-500 dark:text-gray-400 ml-2">
              /{period === 'monthly' ? 'mo' : 'yr'}
            </span>
          </div>
          {period === 'annual' && price > 0 && <p className="text-xs text-green-600 dark:text-green-400 mt-1 font-medium">
              ${(price / 12).toFixed(0)}/month billed annually
            </p>}
        </div>

        <ul className="space-y-3 mb-8 flex-1">
          {features.map((feature, index) => <li key={index} className="flex items-start text-sm">
              {feature.included ? <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" /> : <X className="w-5 h-5 text-gray-300 dark:text-gray-600 mr-3 flex-shrink-0" />}
              <span className={feature.included ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400 dark:text-gray-500'}>
                {feature.text}
              </span>
            </li>)}
        </ul>

        <Button onClick={onSelect} disabled={isCurrentPlan || isLoading} variant={isPopular ? 'primary' : 'outline'} fullWidth className={isPopular ? `bg-gradient-to-r ${getTierGradient()} border-none` : ''}>
          {isCurrentPlan ? 'Current Plan' : id === 'bronze' ? 'Start Free Today!' : `Upgrade to ${name}`}
        </Button>
      </div>
    </Card>;
}