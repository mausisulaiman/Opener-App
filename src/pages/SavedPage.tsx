import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Users, Star, ArrowRight, User } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { OpeningCard } from '../components/OpeningCard';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useFavorites } from '../hooks/useFavorites';
import { useAuth } from '../hooks/useAuth';
import { mockOpenings } from '../data/mockOpenings';
import { mockUsers } from '../data/mockUsers';
export function SavedPage() {
  const {
    user
  } = useAuth();
  const {
    savedOpenings,
    followedPromoters,
    bookmarkedArtists,
    toggleFollowPromoter,
    toggleBookmarkArtist
  } = useFavorites();
  const [activeTab, setActiveTab] = useState<'openings' | 'following' | 'artists'>(user?.type === 'promoter' ? 'artists' : 'openings');
  // Filter data based on saved IDs
  const savedOpeningItems = mockOpenings.filter(o => savedOpenings.includes(o.id));
  // For demo purposes, we'll assume promoter IDs match user IDs in mockUsers
  // In a real app, you'd have a separate promoters collection or fetch by ID
  const followedPromoterItems = mockUsers.filter(u => followedPromoters.includes(u.id) && u.type === 'promoter');
  const bookmarkedArtistItems = mockUsers.filter(u => bookmarkedArtists.includes(u.id) && u.type === 'artist');
  if (!user) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bookmark className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Save what you love
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Log in to save openings, follow promoters, and bookmark artists
              for later.
            </p>
            <div className="flex gap-3 justify-center">
              <Link to="/login">
                <Button>Log In</Button>
              </Link>
              <Link to="/signup">
                <Button variant="outline">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>;
  }
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Saved Items
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your bookmarks and followed accounts
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 overflow-x-auto">
          {user.type === 'artist' && <button onClick={() => setActiveTab('openings')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'openings' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
              <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4" />
                Saved Openings
                <Badge variant="secondary" className="ml-1">
                  {savedOpeningItems.length}
                </Badge>
              </div>
              {activeTab === 'openings' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
            </button>}

          <button onClick={() => setActiveTab('following')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'following' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Following
              <Badge variant="secondary" className="ml-1">
                {followedPromoterItems.length}
              </Badge>
            </div>
            {activeTab === 'following' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          {user.type === 'promoter' && <button onClick={() => setActiveTab('artists')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'artists' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4" />
                Bookmarked Artists
                <Badge variant="secondary" className="ml-1">
                  {bookmarkedArtistItems.length}
                </Badge>
              </div>
              {activeTab === 'artists' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
            </button>}
        </div>

        {/* Content */}
        <div className="animate-in fade-in duration-300">
          {activeTab === 'openings' && (savedOpeningItems.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedOpeningItems.map(opening => <OpeningCard key={opening.id} opening={opening} />)}
              </div> : <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bookmark className="w-6 h-6 text-gray-400 dark:text-gray-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  No saved openings yet
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                  Browse openings and click the bookmark icon to save
                  opportunities you're interested in.
                </p>
                <Link to="/browse">
                  <Button>Browse Openings</Button>
                </Link>
              </div>)}

          {activeTab === 'following' && (followedPromoterItems.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {followedPromoterItems.map(promoter => <Card key={promoter.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {promoter.avatar ? <img src={promoter.avatar} alt={promoter.name} className="w-12 h-12 rounded-full object-cover" /> : <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                            <User className="w-6 h-6" />
                          </div>}
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white">
                            {promoter.name}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Promoter
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => toggleFollowPromoter(promoter.id)}>
                        Unfollow
                      </Button>
                    </div>
                    <div className="flex gap-2 mb-4">
                      <Badge variant="secondary">
                        {mockOpenings.filter(o => o.promoterId === promoter.id).length}{' '}
                        Active Openings
                      </Badge>
                    </div>
                    <Link to={`/browse?promoter=${promoter.id}`}>
                      <Button fullWidth variant="ghost" className="justify-between group">
                        View Openings
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </Card>)}
              </div> : <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-gray-400 dark:text-gray-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Not following anyone
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                  Follow promoters to get notified when they post new openings.
                </p>
                <Link to="/browse">
                  <Button>Find Promoters</Button>
                </Link>
              </div>)}

          {activeTab === 'artists' && (bookmarkedArtistItems.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookmarkedArtistItems.map(artist => <Card key={artist.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {artist.avatar ? <img src={artist.avatar} alt={artist.name} className="w-12 h-12 rounded-full object-cover" /> : <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                            <User className="w-6 h-6" />
                          </div>}
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white">
                            {artist.bandName || artist.name}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {artist.genre || 'Artist'}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => toggleBookmarkArtist(artist.id)}>
                        Remove
                      </Button>
                    </div>
                    <div className="flex gap-2 mb-4 flex-wrap">
                      {artist.genre && <Badge variant="outline">{artist.genre}</Badge>}
                      <Badge variant="secondary">
                        {artist.location || 'Local'}
                      </Badge>
                    </div>
                    <Link to={`/applicant/${artist.id}/profile`}>
                      <Button fullWidth variant="ghost" className="justify-between group">
                        View Profile
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </Card>)}
              </div> : <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-gray-400 dark:text-gray-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  No bookmarked artists
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                  Bookmark talented artists to keep them in mind for future
                  openings.
                </p>
              </div>)}
        </div>
      </main>

      <Footer />
    </div>;
}