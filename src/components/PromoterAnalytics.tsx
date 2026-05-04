import React from 'react';
import { TrendingUp, Users, Clock, Target, Calendar } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { PromoterAnalytics as PromoterAnalyticsType } from '../data/mockAnalytics';
interface PromoterAnalyticsProps {
  analytics: PromoterAnalyticsType;
}
export function PromoterAnalytics({
  analytics
}: PromoterAnalyticsProps) {
  return <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
          Your Performance
        </h2>

        {/* Key Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Average Applications */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <Badge variant={analytics.averageApplicationsPerOpening > 5 ? 'success' : 'secondary'} className="text-xs">
                {analytics.averageApplicationsPerOpening > 5 ? 'High' : 'Good'}
              </Badge>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {analytics.averageApplicationsPerOpening}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Avg Applications
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              Per opening
            </div>
          </Card>

          {/* Response Time */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <Badge variant={analytics.averageResponseTime < 48 ? 'success' : 'secondary'} className="text-xs">
                {analytics.averageResponseTime < 48 ? 'Fast' : 'Good'}
              </Badge>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {Math.round(analytics.averageResponseTime / 24)}d
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Response Time
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              {analytics.averageResponseTime} hours avg
            </div>
          </Card>

          {/* Total Applications */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {analytics.totalApplicationsReceived}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Total Applications
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              All time
            </div>
          </Card>

          {/* Active Openings */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {analytics.activeOpenings}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Active Openings
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              {analytics.totalOpenings} total posted
            </div>
          </Card>
        </div>
      </div>

      {/* Opening Activity Trend */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
          Opening Activity
        </h3>
        <div className="space-y-4">
          {analytics.openingsByMonth.map(month => <div key={month.month}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {month.month}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {month.openings} openings • {month.applications} applications
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-indigo-600 dark:bg-indigo-500 h-2 rounded-full" style={{
              width: `${month.applications / 20 * 100}%`
            }} />
              </div>
            </div>)}
        </div>
      </Card>

      {/* Best Posting Times */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          📊 Best Times to Post
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Based on platform-wide data, these times get the most applications:
        </p>
        <div className="space-y-3">
          {analytics.bestPostingTimes.map((time, index) => <div key={`${time.dayOfWeek}-${time.hour}`} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    {index + 1}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {time.dayOfWeek}s at {time.hour}:00{' '}
                    {time.hour < 12 ? 'AM' : 'PM'}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Peak artist activity
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                  {time.averageApplications}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  avg apps
                </div>
              </div>
            </div>)}
        </div>
      </Card>

      {/* Insights & Tips */}
      <Card className="p-6 bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-900/50">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          💡 Insights & Tips
        </h3>
        <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
          {analytics.averageResponseTime > 48 && <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                Try responding to applications faster. Artists are 60% more
                likely to accept offers when you respond within 24 hours.
              </span>
            </li>}
          {analytics.averageApplicationsPerOpening < 4 && <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                Your openings are getting fewer applications than average. Try
                adding more details about compensation and requirements.
              </span>
            </li>}
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Openings with clear compensation details get 3x more applications
              than those without.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Post openings 2-4 weeks before the show date for optimal
              application volume.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              {analytics.mostPopularGenre} is your most popular genre. Consider
              focusing on similar acts for better matches.
            </span>
          </li>
        </ul>
      </Card>
    </div>;
}