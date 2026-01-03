import React, { useState } from 'react';
import { TrendingUp, Users, DollarSign, BarChart3 } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
interface PricingVariant {
  id: string;
  name: string;
  prices: {
    artist_7day: number;
    artist_30day: number;
    artist_90day: number;
    show_3day: number;
    show_7day: number;
    show_14day: number;
  };
  impressions: number;
  clicks: number;
  conversions: number;
  revenue: number;
}
const MOCK_VARIANTS: PricingVariant[] = [{
  id: 'control',
  name: 'Control (Current Pricing)',
  prices: {
    artist_7day: 49,
    artist_30day: 149,
    artist_90day: 349,
    show_3day: 29,
    show_7day: 59,
    show_14day: 99
  },
  impressions: 2450,
  clicks: 312,
  conversions: 47,
  revenue: 7003
}, {
  id: 'variant_a',
  name: 'Variant A (10% Lower)',
  prices: {
    artist_7day: 44,
    artist_30day: 134,
    artist_90day: 314,
    show_3day: 26,
    show_7day: 53,
    show_14day: 89
  },
  impressions: 2380,
  clicks: 338,
  conversions: 62,
  revenue: 8308
}, {
  id: 'variant_b',
  name: 'Variant B (15% Higher)',
  prices: {
    artist_7day: 56,
    artist_30day: 171,
    artist_90day: 401,
    show_3day: 33,
    show_7day: 68,
    show_14day: 114
  },
  impressions: 2520,
  clicks: 289,
  conversions: 38,
  revenue: 6498
}];
export function PricingABTest() {
  const [variants] = useState<PricingVariant[]>(MOCK_VARIANTS);
  const [selectedVariant, setSelectedVariant] = useState<PricingVariant | null>(null);
  const calculateCTR = (variant: PricingVariant) => {
    return (variant.clicks / variant.impressions * 100).toFixed(2);
  };
  const calculateConversionRate = (variant: PricingVariant) => {
    return (variant.conversions / variant.clicks * 100).toFixed(2);
  };
  const calculateRevenuePerImpression = (variant: PricingVariant) => {
    return (variant.revenue / variant.impressions).toFixed(2);
  };
  const winner = variants.reduce((prev, current) => current.revenue > prev.revenue ? current : prev);
  return <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center mb-2">
          <BarChart3 className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
          Featured Listing Pricing A/B Test
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Testing different price points to maximize revenue
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            Total Impressions
          </p>
          <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {variants.reduce((sum, v) => sum + v.impressions, 0).toLocaleString()}
          </p>
        </div>
        <div className="p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            Total Clicks
          </p>
          <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {variants.reduce((sum, v) => sum + v.clicks, 0).toLocaleString()}
          </p>
        </div>
        <div className="p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            Total Conversions
          </p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {variants.reduce((sum, v) => sum + v.conversions, 0)}
          </p>
        </div>
        <div className="p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            Total Revenue
          </p>
          <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            ${variants.reduce((sum, v) => sum + v.revenue, 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Variant Comparison */}
      <div className="space-y-4">
        {variants.map(variant => <div key={variant.id} onClick={() => setSelectedVariant(variant)} className={`p-5 border-2 rounded-xl transition-all cursor-pointer ${variant.id === winner.id ? 'border-green-500 bg-green-50 dark:bg-green-950/20' : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700'}`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                  {variant.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Artist 30-day: ${variant.prices.artist_30day} • Show 7-day: $
                  {variant.prices.show_7day}
                </p>
              </div>
              {variant.id === winner.id && <Badge className="bg-green-600 text-white border-none">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Winner
                </Badge>}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Impressions
                </p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {variant.impressions.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  CTR
                </p>
                <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                  {calculateCTR(variant)}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Conv. Rate
                </p>
                <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                  {calculateConversionRate(variant)}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Revenue
                </p>
                <p className="text-lg font-bold text-green-600 dark:text-green-400">
                  ${variant.revenue.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  RPM
                </p>
                <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                  ${calculateRevenuePerImpression(variant)}
                </p>
              </div>
            </div>
          </div>)}
      </div>

      {/* Recommendation */}
      <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50 rounded-lg">
        <h4 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center">
          <DollarSign className="w-4 h-4 mr-2 text-indigo-600 dark:text-indigo-400" />
          Recommendation
        </h4>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          <strong>{winner.name}</strong> is generating the highest revenue ($
          {winner.revenue.toLocaleString()}) with a conversion rate of{' '}
          {calculateConversionRate(winner)}%. Consider rolling out these prices
          to 100% of users.
        </p>
      </div>
    </Card>;
}