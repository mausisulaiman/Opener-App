import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, TrendingUp, Eye, MousePointerClick, Calendar } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { FeaturedListingModal } from '../components/FeaturedListingModal';
import { useFeaturedListings } from '../hooks/useFeaturedListings';
import { useAuth } from '../hooks/useAuth';
export function FeaturedListingsPage() {
  const {
    user
  } = useAuth();
  const {
    getActiveListings
  } = useFeaturedListings();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'artist_profile' | 'show_listing'>('artist_profile');
  const activeListings = user ? getActiveListings(user.id) : [];
  const handleFeatureClick = (type: 'artist_profile' | 'show_listing') => {
    setModalType(type);
    setIsModalOpen(true);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Listings
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Boost your visibility and get discovered by more{' '}
            {user?.type === 'artist' ? 'promoters' : 'artists'}
          </p>
        </div>

        {/* Stats Overview */}
        {activeListings.length > 0 && <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Eye className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <Badge variant="success">Active</Badge>
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {activeListings.reduce((sum, l) => sum + l.impressions, 0).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Impressions
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <MousePointerClick className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <Badge variant="secondary">Engaged</Badge>
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {activeListings.reduce((sum, l) => sum + l.clicks, 0).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Clicks
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  {activeListings.length > 0 ? `${(activeListings.reduce((sum, l) => sum + l.clicks, 0) / activeListings.reduce((sum, l) => sum + l.impressions, 0) * 100).toFixed(1)}%` : '0%'}
                </Badge>
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                Click Rate
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Engagement Performance
              </p>
            </Card>
          </div>}

        {/* Feature Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {user?.type === 'artist' && <Card className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-200 dark:border-indigo-900/50">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Feature Your Profile
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Get discovered by more promoters. Your profile appears at the
                top of search results and gets priority in recommendations.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <div className="w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-2">
                    <span className="text-green-600 dark:text-green-400 text-xs">
                      ✓
                    </span>
                  </div>
                  10x more profile views
                </li>
                <li className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <div className="w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-2">
                    <span className="text-green-600 dark:text-green-400 text-xs">
                      ✓
                    </span>
                  </div>
                  Priority in search results
                </li>
                <li className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <div className="w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-2">
                    <span className="text-green-600 dark:text-green-400 text-xs">
                      ✓
                    </span>
                  </div>
                  Featured badge on profile
                </li>
              </ul>
              <Button fullWidth onClick={() => handleFeatureClick('artist_profile')} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
                Feature My Profile
              </Button>
            </Card>}

          {user?.type === 'promoter' && <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border-purple-200 dark:border-purple-900/50">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Promote Your Show
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Get more quality applications from talented artists. Your show
                listing appears at the top of browse pages.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <div className="w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-2">
                    <span className="text-green-600 dark:text-green-400 text-xs">
                      ✓
                    </span>
                  </div>
                  3x more applications
                </li>
                <li className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <div className="w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-2">
                    <span className="text-green-600 dark:text-green-400 text-xs">
                      ✓
                    </span>
                  </div>
                  Top of browse page
                </li>
                <li className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <div className="w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-2">
                    <span className="text-green-600 dark:text-green-400 text-xs">
                      ✓
                    </span>
                  </div>
                  Featured badge on listing
                </li>
              </ul>
              <Button fullWidth onClick={() => handleFeatureClick('show_listing')} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none">
                Promote My Show
              </Button>
            </Card>}
        </div>

        {/* Active Listings */}
        {activeListings.length > 0 && <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Your Active Featured Listings
            </h2>
            <div className="space-y-4">
              {activeListings.map(listing => <Card key={listing.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 border-none">
                          <Sparkles className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                        <Badge variant="success">Active</Badge>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                        {listing.type === 'artist_profile' ? 'Artist Profile' : 'Show Listing'}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Started{' '}
                        {new Date(listing.startDate).toLocaleDateString()} •
                        Ends {new Date(listing.endDate).toLocaleDateString()}
                      </p>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                            {listing.impressions.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Impressions
                          </p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                            {listing.clicks.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Clicks
                          </p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                            {listing.impressions > 0 ? (listing.clicks / listing.impressions * 100).toFixed(1) : '0'}
                            %
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Click Rate
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                        Investment
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        ${listing.price}
                      </p>
                    </div>
                  </div>
                </Card>)}
            </div>
          </div>}
      </main>

      <Footer />

      <FeaturedListingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} type={modalType} userId={user?.id || ''} onSuccess={() => {
      // Refresh page or show success message
      window.location.reload();
    }} />
    </div>;
}