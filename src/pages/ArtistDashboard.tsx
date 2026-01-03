import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Calendar, TrendingUp, MessageSquare, Search, MapPin, Clock, CheckCircle, XCircle, AlertCircle, ChevronRight } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ArtistAnalytics } from '../components/ArtistAnalytics';
import { CalendarView } from '../components/CalendarView';
import { ApplicationTimeline } from '../components/ApplicationTimeline';
import { OnboardingChecklist } from '../components/OnboardingChecklist';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../hooks/useAuth';
import { useApplicationTracking } from '../hooks/useApplicationTracking';
import { useOnboarding } from '../hooks/useOnboarding';
import { mockArtistAnalytics } from '../data/mockAnalytics';
import { mockShows } from '../data/mockShows';
import { mockOpenings } from '../data/mockOpenings';
import { FeaturedListingCTA } from '../components/FeaturedListingCTA';
import { AddOnServicesCTA } from '../components/AddOnServicesCTA';
import { ReferralWidget } from '../components/ReferralWidget';
import { AchievementsWidget } from '../components/AchievementsWidget';
export function ArtistDashboard() {
  const {
    user
  } = useAuth();
  const {
    getArtistApplications
  } = useApplicationTracking();
  const {
    shouldShowOnboarding
  } = useOnboarding();
  if (!user) return null;
  const applications = getArtistApplications(user.id);
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'accepted':
        return <Badge variant="success">Accepted</Badge>;
      case 'denied':
        return <Badge variant="default">Denied</Badge>;
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      case 'under_review':
        return <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
            Under Review
          </Badge>;
      case 'expired':
        return <Badge variant="outline">Expired</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Artist Dashboard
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
          <FeaturedListingCTA userId={user.id} type="artist_profile" variant="full" />
        </div>

        {/* Add-On Services CTA */}
        <div className="mb-8">
          <AddOnServicesCTA userId={user.id} variant="full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Applications */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                  Active Applications
                </h2>
                <Link to="/browse" className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
                  Find More
                </Link>
              </div>

              <div className="space-y-4">
                {applications.length > 0 ? applications.map(app => {
                const opening = mockOpenings.find(o => o.id === app.openingId);
                if (!opening) return null;
                return <Card key={app.id} className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                                  {opening.headliner}
                                </h3>
                                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                                  <MapPin className="w-4 h-4 mr-1" />
                                  {opening.venue} •{' '}
                                  {new Date(opening.date).toLocaleDateString()}
                                </div>
                              </div>
                              {getStatusBadge(app.status)}
                            </div>

                            <div className="mt-6">
                              <ApplicationTimeline application={app} />
                            </div>
                          </div>

                          <div className="flex md:flex-col justify-end gap-2 border-t md:border-t-0 md:border-l border-gray-100 dark:border-gray-700 pt-4 md:pt-0 md:pl-6">
                            <Link to={`/opening/${opening.id}`}>
                              <Button variant="outline" size="sm" fullWidth>
                                View Opening
                              </Button>
                            </Link>
                            {app.status === 'accepted' && <Link to={`/messages`}>
                                <Button size="sm" fullWidth>
                                  Message Promoter
                                </Button>
                              </Link>}
                          </div>
                        </div>
                      </Card>;
              }) : <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <p className="text-gray-500 dark:text-gray-400 mb-4">
                      You haven't applied to any openings yet.
                    </p>
                    <Link to="/browse">
                      <Button>Browse Openings</Button>
                    </Link>
                  </div>}
              </div>
            </section>

            {/* Analytics */}
            <ArtistAnalytics analytics={mockArtistAnalytics} />
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Achievements Widget */}
            <AchievementsWidget userId={user.id} />

            {/* Referral Widget */}
            <ReferralWidget userId={user.id} />

            {/* Calendar */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                Schedule
              </h2>
              <CalendarView shows={mockShows} onShowClick={show => console.log('Show clicked:', show)} />
            </section>

            {/* Messages Preview */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-900 dark:text-white flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                  Messages
                </h2>
                <Link to="/messages" className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium text-gray-900 dark:text-white">
                      The Roxy Theatre
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      2h ago
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-1">
                    Hey! Just wanted to confirm load-in time...
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}