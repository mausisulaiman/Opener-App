import React from 'react';
import { CheckCircle, Shield } from 'lucide-react';
interface VerificationBadgeProps {
  type: 'verified' | 'premium' | 'top-rated';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}
export function VerificationBadge({
  type,
  size = 'md',
  showLabel = false,
  className = ''
}: VerificationBadgeProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };
  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };
  const badges = {
    verified: {
      icon: CheckCircle,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      label: 'Verified',
      tooltip: 'Identity and business verified'
    },
    premium: {
      icon: Shield,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
      label: 'Premium',
      tooltip: 'Premium member with enhanced features'
    },
    'top-rated': {
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      label: 'Top Rated',
      tooltip: '4.8+ average rating with 10+ reviews'
    }
  };
  const badge = badges[type];
  const Icon = badge.icon;
  if (showLabel) {
    return <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${badge.bgColor} ${badge.color} font-medium ${textSizeClasses[size]} ${className}`} title={badge.tooltip}>
        <Icon className={`${sizeClasses[size]} fill-current`} />
        {badge.label}
      </span>;
  }
  return <span className={`inline-flex items-center ${badge.color} ${className}`} title={badge.tooltip}>
      <Icon className={`${sizeClasses[size]} fill-current`} />
    </span>;
}