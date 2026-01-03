import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, DollarSign, Users, BarChart3, Lock } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { MarketRateCard } from '../components/MarketRateCard';
import { DemandForecastChart } from '../components/DemandForecastChart';
import { GenrePopularityChart } from '../components/GenrePopularityChart';
import { useMarketAnalytics } from '../hooks/useMarketAnalytics';
import { useSubscription } from '../hooks/useSubscription';
import { useAuth } from '../hooks/useAuth';
export function MarketInsightsPage() {
  const {
    user
  } = useAuth();
  const {
    currentTier
  } = useSubscription();
  const analytics = useMarketAnalytics(currentTier as any);
  const [activeTab, setActiveTab] = useState<'rates' | 'trends' | 'forecast' | 'genres' | 'competitors'>('rates');
  const marketRates = analytics.getMarketRates();
  const bookingTrends = analytics.getBookingTrends();
  const demandForecast = analytics.getDemandForecast();
  const genrePopularity = analytics.getGenrePopularity();
  const competitors = analytics.getCompetitorAnalysis();
  const LockedFeature = ({
    feature
  }: {
    feature: string;
  }) => <Card className="p-12 text-center bg-gradient-to-br from-gray-50 to-indigo-50 dark:from-gray-800 dark:to-indigo-950/30">
      <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        {feature} Locked
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Upgrade to Pro or Enterprise to access {feature.toLowerCase()}
      </p>
      <Link to="/pricing">
        <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
          Upgrade Now
        </Button>
      </Link>
    </Card>;
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-12">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <BarChart3 className="w-10 h-10 mr-3 text-indigo-600 dark:text-indigo-400" />
                Market Insights
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Data-driven intelligence for smarter booking decisions
              </p>
            </div>
            <Badge className={currentTier === 'enterprise' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none' : currentTier === 'pro' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none' : currentTier === 'basic' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}>
              {currentTier.toUpperCase()} Plan
            </Badge>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 overflow-x-auto">
          {[{
          id: 'rates',
          label: 'Market Rates',
          icon: DollarSign
        }, {
          id: 'trends',
          label: 'Booking Trends',
          icon: TrendingUp
        }, {
          id: 'forecast',
          label: 'Demand Forecast',
          icon: BarChart3
        }, {
          id: 'genres',
          label: 'Genre Popularity',
          icon: Users
        }, {
          id: 'competitors',
          label: 'Competitors',
          icon: Users
        }].map(tab => {
          const Icon = tab.icon;
          const hasAccess = analytics.hasAccess(tab.id === 'rates' ? 'marketRates' : tab.id === 'trends' ? 'bookingTrends' : tab.id === 'forecast' ? 'demandForecasting' : tab.id === 'genres' ? 'genrePopularity' : 'competitorAnalysis');
          return <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === tab.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {!hasAccess && <Lock className="w-3 h-3" />}
                </div>
                {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
              </button>;
        })}
        </div>

        {/* Market Rates Tab */}
        {activeTab === 'rates' && <div>
            {analytics.hasAccess('marketRates') ? <>
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-xl">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    <strong>Market rates</strong> help you price competitively
                    based on real booking data from your city and genre.
                    {currentTier === 'basic' && ' Upgrade to Pro for rates from all cities.'}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {marketRates.map((rate, i) => <MarketRateCard key={i} rate={rate} />)}
                </div>
              </> : <LockedFeature feature="Market Rates" />}
          </div>}

        {/* Booking Trends Tab */}
        {activeTab === 'trends' && <div>
            {analytics.hasAccess('bookingTrends') ? <div className="space-y-6">
                {bookingTrends.map((trend, i) => <Card key={i} className="p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                          {new Date(trend.period + '-01').toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric'
                  })}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {trend.totalBookings} total bookings
                        </p>
                      </div>
                      <Badge className={trend.growthRate >= 10 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : trend.growthRate >= 5 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}>
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {trend.growthRate}% growth
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                          Top Genres
                        </h4>
                        <div className="space-y-2">
                          {trend.topGenres.map((genre, j) => <div key={j} className="flex items-center justify-between text-sm">
                              <span className="text-gray-700 dark:text-gray-300">
                                {genre.genre}
                              </span>
                              <span className="font-bold text-gray-900 dark:text-white">
                                {genre.count}
                              </span>
                            </div>)}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                          Top Cities
                        </h4>
                        <div className="space-y-2">
                          {trend.topCities.map((city, j) => <div key={j} className="flex items-center justify-between text-sm">
                              <span className="text-gray-700 dark:text-gray-300">
                                {city.city}
                              </span>
                              <span className="font-bold text-gray-900 dark:text-white">
                                {city.count}
                              </span>
                            </div>)}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                          Average Rate
                        </h4>
                        <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                          ${trend.averageRate}
                        </p>
                      </div>
                    </div>
                  </Card>)}
              </div> : <LockedFeature feature="Booking Trends" />}
          </div>}

        {/* Demand Forecast Tab */}
        {activeTab === 'forecast' && <div>
            {analytics.hasAccess('demandForecasting') ? <DemandForecastChart forecasts={demandForecast} /> : <LockedFeature feature="Demand Forecasting" />}
          </div>}

        {/* Genre Popularity Tab */}
        {activeTab === 'genres' && <div>
            {analytics.hasAccess('genrePopularity') ? <GenrePopularityChart genres={genrePopularity} /> : <LockedFeature feature="Genre Popularity" />}
          </div>}

        {/* Competitors Tab */}
        {activeTab === 'competitors' && <div>
            {analytics.hasAccess('competitorAnalysis') ? <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {competitors.map((competitor, i) => <Card key={i} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                          {competitor.venueName}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {competitor.city} • {competitor.capacity} capacity
                        </p>
                      </div>
                      <Badge className={competitor.competitiveness === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : competitor.competitiveness === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'}>
                        {competitor.competitiveness} competition
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                          Avg Rate
                        </p>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">
                          ${competitor.averageRate}
                        </p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                          Bookings/Month
                        </p>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">
                          {competitor.bookingFrequency}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                        Top Genres
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {competitor.topGenres.map((genre, j) => <Badge key={j} variant="outline">
                            {genre}
                          </Badge>)}
                      </div>
                    </div>
                  </Card>)}
              </div> : <LockedFeature feature="Competitor Analysis" />}
          </div>}
      </main>

      <Footer />
    </div>;
}