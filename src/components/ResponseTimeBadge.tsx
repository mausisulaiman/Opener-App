import React from 'react';
import { Clock, Zap } from 'lucide-react';
import { ResponseTimeRecord, getResponseBadgeLabel, getResponseBadgeColor, formatResponseTime } from '../data/mockResponseTimes';
import { Badge } from './ui/Badge';
interface ResponseTimeBadgeProps {
  responseTime: ResponseTimeRecord;
  showDetails?: boolean;
}
export function ResponseTimeBadge({
  responseTime,
  showDetails = false
}: ResponseTimeBadgeProps) {
  if (responseTime.badges.length === 0) return null;
  const primaryBadge = responseTime.badges[0];
  const badgeLabel = getResponseBadgeLabel(primaryBadge);
  const badgeColor = getResponseBadgeColor(primaryBadge);
  if (!showDetails) {
    return <Badge variant="default" className={badgeColor}>
        {primaryBadge === 'lightning-fast' && <Zap className="w-3 h-3 mr-1" />}
        {primaryBadge !== 'lightning-fast' && <Clock className="w-3 h-3 mr-1" />}
        {badgeLabel}
      </Badge>;
  }
  return <div className="space-y-2">
      <Badge variant="default" className={badgeColor}>
        {primaryBadge === 'lightning-fast' && <Zap className="w-3 h-3 mr-1" />}
        {primaryBadge !== 'lightning-fast' && <Clock className="w-3 h-3 mr-1" />}
        {badgeLabel}
      </Badge>
      <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
        <div className="flex justify-between">
          <span>Avg. message response:</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {formatResponseTime(responseTime.averageMessageResponseTime)}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Response rate:</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {responseTime.responseRate}%
          </span>
        </div>
        <div className="flex justify-between">
          <span>Fast responses:</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {responseTime.fastResponses} / {responseTime.totalResponses}
          </span>
        </div>
      </div>
    </div>;
}