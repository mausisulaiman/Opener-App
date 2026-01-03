import React from 'react';
import { CheckCircle, XCircle, TrendingUp, Award } from 'lucide-react';
import { CompletionStats, getReliabilityBadge } from '../data/mockCompletionTracking';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
interface CompletionRateCardProps {
  stats: CompletionStats;
  compact?: boolean;
}
export function CompletionRateCard({
  stats,
  compact = false
}: CompletionRateCardProps) {
  const reliabilityBadge = getReliabilityBadge(stats.reliabilityScore);
  if (compact) {
    return <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Completion Rate
          </span>
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {stats.completionRate.toFixed(1)}%
          </span>
        </div>
        <Badge variant="default" className={reliabilityBadge.color}>
          {reliabilityBadge.icon} {reliabilityBadge.label}
        </Badge>
      </div>;
  }
  return <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
            Reliability Score
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Based on {stats.totalShows} total shows
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.reliabilityScore}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            out of 100
          </div>
        </div>
      </div>

      <Badge variant="default" className={`${reliabilityBadge.color} mb-4`}>
        {reliabilityBadge.icon} {reliabilityBadge.label}
      </Badge>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span className="text-xs text-gray-600 dark:text-gray-400">
              Completed
            </span>
          </div>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {stats.completed}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-500">
            {stats.completionRate.toFixed(1)}%
          </div>
        </div>

        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span className="text-xs text-gray-600 dark:text-gray-400">
              No-Shows
            </span>
          </div>
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">
            {stats.noShows}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-500">
            {stats.noShowRate.toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Streak */}
      {stats.currentStreak > 0 && <div className="p-3 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg border border-yellow-200 dark:border-yellow-900/50">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
            <span className="text-sm font-semibold text-yellow-900 dark:text-yellow-100">
              Current Streak
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {stats.currentStreak}
            </span>
            <span className="text-sm text-yellow-700 dark:text-yellow-300">
              consecutive shows
            </span>
          </div>
          {stats.longestStreak > stats.currentStreak && <div className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">
              Best: {stats.longestStreak} shows
            </div>}
        </div>}

      {/* Additional Stats */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-600 dark:text-gray-400">Cancelled:</span>
          <span className="ml-2 font-medium text-gray-900 dark:text-white">
            {stats.cancelled}
          </span>
        </div>
        <div>
          <span className="text-gray-600 dark:text-gray-400">Disputed:</span>
          <span className="ml-2 font-medium text-gray-900 dark:text-white">
            {stats.disputed}
          </span>
        </div>
      </div>
    </Card>;
}