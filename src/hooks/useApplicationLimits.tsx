import React, { useCallback, useState } from 'react';
import { mockApplicationQuotas, ApplicationQuota, canApply, getRemainingApplications, tierLimits, SubscriptionTier } from '../data/mockApplicationLimits';
export function useApplicationLimits() {
  const [quotas, setQuotas] = useState<ApplicationQuota[]>(mockApplicationQuotas);
  const getQuota = useCallback((userId: string) => {
    return quotas.find(q => q.userId === userId);
  }, [quotas]);
  const checkCanApply = useCallback((userId: string) => {
    const quota = getQuota(userId);
    if (!quota) {
      return {
        canApply: false,
        reason: 'No quota found for user'
      };
    }
    return canApply(quota);
  }, [getQuota]);
  const getRemaining = useCallback((userId: string) => {
    const quota = getQuota(userId);
    if (!quota) {
      return {
        daily: 0,
        weekly: 0,
        monthly: 0
      };
    }
    return getRemainingApplications(quota);
  }, [getQuota]);
  const recordApplication = useCallback((userId: string) => {
    setQuotas(prev => prev.map(q => q.userId === userId ? {
      ...q,
      dailyUsed: q.dailyUsed + 1,
      weeklyUsed: q.weeklyUsed + 1,
      monthlyUsed: q.monthlyUsed + 1
    } : q));
  }, []);
  const addBonusApplications = useCallback((userId: string, amount: number) => {
    setQuotas(prev => prev.map(q => q.userId === userId ? {
      ...q,
      bonusApplications: q.bonusApplications + amount
    } : q));
  }, []);
  const applySpamPenalty = useCallback((userId: string, expiresAt: string) => {
    setQuotas(prev => prev.map(q => q.userId === userId ? {
      ...q,
      spamPenalty: true,
      penaltyExpiresAt: expiresAt
    } : q));
  }, []);
  const getTierLimits = useCallback((tier: SubscriptionTier) => {
    return tierLimits[tier];
  }, []);
  return {
    quotas,
    getQuota,
    checkCanApply,
    getRemaining,
    recordApplication,
    addBonusApplications,
    applySpamPenalty,
    getTierLimits
  };
}