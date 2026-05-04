import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Mail, BarChart3, TrendingUp } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { FeaturedListingEmailCampaign } from '../components/FeaturedListingEmailCampaign';
import { PricingABTest } from '../components/PricingABTest';
import { Card } from '../components/ui/Card';
export function FeaturedListingsAdminPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'campaigns' | 'pricing'>('overview');
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Sparkles className="w-8 h-8 mr-3 text-yellow-500" />
            Featured Listings Admin
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Manage campaigns, pricing, and performance
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 overflow-x-auto">
          <button onClick={() => setActiveTab('overview')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'overview' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Overview
            </div>
            {activeTab === 'overview' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('campaigns')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'campaigns' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Campaigns
            </div>
            {activeTab === 'campaigns' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('pricing')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'pricing' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              A/B Testing
            </div>
            {activeTab === 'pricing' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>
        </div>

        {/* Content */}
        <div className="animate-in fade-in duration-300">
          {activeTab === 'overview' && <div className="space-y-8">
              {/* Revenue Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="p-6">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Total Revenue
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    $21,809
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400">
                    +23% vs last month
                  </p>
                </Card>

                <Card className="p-6">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Active Listings
                  </p>
                  <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                    147
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    82 artists, 65 shows
                  </p>
                </Card>

                <Card className="p-6">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Conversion Rate
                  </p>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    15.1%
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400">
                    +2.3% vs last month
                  </p>
                </Card>

                <Card className="p-6">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Avg Order Value
                  </p>
                  <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                    $148
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    30-day plan most popular
                  </p>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card className="p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button onClick={() => setActiveTab('campaigns')} className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors text-left">
                    <Mail className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mb-2" />
                    <p className="font-medium text-gray-900 dark:text-white mb-1">
                      Launch Campaign
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Send promotional emails
                    </p>
                  </button>

                  <button onClick={() => setActiveTab('pricing')} className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors text-left">
                    <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400 mb-2" />
                    <p className="font-medium text-gray-900 dark:text-white mb-1">
                      View A/B Tests
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Optimize pricing
                    </p>
                  </button>

                  <Link to="/featured" className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors text-left">
                    <Sparkles className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mb-2" />
                    <p className="font-medium text-gray-900 dark:text-white mb-1">
                      View All Listings
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Manage featured content
                    </p>
                  </Link>
                </div>
              </Card>
            </div>}

          {activeTab === 'campaigns' && <FeaturedListingEmailCampaign />}
          {activeTab === 'pricing' && <PricingABTest />}
        </div>
      </main>

      <Footer />
    </div>;
}