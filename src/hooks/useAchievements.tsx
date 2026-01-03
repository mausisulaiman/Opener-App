import React, { useEffect, useState } from 'react';
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'booking' | 'profile' | 'social' | 'milestone' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
  requirement: {
    type: 'count' | 'streak' | 'completion' | 'special';
    target: number;
    current?: number;
  };
  unlockedAt?: Date;
  reward?: {
    type: 'discount' | 'feature' | 'credit' | 'badge';
    value: string | number;
    description: string;
  };
}
export interface UserStreak {
  type: 'application' | 'show_attendance' | 'daily_login';
  current: number;
  longest: number;
  lastActivity: Date;
}
export interface LeaderboardEntry {
  userId: string;
  userName: string;
  userImage?: string;
  score: number;
  rank: number;
  genre?: string;
  location?: string;
  badges: string[];
}
export const ACHIEVEMENTS: Achievement[] = [
// Booking Achievements
{
  id: 'first_booking',
  name: 'First Gig',
  description: 'Book your first show',
  icon: '🎸',
  category: 'booking',
  rarity: 'common',
  points: 100,
  requirement: {
    type: 'count',
    target: 1
  },
  reward: {
    type: 'credit',
    value: 10,
    description: '$10 application credit'
  }
}, {
  id: 'ten_shows',
  name: 'Rising Star',
  description: 'Complete 10 shows',
  icon: '⭐',
  category: 'booking',
  rarity: 'rare',
  points: 500,
  requirement: {
    type: 'count',
    target: 10
  },
  reward: {
    type: 'discount',
    value: 20,
    description: '20% off featured listings'
  }
}, {
  id: 'fifty_shows',
  name: 'Veteran Performer',
  description: 'Complete 50 shows',
  icon: '🏆',
  category: 'booking',
  rarity: 'epic',
  points: 2000,
  requirement: {
    type: 'count',
    target: 50
  },
  reward: {
    type: 'feature',
    value: 'priority_support',
    description: 'Priority customer support'
  }
}, {
  id: 'hundred_shows',
  name: 'Legend',
  description: 'Complete 100 shows',
  icon: '👑',
  category: 'booking',
  rarity: 'legendary',
  points: 5000,
  requirement: {
    type: 'count',
    target: 100
  },
  reward: {
    type: 'credit',
    value: 100,
    description: '$100 platform credit'
  }
},
// Profile Achievements
{
  id: 'profile_complete',
  name: 'All Set',
  description: 'Complete your profile 100%',
  icon: '✅',
  category: 'profile',
  rarity: 'common',
  points: 50,
  requirement: {
    type: 'completion',
    target: 100
  },
  reward: {
    type: 'feature',
    value: 'profile_boost',
    description: '7-day profile boost in search'
  }
}, {
  id: 'verified_artist',
  name: 'Verified',
  description: 'Get verified status',
  icon: '✓',
  category: 'profile',
  rarity: 'rare',
  points: 300,
  requirement: {
    type: 'special',
    target: 1
  },
  reward: {
    type: 'badge',
    value: 'verified',
    description: 'Verified badge on profile'
  }
}, {
  id: 'epk_master',
  name: 'EPK Master',
  description: 'Create a professional EPK',
  icon: '📄',
  category: 'profile',
  rarity: 'common',
  points: 75,
  requirement: {
    type: 'special',
    target: 1
  }
},
// Streak Achievements
{
  id: 'application_streak_7',
  name: 'Consistent Hustler',
  description: 'Apply 7 days in a row',
  icon: '🔥',
  category: 'milestone',
  rarity: 'rare',
  points: 200,
  requirement: {
    type: 'streak',
    target: 7
  },
  reward: {
    type: 'credit',
    value: 5,
    description: '$5 application credit'
  }
}, {
  id: 'application_streak_30',
  name: 'Relentless',
  description: 'Apply 30 days in a row',
  icon: '💪',
  category: 'milestone',
  rarity: 'epic',
  points: 1000,
  requirement: {
    type: 'streak',
    target: 30
  },
  reward: {
    type: 'discount',
    value: 50,
    description: '50% off next month subscription'
  }
}, {
  id: 'perfect_attendance',
  name: 'Never Miss',
  description: 'Attend 10 shows without cancellation',
  icon: '🎯',
  category: 'milestone',
  rarity: 'epic',
  points: 1500,
  requirement: {
    type: 'count',
    target: 10
  }
},
// Social Achievements
{
  id: 'first_referral',
  name: 'Connector',
  description: 'Refer your first user',
  icon: '🤝',
  category: 'social',
  rarity: 'common',
  points: 100,
  requirement: {
    type: 'count',
    target: 1
  }
}, {
  id: 'ten_referrals',
  name: 'Influencer',
  description: 'Refer 10 users',
  icon: '📢',
  category: 'social',
  rarity: 'epic',
  points: 2000,
  requirement: {
    type: 'count',
    target: 10
  },
  reward: {
    type: 'credit',
    value: 50,
    description: '$50 platform credit'
  }
},
// Special Achievements
{
  id: 'early_adopter',
  name: 'Early Adopter',
  description: 'Joined in the first year',
  icon: '🚀',
  category: 'special',
  rarity: 'legendary',
  points: 1000,
  requirement: {
    type: 'special',
    target: 1
  },
  reward: {
    type: 'discount',
    value: 'lifetime_10',
    description: '10% lifetime discount'
  }
}, {
  id: 'festival_season',
  name: 'Festival Circuit',
  description: 'Book 5 shows in summer',
  icon: '🎪',
  category: 'special',
  rarity: 'rare',
  points: 500,
  requirement: {
    type: 'count',
    target: 5
  }
}];
export function useAchievements(userId: string) {
  const [userAchievements, setUserAchievements] = useState<Achievement[]>([]);
  const [streaks, setStreaks] = useState<UserStreak[]>([{
    type: 'application',
    current: 0,
    longest: 0,
    lastActivity: new Date()
  }, {
    type: 'show_attendance',
    current: 0,
    longest: 0,
    lastActivity: new Date()
  }, {
    type: 'daily_login',
    current: 0,
    longest: 0,
    lastActivity: new Date()
  }]);
  const [totalPoints, setTotalPoints] = useState(0);
  // Check and unlock achievements
  const checkAchievement = (achievementId: string, currentValue: number) => {
    const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
    if (!achievement) return;
    const isUnlocked = userAchievements.some(a => a.id === achievementId);
    if (isUnlocked) return;
    if (currentValue >= achievement.requirement.target) {
      unlockAchievement(achievementId);
    }
  };
  const unlockAchievement = (achievementId: string) => {
    const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
    if (!achievement) return;
    const unlockedAchievement = {
      ...achievement,
      unlockedAt: new Date()
    };
    setUserAchievements(prev => [...prev, unlockedAchievement]);
    setTotalPoints(prev => prev + achievement.points);
    // Show notification (would integrate with notification system)
    console.log(`Achievement unlocked: ${achievement.name}!`);
  };
  const updateStreak = (type: UserStreak['type']) => {
    setStreaks(prev => prev.map(streak => {
      if (streak.type !== type) return streak;
      const now = new Date();
      const lastActivity = new Date(streak.lastActivity);
      const daysSince = Math.floor((now.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));
      if (daysSince === 0) {
        // Same day, no change
        return streak;
      } else if (daysSince === 1) {
        // Consecutive day
        const newCurrent = streak.current + 1;
        return {
          ...streak,
          current: newCurrent,
          longest: Math.max(newCurrent, streak.longest),
          lastActivity: now
        };
      } else {
        // Streak broken
        return {
          ...streak,
          current: 1,
          lastActivity: now
        };
      }
    }));
  };
  const getProgress = (achievementId: string, currentValue: number): number => {
    const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
    if (!achievement) return 0;
    return Math.min(currentValue / achievement.requirement.target * 100, 100);
  };
  const getUnlockedRewards = () => {
    return userAchievements.filter(a => a.reward).map(a => a.reward!);
  };
  const getRarityColor = (rarity: Achievement['rarity']) => {
    const colors = {
      common: 'text-gray-600 dark:text-gray-400',
      rare: 'text-blue-600 dark:text-blue-400',
      epic: 'text-purple-600 dark:text-purple-400',
      legendary: 'text-yellow-600 dark:text-yellow-400'
    };
    return colors[rarity];
  };
  return {
    achievements: ACHIEVEMENTS,
    userAchievements,
    streaks,
    totalPoints,
    checkAchievement,
    unlockAchievement,
    updateStreak,
    getProgress,
    getUnlockedRewards,
    getRarityColor
  };
}