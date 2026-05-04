import React from 'react';
import { TrendingUp, Eye, CheckCircle, Clock, Award } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { ArtistAnalytics as ArtistAnalyticsType } from '../data/mockAnalytics';
interface ArtistAnalyticsProps {
  analytics: ArtistAnalyticsType;
}
export function ArtistAnalytics({
  analytics
}: ArtistAnalyticsProps) {
  return <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
          Your Performance
        </h2>

        {/* Key Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Acceptance Rate */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <Badge variant="success" className="text-xs">
                {analytics.acceptanceRate > 20 ? 'Great' : 'Good'}
              </Badge>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {analytics.acceptanceRate}%
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Acceptance Rate
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              {analytics.acceptedApplications} of {analytics.totalApplications}{' '}
              applications
            </div>
          </Card>

          {/* Profile Views */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <Badge variant="secondary" className="text-xs">
                +{analytics.profileViewsThisMonth} this month
              </Badge>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {analytics.profileViews}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Profile Views
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              All time
            </div>
          </Card>

          {/* Response Time */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <Badge variant="outline" className="text-xs">
                Avg
              </Badge>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {Math.round(analytics.averageResponseTime / 24)}d
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Avg Response Time
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              {analytics.averageResponseTime} hours
            </div>
          </Card>

          {/* Most Successful Genre */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {analytics.mostSuccessfulGenre}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Top Genre
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              Most acceptances
            </div>
          </Card>
        </div>
      </div>

      {/* Application Trend */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
          Application Activity
        </h3>
        <div className="space-y-4">
          {analytics.applicationsByMonth.map(month => <div key={month.month}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {month.month}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {month.applications} applications • {month.accepted} accepted
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-indigo-600 dark:bg-indigo-500 h-2 rounded-full relative" style={{
              width: `${month.applications / 10 * 100}%`
            }}>
                  <div className="absolute top-0 left-0 bg-green-500 h-2 rounded-full" style={{
                width: `${month.accepted / month.applications * 100}%`
              }} />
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
          {analytics.acceptanceRate < 20 && <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                Your acceptance rate is below average. Try tailoring your
                applications to better match the opening's genre and
                requirements.
              </span>
            </li>}
          {analytics.profileViewsThisMonth > 50 && <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                Great job! Your profile is getting lots of views this month.
                Keep your bio and music links updated.
              </span>
            </li>}
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Most openings are posted on Monday and Tuesday mornings. Check the
              feed early in the week for the best opportunities.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Applications submitted within 24 hours of posting have a 40%
              higher acceptance rate.
            </span>
          </li>
        </ul>
      </Card>
    </div>;
}