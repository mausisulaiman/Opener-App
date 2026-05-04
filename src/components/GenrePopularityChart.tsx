import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { GenrePopularity } from '../hooks/useMarketAnalytics';
interface GenrePopularityChartProps {
  genres: GenrePopularity[];
}
export function GenrePopularityChart({
  genres
}: GenrePopularityChartProps) {
  return <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
          Genre Popularity
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Trending genres in your market
        </p>
      </div>

      <div className="space-y-4">
        {genres.map((genre, i) => {
        const TrendIcon = genre.trend === 'rising' ? TrendingUp : genre.trend === 'falling' ? TrendingDown : Minus;
        const trendColor = genre.trend === 'rising' ? 'text-green-600 dark:text-green-400' : genre.trend === 'falling' ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400';
        return <div key={i} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-600 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {genre.genre}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {genre.bookingsLastMonth} bookings last month
                    </p>
                  </div>
                </div>
                <div className={`flex items-center gap-1 ${trendColor}`}>
                  <TrendIcon className="w-4 h-4" />
                  <span className="font-bold text-sm">{genre.growthRate}%</span>
                </div>
              </div>

              {/* Popularity Bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                  <span>Popularity</span>
                  <span>{genre.popularity}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500" style={{
                width: `${genre.popularity}%`
              }} />
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">
                      Avg Rate:{' '}
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      ${genre.averageRate}
                    </span>
                  </div>
                </div>
                <Badge className={genre.trend === 'rising' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : genre.trend === 'falling' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}>
                  {genre.trend}
                </Badge>
              </div>
            </div>;
      })}
      </div>
    </Card>;
}