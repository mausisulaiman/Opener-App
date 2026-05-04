import React, { useState } from 'react';
import { LeaderboardEntry } from './useAchievements';
export function useLeaderboard() {
  // Mock leaderboard data
  const [globalLeaderboard] = useState<LeaderboardEntry[]>([{
    userId: '1',
    userName: 'Sarah Chen',
    userImage: 'https://i.pravatar.cc/150?img=1',
    score: 8500,
    rank: 1,
    genre: 'Rock',
    location: 'Los Angeles, CA',
    badges: ['legend', 'verified', 'influencer']
  }, {
    userId: '2',
    userName: 'Marcus Johnson',
    userImage: 'https://i.pravatar.cc/150?img=2',
    score: 7200,
    rank: 2,
    genre: 'Jazz',
    location: 'New York, NY',
    badges: ['veteran', 'verified']
  }, {
    userId: '3',
    userName: 'Emma Rodriguez',
    userImage: 'https://i.pravatar.cc/150?img=3',
    score: 6800,
    rank: 3,
    genre: 'Indie',
    location: 'Austin, TX',
    badges: ['rising_star', 'verified']
  }, {
    userId: '4',
    userName: 'David Kim',
    score: 5900,
    rank: 4,
    genre: 'Electronic',
    location: 'Seattle, WA',
    badges: ['rising_star']
  }, {
    userId: '5',
    userName: 'Lisa Anderson',
    score: 5400,
    rank: 5,
    genre: 'Pop',
    location: 'Nashville, TN',
    badges: ['verified']
  }]);
  const getLeaderboardByGenre = (genre: string): LeaderboardEntry[] => {
    return globalLeaderboard.filter(entry => entry.genre === genre).sort((a, b) => b.score - a.score).map((entry, index) => ({
      ...entry,
      rank: index + 1
    }));
  };
  const getLeaderboardByLocation = (location: string): LeaderboardEntry[] => {
    return globalLeaderboard.filter(entry => entry.location?.includes(location)).sort((a, b) => b.score - a.score).map((entry, index) => ({
      ...entry,
      rank: index + 1
    }));
  };
  const getUserRank = (userId: string): number => {
    const entry = globalLeaderboard.find(e => e.userId === userId);
    return entry?.rank || 0;
  };
  return {
    globalLeaderboard,
    getLeaderboardByGenre,
    getLeaderboardByLocation,
    getUserRank
  };
}