import React, { useEffect, useState } from 'react';
import { AlertTriangle, Clock, CheckCircle, XCircle } from 'lucide-react';
import { getRateLimitStatus, formatRetryAfter, isRateLimited } from '../utils/rateLimiting';
interface RateLimitIndicatorProps {
  identifier: string;
  maxRequests: number;
  windowMs: number;
  showAlways?: boolean;
  onBlocked?: () => void;
}
export function RateLimitIndicator({
  identifier,
  maxRequests,
  windowMs,
  showAlways = false,
  onBlocked
}: RateLimitIndicatorProps) {
  const [status, setStatus] = useState(() => getRateLimitStatus({
    identifier,
    maxRequests,
    windowMs
  }));
  useEffect(() => {
    const interval = setInterval(() => {
      const newStatus = getRateLimitStatus({
        identifier,
        maxRequests,
        windowMs
      });
      setStatus(newStatus);
      if (newStatus.status === 'blocked' && onBlocked) {
        onBlocked();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [identifier, maxRequests, windowMs, onBlocked]);
  // Only show if warning/danger/blocked or showAlways is true
  if (!showAlways && status.status === 'safe') {
    return null;
  }
  const {
    limited,
    retryAfter
  } = isRateLimited({
    identifier,
    maxRequests,
    windowMs
  });
  const getStatusColor = () => {
    switch (status.status) {
      case 'blocked':
        return 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/50 text-red-800 dark:text-red-200';
      case 'danger':
        return 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-900/50 text-orange-800 dark:text-orange-200';
      case 'warning':
        return 'bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-900/50 text-yellow-800 dark:text-yellow-200';
      default:
        return 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900/50 text-green-800 dark:text-green-200';
    }
  };
  const getStatusIcon = () => {
    switch (status.status) {
      case 'blocked':
        return <XCircle className="w-4 h-4" />;
      case 'danger':
        return <AlertTriangle className="w-4 h-4" />;
      case 'warning':
        return <Clock className="w-4 h-4" />;
      default:
        return <CheckCircle className="w-4 h-4" />;
    }
  };
  const getStatusMessage = () => {
    if (limited && retryAfter) {
      return `Rate limit exceeded. Try again in ${formatRetryAfter(retryAfter)}`;
    }
    if (status.status === 'danger') {
      return `${status.remaining} request${status.remaining !== 1 ? 's' : ''} remaining`;
    }
    if (status.status === 'warning') {
      return `${status.remaining} of ${status.total} requests remaining`;
    }
    return `${status.remaining} of ${status.total} requests available`;
  };
  return <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm ${getStatusColor()}`} role="status" aria-live="polite">
      {getStatusIcon()}
      <span className="font-medium">{getStatusMessage()}</span>

      {/* Progress bar */}
      {!limited && <div className="flex-1 max-w-[100px] h-1.5 bg-white/30 dark:bg-black/30 rounded-full overflow-hidden">
          <div className="h-full transition-all duration-300 rounded-full" style={{
        width: `${status.percentage}%`,
        backgroundColor: status.status === 'danger' ? 'rgb(239 68 68)' : status.status === 'warning' ? 'rgb(245 158 11)' : 'rgb(34 197 94)'
      }} />
        </div>}
    </div>;
}
// Compact version for inline display
export function RateLimitBadge({
  identifier,
  maxRequests,
  windowMs
}: Omit<RateLimitIndicatorProps, 'showAlways' | 'onBlocked'>) {
  const [status, setStatus] = useState(() => getRateLimitStatus({
    identifier,
    maxRequests,
    windowMs
  }));
  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(getRateLimitStatus({
        identifier,
        maxRequests,
        windowMs
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [identifier, maxRequests, windowMs]);
  if (status.status === 'safe') {
    return null;
  }
  const getColor = () => {
    switch (status.status) {
      case 'blocked':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'danger':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      default:
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    }
  };
  return <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getColor()}`}>
      <Clock className="w-3 h-3" />
      {status.remaining}/{status.total}
    </span>;
}