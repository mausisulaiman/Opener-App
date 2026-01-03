import React from 'react';
import { DollarSign, TrendingUp, Info } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { PricingSuggestion } from '../hooks/useSmartMatching';
interface PricingSuggestionCardProps {
  suggestion: PricingSuggestion;
}
export function PricingSuggestionCard({
  suggestion
}: PricingSuggestionCardProps) {
  return <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-900/50">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
            AI Pricing Suggestion
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Based on market data and your profile
          </p>
        </div>
        <Badge className={`${suggestion.confidence >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
          {suggestion.confidence}% confident
        </Badge>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-bold text-green-600 dark:text-green-400">
            ${suggestion.marketAverage}
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            market average
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <span>
            Range: ${suggestion.suggestedMin} - ${suggestion.suggestedMax}
          </span>
        </div>
      </div>

      {/* Factors */}
      <div className="space-y-2 mb-4">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Pricing Factors
        </p>
        {Object.entries(suggestion.factors).map(([factor, value]) => <div key={factor} className="flex items-center justify-between text-sm">
            <span className="text-gray-700 dark:text-gray-300 capitalize">
              {factor.replace(/([A-Z])/g, ' $1').trim()}
            </span>
            <div className="flex items-center gap-2">
              <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                <div className="bg-green-500 h-1.5 rounded-full" style={{
              width: `${value}%`
            }} />
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 w-8 text-right">
                {Math.round(value)}%
              </span>
            </div>
          </div>)}
      </div>

      {/* Reasoning */}
      <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {suggestion.reasoning}
          </p>
        </div>
      </div>
    </Card>;
}