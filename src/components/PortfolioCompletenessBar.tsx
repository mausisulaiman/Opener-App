import React from 'react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';
import { PortfolioCompleteness } from '../data/mockPortfolioRequirements';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
interface PortfolioCompletenessBarProps {
  completeness: PortfolioCompleteness;
  onViewDetails?: () => void;
  compact?: boolean;
}
export function PortfolioCompletenessBar({
  completeness,
  onViewDetails,
  compact = false
}: PortfolioCompletenessBarProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  const getScoreTextColor = (score: number) => {
    if (score >= 90) return 'text-green-600 dark:text-green-400';
    if (score >= 70) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };
  if (compact) {
    return <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            Portfolio Completeness
          </span>
          <span className={`font-bold ${getScoreTextColor(completeness.completenessScore)}`}>
            {completeness.completenessScore}%
          </span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div className={`h-full ${getScoreColor(completeness.completenessScore)} transition-all duration-500`} style={{
          width: `${completeness.completenessScore}%`
        }} />
        </div>
        {!completeness.canApply && <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Complete your profile to apply (minimum 70%)
          </p>}
      </div>;
  }
  return <Card className={`p-6 ${!completeness.canApply ? 'border-yellow-200 dark:border-yellow-900/50 bg-yellow-50/50 dark:bg-yellow-900/10' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
            Portfolio Completeness
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {completeness.isComplete ? 'Your profile is complete!' : `${completeness.missingRequired.length} required items missing`}
          </p>
        </div>
        <div className="text-right">
          <div className={`text-3xl font-bold ${getScoreTextColor(completeness.completenessScore)}`}>
            {completeness.completenessScore}%
          </div>
          {completeness.isComplete ? <CheckCircle className="w-5 h-5 text-green-500 ml-auto mt-1" /> : <AlertCircle className="w-5 h-5 text-yellow-500 ml-auto mt-1" />}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div className={`h-full ${getScoreColor(completeness.completenessScore)} transition-all duration-500`} style={{
          width: `${completeness.completenessScore}%`
        }} />
        </div>
      </div>

      {/* Missing Items */}
      {completeness.missingRequired.length > 0 && <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/50 rounded-lg">
          <div className="flex items-start gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-yellow-900 dark:text-yellow-100 mb-1">
                Required Items Missing
              </p>
              <ul className="text-xs text-yellow-800 dark:text-yellow-200 space-y-1">
                {completeness.missingRequired.map((item, i) => <li key={i}>• {item}</li>)}
              </ul>
            </div>
          </div>
        </div>}

      {completeness.missingOptional.length > 0 && <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-1">
                Optional Items (Recommended)
              </p>
              <ul className="text-xs text-blue-800 dark:text-blue-200 space-y-1">
                {completeness.missingOptional.map((item, i) => <li key={i}>• {item}</li>)}
              </ul>
            </div>
          </div>
        </div>}

      {/* Status Message */}
      {!completeness.canApply && <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 rounded-lg mb-4">
          <p className="text-sm text-red-800 dark:text-red-200">
            <strong>Cannot apply yet:</strong> You need at least 70% profile
            completeness to apply to opportunities. Complete the required items
            above.
          </p>
        </div>}

      {completeness.canApply && !completeness.isComplete && <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50 rounded-lg mb-4">
          <p className="text-sm text-green-800 dark:text-green-200">
            <strong>Good to go!</strong> You can apply to opportunities.
            Complete optional items to improve your profile further.
          </p>
        </div>}

      {onViewDetails && <Button variant="outline" size="sm" fullWidth onClick={onViewDetails}>
          View Details & Complete Profile
        </Button>}
    </Card>;
}