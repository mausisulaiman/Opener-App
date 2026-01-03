export type SubscriptionTier = 'free' | 'basic' | 'pro' | 'enterprise';
export interface ApplicationQuota {
  userId: string;
  tier: SubscriptionTier;

  // Limits
  dailyLimit: number;
  weeklyLimit: number;
  monthlyLimit: number;

  // Usage
  dailyUsed: number;
  weeklyUsed: number;
  monthlyUsed: number;

  // Reset dates
  dailyResetAt: string;
  weeklyResetAt: string;
  monthlyResetAt: string;

  // Quality modifiers
  qualityScore: number; // 0-100, affects limits
  bonusApplications: number; // Earned through good behavior

  // Penalties
  spamPenalty: boolean;
  penaltyExpiresAt?: string;
}
export interface ApplicationLimit {
  tier: SubscriptionTier;
  dailyLimit: number;
  weeklyLimit: number;
  monthlyLimit: number;
  features: string[];
}
export const tierLimits: Record<SubscriptionTier, ApplicationLimit> = {
  free: {
    tier: 'free',
    dailyLimit: 3,
    weeklyLimit: 10,
    monthlyLimit: 30,
    features: ['3 applications per day', '10 applications per week', 'Basic profile']
  },
  basic: {
    tier: 'basic',
    dailyLimit: 10,
    weeklyLimit: 40,
    monthlyLimit: 120,
    features: ['10 applications per day', '40 applications per week', 'Enhanced profile', 'Priority support']
  },
  pro: {
    tier: 'pro',
    dailyLimit: 25,
    weeklyLimit: 100,
    monthlyLimit: 300,
    features: ['25 applications per day', '100 applications per week', 'Premium profile features', 'Analytics dashboard', 'Featured placement']
  },
  enterprise: {
    tier: 'enterprise',
    dailyLimit: -1,
    // Unlimited
    weeklyLimit: -1,
    monthlyLimit: -1,
    features: ['Unlimited applications', 'Dedicated account manager', 'Custom branding', 'API access']
  }
};
export const mockApplicationQuotas: ApplicationQuota[] = [{
  userId: 'u1',
  tier: 'basic',
  dailyLimit: 10,
  weeklyLimit: 40,
  monthlyLimit: 120,
  dailyUsed: 3,
  weeklyUsed: 12,
  monthlyUsed: 45,
  dailyResetAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  weeklyResetAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
  monthlyResetAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
  qualityScore: 85,
  bonusApplications: 2,
  spamPenalty: false
}, {
  userId: 'u4',
  tier: 'free',
  dailyLimit: 3,
  weeklyLimit: 10,
  monthlyLimit: 30,
  dailyUsed: 2,
  weeklyUsed: 8,
  monthlyUsed: 28,
  dailyResetAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  weeklyResetAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
  monthlyResetAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
  qualityScore: 72,
  bonusApplications: 0,
  spamPenalty: false
}];
export function getQuotaForUser(userId: string): ApplicationQuota | undefined {
  return mockApplicationQuotas.find(q => q.userId === userId);
}
export function canApply(quota: ApplicationQuota): {
  canApply: boolean;
  reason?: string;
  limitType?: 'daily' | 'weekly' | 'monthly';
} {
  if (quota.spamPenalty) {
    return {
      canApply: false,
      reason: 'Account temporarily restricted due to spam detection'
    };
  }

  // Check if unlimited (enterprise)
  if (quota.dailyLimit === -1) {
    return {
      canApply: true
    };
  }

  // Check daily limit
  if (quota.dailyUsed >= quota.dailyLimit + quota.bonusApplications) {
    return {
      canApply: false,
      reason: `Daily limit reached (${quota.dailyLimit} applications)`,
      limitType: 'daily'
    };
  }

  // Check weekly limit
  if (quota.weeklyUsed >= quota.weeklyLimit) {
    return {
      canApply: false,
      reason: `Weekly limit reached (${quota.weeklyLimit} applications)`,
      limitType: 'weekly'
    };
  }

  // Check monthly limit
  if (quota.monthlyUsed >= quota.monthlyLimit) {
    return {
      canApply: false,
      reason: `Monthly limit reached (${quota.monthlyLimit} applications)`,
      limitType: 'monthly'
    };
  }
  return {
    canApply: true
  };
}
export function getRemainingApplications(quota: ApplicationQuota): {
  daily: number;
  weekly: number;
  monthly: number;
} {
  return {
    daily: Math.max(0, quota.dailyLimit + quota.bonusApplications - quota.dailyUsed),
    weekly: Math.max(0, quota.weeklyLimit - quota.weeklyUsed),
    monthly: Math.max(0, quota.monthlyLimit - quota.monthlyUsed)
  };
}