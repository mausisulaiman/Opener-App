import React from 'react';
import { Music, MapPin, TrendingUp, DollarSign, Calendar, Users } from 'lucide-react';
import { Card } from './ui/Card';
import { MatchScore } from '../hooks/useSmartMatching';
interface MatchScoreBreakdownProps {
  matchScore: MatchScore;
}
export function MatchScoreBreakdown({
  matchScore
}: MatchScoreBreakdownProps) {
  const categories = [{
    icon: Music,
    label: 'Genre Match',
    score: matchScore.breakdown.genreCompatibility,
    color: 'text-purple-600 dark:text-purple-400'
  }, {
    icon: MapPin,
    label: 'Location',
    score: matchScore.breakdown.locationProximity,
    color: 'text-blue-600 dark:text-blue-400'
  }, {
    icon: TrendingUp,
    label: 'Experience',
    score: matchScore.breakdown.experienceLevel,
    color: 'text-green-600 dark:text-green-400'
  }, {
    icon: DollarSign,
    label: 'Price Fit',
    score: matchScore.breakdown.priceAlignment,
    color: 'text-yellow-600 dark:text-yellow-400'
  }, {
    icon: Calendar,
    label: 'Availability',
    score: matchScore.breakdown.availabilityMatch,
    color: 'text-indigo-600 dark:text-indigo-400'
  }, {
    icon: Users,
    label: 'Audience',
    score: matchScore.breakdown.audienceMatch,
    color: 'text-pink-600 dark:text-pink-400'
  }];
  return <Card className="p-6">
      <h3 className="font-bold text-gray-900 dark:text-white mb-4">
        Match Breakdown
      </h3>

      <div className="space-y-4">
        {categories.map(category => {
        const Icon = category.icon;
        return <div key={category.label}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${category.color}`} />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {category.label}
                  </span>
                </div>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {category.score}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className={`h-2 rounded-full transition-all duration-500 ${category.score >= 80 ? 'bg-green-500' : category.score >= 60 ? 'bg-blue-500' : 'bg-yellow-500'}`} style={{
              width: `${category.score}%`
            }} />
              </div>
            </div>;
      })}
      </div>

      {matchScore.reasons.length > 0 && <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
            Why this is a good match:
          </h4>
          <ul className="space-y-2">
            {matchScore.reasons.map((reason, i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="text-green-500 mt-0.5">✓</span>
                {reason}
              </li>)}
          </ul>
        </div>}
    </Card>;
}