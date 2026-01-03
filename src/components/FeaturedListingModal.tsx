import React, { useState } from 'react';
import { X, Star, TrendingUp, Zap, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { useFeaturedListings, FeaturedListingPlan } from '../hooks/useFeaturedListings';
interface FeaturedListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'artist_profile' | 'show_listing';
  userId: string;
  onSuccess?: () => void;
}
export function FeaturedListingModal({
  isOpen,
  onClose,
  type,
  userId,
  onSuccess
}: FeaturedListingModalProps) {
  const {
    purchaseFeaturedListing,
    ARTIST_FEATURED_PLANS,
    SHOW_FEATURED_PLANS
  } = useFeaturedListings();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const plans = type === 'artist_profile' ? ARTIST_FEATURED_PLANS : SHOW_FEATURED_PLANS;
  const title = type === 'artist_profile' ? 'Feature Your Profile' : 'Promote Your Show';
  const subtitle = type === 'artist_profile' ? 'Get discovered by more promoters and land more gigs' : 'Get more quality applications from talented artists';
  const handlePurchase = async () => {
    if (!selectedPlan) return;
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate payment
    await purchaseFeaturedListing(userId, type, selectedPlan);
    setIsProcessing(false);
    if (onSuccess) onSuccess();
    onClose();
  };
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-t-2xl z-10">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors text-white">
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{title}</h2>
              <p className="text-indigo-100">{subtitle}</p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="p-6 bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-950/20 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Why Feature Your {type === 'artist_profile' ? 'Profile' : 'Show'}?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white text-sm">
                  10x More Views
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Featured listings get 10x more impressions
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white text-sm">
                  Priority Placement
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Top of search results and browse pages
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-pink-600 dark:text-pink-400" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white text-sm">
                  Better Results
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {type === 'artist_profile' ? 'More booking opportunities' : 'Higher quality applications'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className="p-6">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Plan
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map(plan => <Card key={plan.id} className={`p-6 cursor-pointer transition-all relative ${selectedPlan === plan.id ? 'ring-2 ring-indigo-600 shadow-lg scale-105' : 'hover:shadow-md'} ${plan.popular ? 'border-indigo-500 dark:border-indigo-600' : ''}`} onClick={() => setSelectedPlan(plan.id)}>
                {plan.popular && <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
                    Most Popular
                  </Badge>}

                <div className="text-center mb-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                    {plan.name}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      ${plan.price}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      / {plan.duration} days
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    ${(plan.price / plan.duration).toFixed(2)}/day
                  </p>
                </div>

                <ul className="space-y-2">
                  {plan.features.map((feature, i) => <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </li>)}
                </ul>

                {selectedPlan === plan.id && <div className="mt-4 p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-center">
                    <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                      Selected
                    </p>
                  </div>}
              </Card>)}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              💳 Secure payment • Cancel anytime
            </p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handlePurchase} disabled={!selectedPlan || isProcessing} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none min-w-[140px]">
                {isProcessing ? 'Processing...' : `Purchase ${selectedPlan ? `$${plans.find(p => p.id === selectedPlan)?.price}` : ''}`}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>;
}