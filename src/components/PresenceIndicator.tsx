import React, { Component } from 'react';
import { PresenceStatus } from '../hooks/usePresence';
interface PresenceIndicatorProps {
  status: PresenceStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}
export function PresenceIndicator({
  status,
  size = 'md',
  showLabel = false,
  className = ''
}: PresenceIndicatorProps) {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4'
  };
  const statusConfig = {
    online: {
      color: 'bg-green-500',
      label: 'Online',
      ring: 'ring-green-500/20'
    },
    away: {
      color: 'bg-yellow-500',
      label: 'Away',
      ring: 'ring-yellow-500/20'
    },
    busy: {
      color: 'bg-red-500',
      label: 'Busy',
      ring: 'ring-red-500/20'
    },
    offline: {
      color: 'bg-gray-400',
      label: 'Offline',
      ring: 'ring-gray-400/20'
    }
  };
  const config = statusConfig[status];
  if (showLabel) {
    return <div className={`flex items-center gap-2 ${className}`}>
        <div className={`${sizeClasses[size]} ${config.color} rounded-full ring-2 ${config.ring}`} />
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {config.label}
        </span>
      </div>;
  }
  return <div className={`${sizeClasses[size]} ${config.color} rounded-full ring-2 ${config.ring} ${className}`} title={config.label} />;
}
// Avatar with presence indicator
interface AvatarWithPresenceProps {
  src?: string;
  alt: string;
  status: PresenceStatus;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}
export function AvatarWithPresence({
  src,
  alt,
  status,
  size = 'md'
}: AvatarWithPresenceProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };
  const presenceSizes = {
    sm: 'sm',
    md: 'sm',
    lg: 'md',
    xl: 'lg'
  } as const;
  return <div className="relative inline-block">
      <img src={src || `https://ui-avatars.com/api/?name=${encodeURIComponent(alt)}`} alt={alt} className={`${sizeClasses[size]} rounded-full object-cover`} />
      <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4">
        <PresenceIndicator status={status} size={presenceSizes[size]} />
      </div>
    </div>;
}