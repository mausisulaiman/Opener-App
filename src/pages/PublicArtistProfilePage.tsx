import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Star, CheckCircle2, ExternalLink, Share2, Music, Users, TrendingUp } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ReviewsList } from '../components/ReviewsList';
import { useTrustSystem } from '../hooks/useTrustSystem';
export function PublicArtistProfilePage() {
  const {
    username
  } = useParams<{
    username: string;
  }>();
  const {
    getPublicProfile,
    calculateTrustScore
  } = useTrustSystem();
  // Mock profile data
  const profile = {
    userId: '1',
    username: username || 'sarahchen',
    displayName: 'Sarah Chen',
    profileImage: 'https://i.pravatar.cc/300?img=1',
    bio: 'Indie rock artist from Los Angeles. Been playing shows for 5 years across the West Coast. Love connecting with new venues and fans!',
    genres: ['Indie Rock', 'Alternative', 'Folk'],
    location: 'Los Angeles, CA',
    verified: true,
    joinedDate: new Date('2022-01-15'),
    stats: {
      totalShows: 47,
      completedShows: 45,
      cancelledShows: 2,
      responseRate: 94,
      averageRating: 4.8,
      totalReviews: 23
    },
    badges: [{
      id: '1',
      type: 'verified_booking' as const,
      name: 'Verified Booking',
      description: 'Completed verified shows',
      icon: '✓',
      earnedAt: new Date('2022-03-01'),
      criteria: 'Complete a show with verified attendance'
    }, {
      id: '2',
      type: 'response_rate' as const,
      name: 'Quick Responder',
      description: '90%+ response rate',
      icon: '⚡',
      earnedAt: new Date('2022-06-15'),
      criteria: 'Maintain 90%+ response rate'
    }, {
      id: '3',
      type: 'top_rated' as const,
      name: 'Top Rated',
      description: '4.8+ average rating',
      icon: '⭐',
      earnedAt: new Date('2023-01-10'),
      criteria: 'Maintain 4.8+ rating with 10+ reviews'
    }],
    socialLinks: {
      spotify: 'https://spotify.com/artist/sarahchen',
      instagram: 'https://instagram.com/sarahchen',
      youtube: 'https://youtube.com/sarahchen',
      website: 'https://sarahchen.com'
    }
  };
  const trustScore = calculateTrustScore(profile.userId);
  const completionRate = Math.round(profile.stats.completedShows / profile.stats.totalShows * 100);
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/browse" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Browse
        </Link>

        {/* Profile Header */}
        <Card className="p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Profile Image */}
            <div className="flex-shrink-0">
              <div className="relative">
                <img src={profile.profileImage} alt={profile.displayName} className="w-32 h-32 rounded-2xl object-cover shadow-lg" />
                {profile.verified && <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-lg">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>}
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {profile.displayName}
                  </h1>
                  <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400 mb-3">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {profile.location}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      Joined{' '}
                      {profile.joinedDate.toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric'
                    })}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {profile.genres.map(genre => <Badge key={genre} variant="outline">
                        {genre}
                      </Badge>)}
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {profile.bio}
              </p>

              {/* Social Links */}
              {profile.socialLinks && <div className="flex gap-3">
                  {profile.socialLinks.spotify && <a href={profile.socialLinks.spotify} target="_blank" rel="noopener noreferrer" className="p-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors">
                      <Music className="w-5 h-5" />
                    </a>}
                  {profile.socialLinks.instagram && <a href={profile.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400 rounded-lg hover:bg-pink-200 dark:hover:bg-pink-900/50 transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>}
                  {profile.socialLinks.website && <a href={profile.socialLinks.website} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>}
                </div>}
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Trust Badges */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Trust Badges
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.badges.map(badge => <div key={badge.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                        {badge.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                          {badge.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {badge.description}
                        </p>
                      </div>
                    </div>
                  </div>)}
              </div>
            </Card>

            {/* Reviews */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Reviews from Venues
                </h2>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {profile.stats.averageRating}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    ({profile.stats.totalReviews} reviews)
                  </span>
                </div>
              </div>
              <ReviewsList artistId={profile.userId} />
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Trust Score */}
            <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-200 dark:border-indigo-900/50">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Trust Score
              </h3>
              <div className="text-center mb-4">
                <div className="relative inline-flex">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="none" className="text-gray-200 dark:text-gray-700" />
                    <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="none" strokeDasharray={`${2 * Math.PI * 56}`} strokeDashoffset={`${2 * Math.PI * 56 * (1 - trustScore / 100)}`} className="text-indigo-600 dark:text-indigo-400 transition-all duration-1000" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      {trustScore}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-center text-gray-600 dark:text-gray-400">
                Excellent reliability and professionalism
              </p>
            </Card>

            {/* Performance Stats */}
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Performance Stats
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 dark:text-gray-400">
                      Shows Completed
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {profile.stats.completedShows}/{profile.stats.totalShows}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{
                    width: `${completionRate}%`
                  }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 dark:text-gray-400">
                      Response Rate
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {profile.stats.responseRate}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-indigo-500 h-2 rounded-full transition-all duration-500" style={{
                    width: `${profile.stats.responseRate}%`
                  }} />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Cancellation Rate
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {Math.round(profile.stats.cancelledShows / profile.stats.totalShows * 100)}
                      %
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* CTA */}
            <Card className="p-6 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
              <h3 className="font-bold mb-2">Book {profile.displayName}</h3>
              <p className="text-sm text-indigo-100 mb-4">
                Interested in booking this artist? Send them a message to
                discuss availability.
              </p>
              <Button fullWidth className="bg-white text-indigo-600 hover:bg-gray-100 border-none">
                Send Message
              </Button>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}