import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Music, Link as LinkIcon, Instagram, Youtube, Twitter, Play, MessageSquare, Check, X, Star, Bookmark, Headphones, Flag } from 'lucide-react';
import { Header } from '../components/Header';
import { AudioPlayer } from '../components/AudioPlayer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { ReportModal } from '../components/ReportModal';
import { VerificationBadge } from '../components/VerificationBadge';
import { ReviewSummary } from '../components/ReviewSummary';
import { ReviewsList } from '../components/ReviewsList';
import { mockUsers } from '../data/mockUsers';
import { mockApplications } from '../data/mockApplications';
import { mockOpenings } from '../data/mockOpenings';
import { useAuth } from '../hooks/useAuth';
import { useMessages } from '../hooks/useMessages';
import { useFavorites } from '../hooks/useFavorites';
import { useApplicationTracking } from '../hooks/useApplicationTracking';
import { useReviews } from '../hooks/useReviews';
import { useNavigate } from 'react-router-dom';
export function ApplicantProfilePage() {
  const {
    artistId,
    openingId
  } = useParams<{
    artistId: string;
    openingId?: string;
  }>();
  const {
    user
  } = useAuth();
  const {
    createThread
  } = useMessages();
  const {
    isArtistBookmarked,
    toggleBookmarkArtist
  } = useFavorites();
  const {
    markAsViewed,
    getArtistApplications
  } = useApplicationTracking();
  const {
    getReviewsForUser,
    getUserStats,
    markHelpful,
    addResponse
  } = useReviews();
  const navigate = useNavigate();
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const isBookmarked = artistId ? isArtistBookmarked(artistId) : false;
  // Find artist in mock users
  const artist = mockUsers.find(u => u.id === artistId);
  // Get reviews and stats
  const reviews = artistId ? getReviewsForUser(artistId, 'artist') : [];
  const reviewStats = artistId ? getUserStats(artistId, 'artist') : null;
  // Find application if openingId is provided
  const applications = getArtistApplications(artistId || '');
  const application = openingId ? applications.find(a => a.openingId === openingId) : null;
  // Find opening details if openingId is provided
  const opening = openingId ? mockOpenings.find(o => o.id === openingId) : null;
  // Mark application as viewed when promoter visits
  useEffect(() => {
    if (user?.type === 'promoter' && application && application.status === 'pending') {
      markAsViewed(application.id);
    }
  }, [user, application, markAsViewed]);
  if (!artist) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Artist not found
            </h2>
            <Link to="/dashboard">
              <Button>Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>;
  }
  const handleMessage = () => {
    if (!user || !artistId) return;
    // If connected to an opening, use that context
    const contextId = openingId || 'general';
    const threadId = createThread(contextId, artistId, user.id);
    navigate(`/messages/${threadId}`);
  };
  const canRespondToReviews = user?.id === artistId;
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Link to={openingId ? `/opening/${openingId}/applicants` : '/dashboard'} className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          {openingId ? 'Back to Applicants' : 'Back to Dashboard'}
        </Link>

        {/* Application Context Banner */}
        {application && opening && <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/50 rounded-xl p-4 mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm text-indigo-800 dark:text-indigo-200 font-medium">
                Applicant for:{' '}
                <span className="font-bold">{opening.headliner}</span>
              </p>
              <p className="text-xs text-indigo-600 dark:text-indigo-300 mt-1">
                Applied {new Date(application.appliedDate).toLocaleDateString()}
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white border-none">
                <Check className="w-4 h-4 mr-2" /> Accept
              </Button>
              <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 dark:border-red-900/30 dark:hover:bg-red-900/20">
                <X className="w-4 h-4 mr-2" /> Deny
              </Button>
            </div>
          </div>}

        {/* Profile Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-modern border border-gray-200/60 dark:border-gray-700/60 overflow-hidden mb-8">
          <div className="h-48 bg-gradient-to-r from-indigo-500 to-purple-600 relative">
            {/* Cover Image Placeholder */}
            <div className="absolute inset-0 bg-black/20" />

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              {/* Bookmark Button for Promoters */}
              {user?.type === 'promoter' && artistId && <button onClick={() => toggleBookmarkArtist(artistId)} className={`p-2 rounded-full transition-all duration-200 ${isBookmarked ? 'bg-white text-indigo-600 shadow-lg' : 'bg-black/30 text-white hover:bg-black/40 backdrop-blur-sm'}`} title={isBookmarked ? 'Remove bookmark' : 'Bookmark artist'}>
                  {isBookmarked ? <Star className="w-5 h-5 fill-current" /> : <Star className="w-5 h-5" />}
                </button>}

              {/* Report Button (visible to all logged-in users except the profile owner) */}
              {user && user.id !== artistId && <button onClick={() => setIsReportModalOpen(true)} className="p-2 rounded-full bg-black/30 text-white hover:bg-black/40 backdrop-blur-sm transition-all duration-200" title="Report user">
                  <Flag className="w-5 h-5" />
                </button>}
            </div>
          </div>
          <div className="px-8 pb-8">
            <div className="relative flex justify-between items-end -mt-16 mb-6">
              <img src={artist.avatar} alt={artist.name} className="w-32 h-32 rounded-2xl border-4 border-white dark:border-gray-800 shadow-lg object-cover bg-white dark:bg-gray-800" />
              <div className="flex gap-3 mb-2">
                <Button onClick={handleMessage}>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message
                </Button>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {artist.bandName || artist.name}
                </h1>
                {artist.isVerified && <VerificationBadge type="verified" size="lg" />}
                {artist.isTopRated && <VerificationBadge type="top-rated" size="lg" />}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400 mb-4">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1.5" />
                  {artist.location || 'Los Angeles, CA'}
                </div>
                <div className="flex items-center">
                  <Music className="w-4 h-4 mr-1.5" />
                  {artist.genres?.[0] || 'Indie Rock'}
                </div>
                {reviewStats && reviewStats.totalReviews > 0 && <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {reviewStats.averageRating.toFixed(1)}
                    </span>
                    <span className="text-sm">
                      ({reviewStats.totalReviews}{' '}
                      {reviewStats.totalReviews === 1 ? 'review' : 'reviews'})
                    </span>
                  </div>}
                {artist.responseTime && <div className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-sm">
                      Responds {artist.responseTime}
                    </span>
                  </div>}
              </div>
              <p className="text-gray-600 dark:text-gray-300 max-w-3xl leading-relaxed">
                {artist.bio || "We're an indie rock band from LA with a passion for high-energy live performances. We've played at The Troubadour, The Echo, and many other local venues. Always looking for new opportunities to connect with fans."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Application Message (if viewing as applicant) */}
            {application && <Card className="p-6 border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-indigo-900/10">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  Application Message
                </h3>
                <p className="text-gray-700 dark:text-gray-300 italic">
                  "{application.message}"
                </p>
              </Card>}

            {/* Reviews Section */}
            {reviewStats && <>
                <ReviewSummary stats={reviewStats} userType="artist" />

                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Reviews ({reviews.length})
                  </h2>
                  <ReviewsList reviews={reviews} onMarkHelpful={markHelpful} onRespond={addResponse} showRespondButton={canRespondToReviews} />
                </div>
              </>}

            {/* Audio Previews */}
            {artist.audioFiles && artist.audioFiles.length > 0 && <section>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Headphones className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                  Audio Previews
                </h2>
                <div className="space-y-3">
                  {artist.audioFiles.map(audio => <AudioPlayer key={audio.id} audio={audio} />)}
                </div>
              </section>}

            {/* Music / Media */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Music & Media
              </h2>
              <div className="space-y-4">
                <Card className="p-4 flex items-center justify-between group hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors text-indigo-600 dark:text-indigo-400">
                      <Play className="w-5 h-5 ml-0.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">
                        Latest Single: "Neon Nights"
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Spotify • 3:45
                      </p>
                    </div>
                  </div>
                  <LinkIcon className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                </Card>
                <Card className="p-4 flex items-center justify-between group hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors text-indigo-600 dark:text-indigo-400">
                      <Play className="w-5 h-5 ml-0.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">
                        Live at The Echo
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        YouTube • 12:30
                      </p>
                    </div>
                  </div>
                  <LinkIcon className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                </Card>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Social Links
              </h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <Instagram className="w-5 h-5 mr-3" />
                  @neonhorizon
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <Youtube className="w-5 h-5 mr-3" />
                  Neon Horizon Official
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <Twitter className="w-5 h-5 mr-3" />
                  @neonhorizonband
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <LinkIcon className="w-5 h-5 mr-3" />
                  neonhorizon.com
                </a>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Stats
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Total Shows
                  </div>
                  <div className="text-xl font-bold text-gray-900 dark:text-white">
                    42
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Followers
                  </div>
                  <div className="text-xl font-bold text-gray-900 dark:text-white">
                    2.4k
                  </div>
                </div>
                {reviewStats && reviewStats.totalReviews > 0 && <div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                      Response Rate
                    </div>
                    <div className="text-xl font-bold text-gray-900 dark:text-white">
                      {reviewStats.responseRate}%
                    </div>
                  </div>}
              </div>
            </Card>
          </div>
        </div>
      </main>

      {/* Report Modal */}
      {artistId && <ReportModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} userId={artistId} userName={artist.bandName || artist.name} userType="artist" />}
    </div>;
}