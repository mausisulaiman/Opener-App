import React from 'react';
import { Star, TrendingUp } from 'lucide-react';
import { ReviewStats } from '../data/mockReviews';
import { Card } from './ui/Card';
interface ReviewSummaryProps {
  stats: ReviewStats;
  userType: 'artist' | 'promoter';
}
export function ReviewSummary({
  stats,
  userType
}: ReviewSummaryProps) {
  if (stats.totalReviews === 0) {
    return <Card className="p-6">
        <div className="text-center py-8">
          <Star className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No reviews yet
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Complete shows to start receiving reviews
          </p>
        </div>
      </Card>;
  }
  const maxRatingCount = Math.max(...Object.values(stats.ratingBreakdown));
  return <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
            Reviews & Ratings
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Based on {stats.totalReviews} verified{' '}
            {stats.totalReviews === 1 ? 'review' : 'reviews'}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-4xl font-bold text-gray-900 dark:text-white">
              {stats.averageRating.toFixed(1)}
            </span>
            <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.round(stats.averageRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />)}
          </div>
        </div>
      </div>

      {/* Rating Breakdown */}
      <div className="space-y-2 mb-6">
        {[5, 4, 3, 2, 1].map(rating => {
        const count = stats.ratingBreakdown[rating as keyof typeof stats.ratingBreakdown];
        const percentage = count / stats.totalReviews * 100;
        const barWidth = maxRatingCount > 0 ? count / maxRatingCount * 100 : 0;
        return <div key={rating} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-16">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {rating}
                </span>
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              </div>
              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400 rounded-full transition-all duration-500" style={{
              width: `${barWidth}%`
            }} />
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400 w-12 text-right">
                {count}
              </span>
            </div>;
      })}
      </div>

      {/* Category Averages */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
          Category Ratings
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              Professionalism
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{
                width: `${stats.categoryAverages.professionalism / 5 * 100}%`
              }} />
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {stats.categoryAverages.professionalism.toFixed(1)}
              </span>
            </div>
          </div>

          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              Communication
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{
                width: `${stats.categoryAverages.communication / 5 * 100}%`
              }} />
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {stats.categoryAverages.communication.toFixed(1)}
              </span>
            </div>
          </div>

          {userType === 'artist' && stats.categoryAverages.performance && <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                Performance
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{
                width: `${stats.categoryAverages.performance / 5 * 100}%`
              }} />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {stats.categoryAverages.performance.toFixed(1)}
                </span>
              </div>
            </div>}

          {userType === 'promoter' && stats.categoryAverages.venueQuality && <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                Venue Quality
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{
                width: `${stats.categoryAverages.venueQuality / 5 * 100}%`
              }} />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {stats.categoryAverages.venueQuality.toFixed(1)}
                </span>
              </div>
            </div>}

          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              Punctuality
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{
                width: `${stats.categoryAverages.punctuality / 5 * 100}%`
              }} />
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {stats.categoryAverages.punctuality.toFixed(1)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Response Stats */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              Response Rate
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Replies to reviews
            </div>
          </div>
          <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {stats.responseRate}%
          </div>
        </div>
      </div>
    </Card>;
}