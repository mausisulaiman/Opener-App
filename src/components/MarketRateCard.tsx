import React from 'react';
import { TrendingUp, TrendingDown, Minus, MapPin, Music } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { MarketRate } from '../hooks/useMarketAnalytics';
interface MarketRateCardProps {
  rate: MarketRate;
}
export function MarketRateCard({
  rate
}: MarketRateCardProps) {
  const TrendIcon = rate.trend === 'up' ? TrendingUp : rate.trend === 'down' ? TrendingDown : Minus;
  const trendColor = rate.trend === 'up' ? 'text-green-600 dark:text-green-400' : rate.trend === 'down' ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400';
  return <Card className="p-6 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <h3 className="font-bold text-gray-900 dark:text-white">
              {rate.city}, {rate.state}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <Music className="w-4 h-4 text-gray-400" />
            <Badge variant="outline">{rate.genre}</Badge>
          </div>
        </div>
        <div className={`flex items-center gap-1 ${trendColor}`}>
          <TrendIcon className="w-5 h-5" />
          <span className="font-bold">{rate.trendPercentage}%</span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
          Average Rate
        </p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">
          ${rate.averageRate}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            Min Rate
          </p>
          <p className="text-lg font-bold text-gray-700 dark:text-gray-300">
            ${rate.minRate}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            Max Rate
          </p>
          <p className="text-lg font-bold text-gray-700 dark:text-gray-300">
            ${rate.maxRate}
          </p>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Based on {rate.sampleSize} bookings
        </p>
      </div>
    </Card>;
}