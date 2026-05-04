import React from 'react';
import { AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import { ApplicationQuota, getRemainingApplications } from '../data/mockApplicationLimits';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
interface ApplicationLimitWarningProps {
  quota: ApplicationQuota;
  onUpgrade?: () => void;
}
export function ApplicationLimitWarning({
  quota,
  onUpgrade
}: ApplicationLimitWarningProps) {
  const remaining = getRemainingApplications(quota);
  const isLow = remaining.daily <= 2 || remaining.weekly <= 5;
  if (!isLow) return null;
  const getResetTime = (resetDate: string) => {
    const reset = new Date(resetDate);
    const now = new Date();
    const hours = Math.round((reset.getTime() - now.getTime()) / (1000 * 60 * 60));
    if (hours < 1) return 'less than 1 hour';
    if (hours < 24) return `${hours} hours`;
    const days = Math.round(hours / 24);
    return `${days} ${days === 1 ? 'day' : 'days'}`;
  };
  return <Card className="p-4 border-yellow-200 dark:border-yellow-900/50 bg-yellow-50 dark:bg-yellow-900/20">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
            Application Limit Warning
          </h3>
          <div className="space-y-2 text-sm text-yellow-800 dark:text-yellow-200">
            <div className="flex items-center justify-between">
              <span>Daily applications remaining:</span>
              <Badge variant="default" className="bg-yellow-200 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200">
                {remaining.daily} / {quota.dailyLimit}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Weekly applications remaining:</span>
              <Badge variant="default" className="bg-yellow-200 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200">
                {remaining.weekly} / {quota.weeklyLimit}
              </Badge>
            </div>
            {quota.bonusApplications > 0 && <div className="flex items-center gap-2 text-xs text-green-700 dark:text-green-300">
                <TrendingUp className="w-3 h-3" />
                <span>
                  +{quota.bonusApplications} bonus applications earned
                </span>
              </div>}
            <div className="flex items-center gap-2 text-xs text-yellow-700 dark:text-yellow-300 mt-3">
              <Clock className="w-3 h-3" />
              <span>
                Daily limit resets in {getResetTime(quota.dailyResetAt)}
              </span>
            </div>
          </div>
          {onUpgrade && quota.tier !== 'enterprise' && <Button size="sm" onClick={onUpgrade} className="mt-3 bg-yellow-600 hover:bg-yellow-700 text-white border-none">
              <TrendingUp className="w-4 h-4 mr-2" />
              Upgrade for More Applications
            </Button>}
        </div>
      </div>
    </Card>;
}