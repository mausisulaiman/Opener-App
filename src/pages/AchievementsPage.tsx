import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trophy, Flame, TrendingUp, Users, Filter } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { AchievementCard } from '../components/AchievementCard';
import { useAchievements } from '../hooks/useAchievements';
import { useLeaderboard } from '../hooks/useLeaderboard';
import { useAuth } from '../hooks/useAuth';
export function AchievementsPage() {
  const {
    user
  } = useAuth();
  const {
    achievements,
    userAchievements,
    streaks,
    totalPoints,
    getProgress
  } = useAchievements(user?.id || '');
  const {
    globalLeaderboard,
    getUserRank
  } = useLeaderboard();
  const [activeTab, setActiveTab] = useState<'achievements' | 'streaks' | 'leaderboard'>('achievements');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const userRank = user ? getUserRank(user.id) : 0;
  const unlockedCount = userAchievements.length;
  const totalAchievements = achievements.length;
  const completionRate = Math.round(unlockedCount / totalAchievements * 100);
  const filteredAchievements = filterCategory === 'all' ? achievements : achievements.filter(a => a.category === filterCategory);
  const categories = [{
    id: 'all',
    name: 'All',
    icon: Trophy
  }, {
    id: 'booking',
    name: 'Bookings',
    icon: Trophy
  }, {
    id: 'profile',
    name: 'Profile',
    icon: Users
  }, {
    id: 'milestone',
    name: 'Milestones',
    icon: TrendingUp
  }, {
    id: 'social',
    name: 'Social',
    icon: Users
  }, {
    id: 'special',
    name: 'Special',
    icon: Trophy
  }];
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Trophy className="w-10 h-10 mr-3 text-yellow-500" />
            Achievements & Progress
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Track your journey and unlock rewards
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Trophy className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                {completionRate}%
              </Badge>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {unlockedCount}/{totalAchievements}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Achievements
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {totalPoints.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Points
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Flame className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {streaks.find(s => s.type === 'application')?.current || 0}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Day Streak
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              #{userRank || '--'}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Global Rank
            </p>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 overflow-x-auto">
          <button onClick={() => setActiveTab('achievements')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'achievements' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Achievements
            </div>
            {activeTab === 'achievements' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('streaks')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'streaks' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4" />
              Streaks
            </div>
            {activeTab === 'streaks' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('leaderboard')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'leaderboard' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Leaderboard
            </div>
            {activeTab === 'leaderboard' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>
        </div>

        {/* Achievements Tab */}
        {activeTab === 'achievements' && <div>
            {/* Category Filter */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
              <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
              {categories.map(cat => {
            const Icon = cat.icon;
            return <button key={cat.id} onClick={() => setFilterCategory(cat.id)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${filterCategory === cat.id ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {cat.name}
                    </div>
                  </button>;
          })}
            </div>

            {/* Achievement Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAchievements.map(achievement => {
            const isUnlocked = userAchievements.some(a => a.id === achievement.id);
            const progress = getProgress(achievement.id, 5); // Mock current value
            return <AchievementCard key={achievement.id} achievement={achievement} isUnlocked={isUnlocked} progress={progress} />;
          })}
            </div>
          </div>}

        {/* Streaks Tab */}
        {activeTab === 'streaks' && <div className="space-y-6">
            {streaks.map(streak => <Card key={streak.type} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 capitalize">
                      {streak.type.replace('_', ' ')} Streak
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Keep it going to unlock rewards!
                    </p>
                  </div>
                  <Flame className="w-8 h-8 text-orange-500" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                    <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                      {streak.current}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Current Streak
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                      {streak.longest}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Longest Streak
                    </p>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Last activity:{' '}
                    {new Date(streak.lastActivity).toLocaleDateString()}
                  </p>
                </div>
              </Card>)}
          </div>}

        {/* Leaderboard Tab */}
        {activeTab === 'leaderboard' && <div className="space-y-4">
            {globalLeaderboard.map((entry, index) => <Card key={entry.userId} className={`p-6 ${entry.userId === user?.id ? 'border-2 border-indigo-500 dark:border-indigo-600' : ''}`}>
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0 ${index === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' : index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-gray-800' : index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                    {entry.rank}
                  </div>

                  {/* Avatar */}
                  {entry.userImage && <img src={entry.userImage} alt={entry.userName} className="w-12 h-12 rounded-full" />}

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                      {entry.userName}
                      {entry.userId === user?.id && <Badge className="ml-2 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
                          You
                        </Badge>}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                      {entry.genre && <span>{entry.genre}</span>}
                      {entry.location && <>
                          <span>•</span>
                          <span>{entry.location}</span>
                        </>}
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {entry.score.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      points
                    </p>
                  </div>
                </div>
              </Card>)}
          </div>}
      </main>

      <Footer />
    </div>;
}