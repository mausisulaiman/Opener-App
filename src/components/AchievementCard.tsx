import React from 'react';
import { Lock, CheckCircle2, Gift } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Achievement } from '../hooks/useAchievements';
interface AchievementCardProps {
  achievement: Achievement;
  isUnlocked: boolean;
  progress?: number;
}
export function AchievementCard({
  achievement,
  isUnlocked,
  progress = 0
}: AchievementCardProps) {
  const rarityColors = {
    common: 'from-gray-500 to-gray-600',
    rare: 'from-blue-500 to-blue-600',
    epic: 'from-purple-500 to-purple-600',
    legendary: 'from-yellow-500 to-orange-600'
  };
  const rarityBadgeColors = {
    common: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    rare: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    epic: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    legendary: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-none'
  };
  return <Card className={`p-4 transition-all duration-300 ${isUnlocked ? 'border-2 border-green-500 dark:border-green-600 shadow-lg' : 'opacity-60 hover:opacity-80'}`}>
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 bg-gradient-to-br ${isUnlocked ? rarityColors[achievement.rarity] : 'from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800'}`}>
          {isUnlocked ? achievement.icon : <Lock className="w-8 h-8 text-white" />}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                {achievement.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {achievement.description}
              </p>
            </div>
            {isUnlocked && <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />}
          </div>

          {/* Rarity & Points */}
          <div className="flex items-center gap-2 mb-2">
            <Badge className={`text-xs ${rarityBadgeColors[achievement.rarity]}`}>
              {achievement.rarity.toUpperCase()}
            </Badge>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {achievement.points} pts
            </span>
          </div>

          {/* Progress Bar (if not unlocked) */}
          {!isUnlocked && progress > 0 && <div className="mt-2">
              <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500" style={{
              width: `${progress}%`
            }} />
              </div>
            </div>}

          {/* Reward */}
          {achievement.reward && isUnlocked && <div className="mt-3 p-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50 rounded-lg">
              <div className="flex items-center gap-2 text-xs text-green-700 dark:text-green-300">
                <Gift className="w-3 h-3" />
                <span className="font-medium">
                  {achievement.reward.description}
                </span>
              </div>
            </div>}
        </div>
      </div>
    </Card>;
}