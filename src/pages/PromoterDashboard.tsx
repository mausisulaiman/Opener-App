import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, MapPin, Users, Plus, ArrowRight, List, Clock, BarChart3, Code, Zap } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CalendarView } from '../components/CalendarView';
import { PromoterAnalytics } from '../components/PromoterAnalytics';
import { WidgetGenerator } from '../components/WidgetGenerator';
import { PromoterPremiumTools } from '../components/PromoterPremiumTools';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../hooks/useAuth';
import { mockOpenings } from '../data/mockOpenings';
import { mockApplications } from '../data/mockApplications';
import { mockShows, Show } from '../data/mockShows';
import { mockPromoterAnalytics } from '../data/mockAnalytics';
import { OnboardingChecklist } from '../components/OnboardingChecklist';
import { useOnboarding } from '../hooks/useOnboarding';
import { FeaturedListingCTA } from '../components/FeaturedListingCTA';
export function PromoterDashboard() {
  const {
    user
  } = useAuth();
  const {
    shouldShowOnboarding
  } = useOnboarding();
  if (!user) return null;
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('list');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showWidget, setShowWidget] = useState(false);
  const [showPremiumTools, setShowPremiumTools] = useState(false);
  // Filter openings for this promoter
  const myOpenings = mockOpenings.filter(o => user?.email === 'promoter@example.com' ? true : o.promoterName === user?.name);
  // Get promoter's shows (confirmed bookings)
  const promoterShows = mockShows.filter(show => show.promoterId === user?.id || user?.email === 'promoter@example.com' && show.promoterId === 'u2');
  const getApplicantCount = (openingId: string) => {
    return mockApplications.filter(a => a.openingId === openingId).length;
  };
  const handleShowClick = (show: Show) => {
    navigate(`/show/${show.id}`);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Promoter Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Welcome back, {user.name}
          </p>
        </div>

        {/* Onboarding Checklist */}
        {shouldShowOnboarding && <div className="mb-8">
            <OnboardingChecklist />
          </div>}

        {/* Featured Listing CTA */}
        <div className="mb-8">
          <FeaturedListingCTA userId={user.id} type="show_listing" variant="full" />
        </div>

        {/* Premium Tools Section */}
        {showPremiumTools && <div className="mb-8 animate-fade-in">
            <PromoterPremiumTools />
          </div>}

        {/* Widget Generator */}
        {showWidget && <div className="mb-8 animate-fade-in">
            <WidgetGenerator promoterId={user?.id || 'u2'} promoterName={user?.name || 'Your Venue'} />
          </div>}

        {/* Analytics Section */}
        {showAnalytics && <div className="mb-8 animate-fade-in">
            <PromoterAnalytics analytics={mockPromoterAnalytics} />
          </div>}

        {/* Calendar Section - Show confirmed bookings */}
        {promoterShows.length > 0 && <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                <CalendarIcon className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                Confirmed Shows
              </h2>
              <div className="flex gap-2">
                <Button variant={viewMode === 'calendar' ? 'primary' : 'outline'} size="sm" onClick={() => setViewMode('calendar')}>
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  Calendar
                </Button>
                <Button variant={viewMode === 'list' ? 'primary' : 'outline'} size="sm" onClick={() => setViewMode('list')}>
                  <List className="w-4 h-4 mr-2" />
                  List
                </Button>
              </div>
            </div>

            {viewMode === 'calendar' ? <CalendarView shows={promoterShows} onShowClick={handleShowClick} /> : <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {promoterShows.map(show => <button key={show.id} onClick={() => handleShowClick(show)} className="text-left">
                    <Card className="p-6 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all duration-200 hover:shadow-modern-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                            {show.headliner}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Opener: {show.artistName}
                          </p>
                        </div>
                        <Badge variant={show.status === 'confirmed' ? 'success' : 'secondary'}>
                          {show.status}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center">
                          <CalendarIcon className="w-4 h-4 mr-2" />
                          {new Date(show.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric'
                  })}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-2" />
                          Doors: {show.doorsTime} • Show: {show.setTime}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          {show.venue}, {show.location}
                        </div>
                      </div>
                    </Card>
                  </button>)}
              </div>}
          </div>}

        {/* Posted Openings Section */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Posted Openings
          </h2>

          <div className="grid grid-cols-1 gap-6">
            {myOpenings.length > 0 ? myOpenings.map(opening => {
            const applicantCount = getApplicantCount(opening.id);
            return <Card key={opening.id} className="p-0 overflow-hidden">
                    <div className="p-6 flex flex-col md:flex-row md:items-center gap-6">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {opening.headliner}
                          </h3>
                          <Badge variant={new Date(opening.date) < new Date() ? 'default' : 'success'}>
                            {new Date(opening.date) < new Date() ? 'Past Event' : 'Upcoming'}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1.5" />
                            {opening.venue}, {opening.city}
                          </div>
                          <div className="flex items-center">
                            <CalendarIcon className="w-4 h-4 mr-1.5" />
                            {new Date(opening.date).toLocaleDateString()}
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          {opening.genre.map(g => <Badge key={g} variant="outline" className="text-xs">
                              {g}
                            </Badge>)}
                        </div>
                      </div>

                      <div className="flex flex-col items-stretch md:items-end gap-3 min-w-[200px]">
                        <div className="text-center md:text-right mb-2">
                          <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                            {applicantCount}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                            Applicants
                          </span>
                        </div>

                        <Link to={`/opening/${opening.id}/applicants`}>
                          <Button fullWidth className="flex items-center justify-center">
                            Review Applicants{' '}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>

                        <Link to={`/opening/${opening.id}`}>
                          <Button variant="ghost" size="sm" fullWidth>
                            View Public Page
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>;
          }) : <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No openings posted yet
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm mx-auto">
                  Create your first opening to start finding local talent for
                  your shows.
                </p>
                <Link to="/post">
                  <Button size="lg">Post an Opening</Button>
                </Link>
              </div>}
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}