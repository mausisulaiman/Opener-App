import React from 'react';
import { Sparkles, TrendingUp, Target } from 'lucide-react';
import { Badge } from './ui/Badge';
interface MatchScoreBadgeProps {
  score: number;
  isPerfectMatch?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}
export function MatchScoreBadge({
  score,
  isPerfectMatch = false,
  size = 'md',
  showLabel = true
}: MatchScoreBadgeProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'from-green-500 to-emerald-500';
    if (score >= 75) return 'from-blue-500 to-indigo-500';
    if (score >= 60) return 'from-yellow-500 to-orange-500';
    return 'from-gray-400 to-gray-500';
  };
  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Excellent Match';
    if (score >= 75) return 'Great Match';
    if (score >= 60) return 'Good Match';
    return 'Fair Match';
  };
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  };
  if (isPerfectMatch) {
    return <Badge className={`bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none ${sizeClasses[size]} flex items-center gap-1.5 animate-pulse`}>
        <Sparkles className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
        <span className="font-bold">Perfect Match</span>
      </Badge>;
  }
  return <Badge className={`bg-gradient-to-r ${getScoreColor(score)} text-white border-none ${sizeClasses[size]} flex items-center gap-1.5`}>
      <Target className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
      <span className="font-bold">{score}%</span>
      {showLabel && size !== 'sm' && <span className="hidden sm:inline">{getScoreLabel(score)}</span>}
    </Badge>;
}