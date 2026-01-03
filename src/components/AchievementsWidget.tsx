import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Flame, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useAchievements } from '../hooks/useAchievements';
interface AchievementsWidgetProps {
  userId: string;
}
export function AchievementsWidget({
  userId
}: AchievementsWidgetProps) {
  const {
    achievements,
    userAchievements,
    streaks,
    totalPoints
  } = useAchievements(userId);
  const unlockedCount = userAchievements.length;
  const totalAchievements = achievements.length;
  const currentStreak = streaks.find(s => s.type === 'application')?.current || 0;
  const completionRate = Math.round(unlockedCount / totalAchievements * 100);
  // Get next achievement to unlock
  const nextAchievement = achievements.find(a => !userAchievements.some(ua => ua.id === a.id));
  return <Card className="p-6 bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 dark:from-yellow-950/20 dark:via-orange-950/20 dark:to-amber-950/20 border-2 border-yellow-200 dark:border-yellow-900/50 relative overflow-hidden">
      {/* Animated background sparkles */}
      <div className="absolute inset-0 opacity-20">
        <Sparkles className="absolute top-2 right-2 w-4 h-4 text-yellow-400 animate-pulse" />
        <Trophy className="absolute bottom-2 left-2 w-5 h-5 text-orange-400 animate-pulse" style={{
        animationDelay: '0.5s'
      }} />
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              Achievements
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {completionRate}% Complete
            </p>
          </div>
          <Link to="/achievements">
            <Button size="sm" variant="outline">
              View All
            </Button>
          </Link>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-500" style={{
            width: `${completionRate}%`
          }} />
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {unlockedCount} of {totalAchievements} unlocked
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <p className="text-xs text-gray-600 dark:text-gray-400">Points</p>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {totalPoints.toLocaleString()}
            </p>
          </div>

          <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <p className="text-xs text-gray-600 dark:text-gray-400">Streak</p>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {currentStreak} days
            </p>
          </div>
        </div>

        {/* Next Achievement */}
        {nextAchievement && <div className="p-3 bg-white dark:bg-gray-800 rounded-lg mb-4">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              Next Achievement:
            </p>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{nextAchievement.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm text-gray-900 dark:text-white truncate">
                  {nextAchievement.name}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                  {nextAchievement.description}
                </p>
              </div>
            </div>
          </div>}

        {/* CTA */}
        <Link to="/achievements">
          <Button fullWidth size="sm" className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 border-none">
            View All Achievements
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </Card>;
}