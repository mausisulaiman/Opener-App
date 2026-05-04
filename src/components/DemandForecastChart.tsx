import React from 'react';
import { Calendar, TrendingUp, DollarSign } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { DemandForecast } from '../hooks/useMarketAnalytics';
interface DemandForecastChartProps {
  forecasts: DemandForecast[];
}
export function DemandForecastChart({
  forecasts
}: DemandForecastChartProps) {
  const maxDemand = Math.max(...forecasts.map(f => f.demandScore));
  return <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Demand Forecast
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Next {forecasts.length} days
          </p>
        </div>
        <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
          AI Powered
        </Badge>
      </div>

      {/* Chart */}
      <div className="mb-6">
        <div className="flex items-end gap-1 h-40">
          {forecasts.map((forecast, i) => {
          const height = forecast.demandScore / maxDemand * 100;
          const isWeekend = new Date(forecast.date).getDay() % 6 === 0;
          return <div key={i} className="flex-1 flex flex-col justify-end group relative">
                <div className={`rounded-t transition-all cursor-pointer ${forecast.demandScore >= 75 ? 'bg-green-500 hover:bg-green-600' : forecast.demandScore >= 50 ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-400 hover:bg-gray-500'}`} style={{
              height: `${height}%`
            }}>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                    <div className="bg-gray-900 text-white text-xs rounded-lg p-3 shadow-xl whitespace-nowrap">
                      <p className="font-bold mb-1">
                        {new Date(forecast.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    })}
                      </p>
                      <p>Demand: {forecast.demandScore}%</p>
                      <p>Rate: ${forecast.recommendedRate}</p>
                      <p>Bookings: {forecast.predictedBookings}</p>
                    </div>
                  </div>
                </div>
                {isWeekend && <div className="h-1 bg-yellow-400 rounded-b" />}
              </div>;
        })}
        </div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
          <span>
            {new Date(forecasts[0].date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
          })}
          </span>
          <span>
            {new Date(forecasts[forecasts.length - 1].date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
          })}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span className="text-gray-600 dark:text-gray-400">
            High Demand (75%+)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded" />
          <span className="text-gray-600 dark:text-gray-400">
            Medium (50-75%)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-400 rounded" />
          <span className="text-gray-600 dark:text-gray-400">
            Low (&lt;50%)
          </span>
        </div>
      </div>

      {/* Best Days */}
      <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 rounded-xl">
        <h4 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
          Best Days to Book
        </h4>
        <div className="space-y-2">
          {forecasts.sort((a, b) => b.demandScore - a.demandScore).slice(0, 3).map((forecast, i) => <div key={i} className="flex items-center justify-between text-sm">
                <span className="text-gray-700 dark:text-gray-300">
                  {new Date(forecast.date).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric'
            })}
                </span>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    {forecast.demandScore}% demand
                  </Badge>
                  <span className="font-bold text-gray-900 dark:text-white">
                    ${forecast.recommendedRate}
                  </span>
                </div>
              </div>)}
        </div>
      </div>
    </Card>;
}