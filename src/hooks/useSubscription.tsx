import React from 'react';
import { useAuth } from './useAuth';
import { SubscriptionTier, BillingCycle, SubscriptionStatus } from '../data/mockUsers';
export interface PlanFeature {
  text: string;
  included: boolean;
}
export interface Plan {
  id: SubscriptionTier;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  description: string;
  features: PlanFeature[];
  highlight?: boolean;
}
export const ARTIST_PLANS: Plan[] = [{
  id: 'bronze',
  name: 'Bronze',
  priceMonthly: 0,
  priceAnnual: 0,
  description: 'Start building your presence',
  features: [{
    text: '3 applications per day',
    included: true
  }, {
    text: 'Basic profile',
    included: true
  }, {
    text: 'Standard messaging',
    included: true
  }, {
    text: '30-day analytics',
    included: true
  }, {
    text: 'Tour planning (1 tour)',
    included: true
  }, {
    text: 'Break-even calculator',
    included: true
  }, {
    text: 'Advanced features',
    included: false
  }]
}, {
  id: 'silver',
  name: 'Basic',
  priceMonthly: 25,
  priceAnnual: 249,
  description: 'Essential tools for growing artists',
  features: [{
    text: '10 applications per day',
    included: true
  }, {
    text: 'Enhanced profile',
    included: true
  }, {
    text: 'Priority placement',
    included: true
  }, {
    text: '6-month analytics',
    included: true
  }, {
    text: 'Tour planning (2 tours)',
    included: true
  }, {
    text: 'Performance tracking (20 shows)',
    included: true
  }, {
    text: 'Basic revenue forecasting',
    included: true
  }, {
    text: 'Co-bill matching (10/month)',
    included: true
  }, {
    text: 'Video testimonials (5)',
    included: true
  }, {
    text: 'Advanced analytics',
    included: false
  }]
}, {
  id: 'gold',
  name: 'Pro',
  priceMonthly: 55,
  priceAnnual: 548,
  description: 'Complete toolkit for serious artists',
  highlight: true,
  features: [{
    text: 'Everything in Basic',
    included: true
  }, {
    text: '25 applications per day',
    included: true
  }, {
    text: 'Unlimited tour planning',
    included: true
  }, {
    text: 'Advanced analytics & insights',
    included: true
  }, {
    text: 'ML-powered revenue forecasting',
    included: true
  }, {
    text: 'Full tax preparation tools',
    included: true
  }, {
    text: 'Sonic similarity matching',
    included: true
  }, {
    text: 'Press kit generator (AI)',
    included: true
  }, {
    text: 'Unlimited endorsements',
    included: true
  }, {
    text: 'Weekly seasonal alerts',
    included: true
  }, {
    text: 'Featured placement',
    included: true
  }]
}, {
  id: 'platinum',
  name: 'Enterprise',
  priceMonthly: 99,
  priceAnnual: 988,
  description: 'Maximum exposure & automation',
  features: [{
    text: 'Everything in Pro',
    included: true
  }, {
    text: 'Unlimited applications',
    included: true
  }, {
    text: 'Team accounts (unlimited)',
    included: true
  }, {
    text: 'API access',
    included: true
  }, {
    text: 'Custom branding',
    included: true
  }, {
    text: 'Analytics export',
    included: true
  }, {
    text: 'Priority support',
    included: true
  }, {
    text: 'Dedicated account manager',
    included: true
  }]
}];
export const PROMOTER_PLANS: Plan[] = [{
  id: 'bronze',
  name: 'Bronze',
  priceMonthly: 0,
  priceAnnual: 0,
  description: 'Test the platform',
  features: [{
    text: '2 openings per month',
    included: true
  }, {
    text: 'Unlimited applications received',
    included: true
  }, {
    text: 'Basic filtering',
    included: true
  }, {
    text: 'Standard messaging',
    included: true
  }, {
    text: 'Single venue management',
    included: true
  }, {
    text: 'Unlimited openings',
    included: false
  }, {
    text: 'Advanced filtering',
    included: false
  }, {
    text: 'Analytics dashboard',
    included: false
  }, {
    text: 'Attendance predictions',
    included: false
  }]
}, {
  id: 'silver',
  name: 'Basic',
  priceMonthly: 49,
  priceAnnual: 489,
  description: 'Essential booking tools',
  features: [{
    text: 'Unlimited openings',
    included: true
  }, {
    text: 'Advanced applicant filtering',
    included: true
  }, {
    text: 'Applicant scoring & ranking',
    included: true
  }, {
    text: 'Basic analytics dashboard',
    included: true
  }, {
    text: 'Email templates',
    included: true
  }, {
    text: 'Promoter relationship tracking',
    included: true
  }, {
    text: 'Basic attendance predictions',
    included: true
  }, {
    text: 'Auto-post to 2 social platforms',
    included: true
  }, {
    text: 'Multi-venue management (2 venues)',
    included: true
  }, {
    text: 'Dynamic pricing',
    included: false
  }, {
    text: 'Sponsor matching',
    included: false
  }, {
    text: 'Advanced multi-venue',
    included: false
  }]
}, {
  id: 'gold',
  name: 'Pro',
  priceMonthly: 99,
  priceAnnual: 988,
  description: 'Professional booking management',
  highlight: true,
  features: [{
    text: 'Everything in Basic',
    included: true
  }, {
    text: 'ML-powered attendance predictions',
    included: true
  }, {
    text: 'AI dynamic pricing recommendations',
    included: true
  }, {
    text: 'Full social + email automation',
    included: true
  }, {
    text: 'Sponsor matching (5/month)',
    included: true
  }, {
    text: 'Multi-venue management (5 venues)',
    included: true
  }, {
    text: 'Bulk messaging',
    included: true
  }, {
    text: 'Widget generator',
    included: true
  }, {
    text: 'Advanced analytics & insights',
    included: true
  }, {
    text: 'Calendar integrations',
    included: true
  }, {
    text: 'Application tracking pipeline',
    included: true
  }, {
    text: 'Venue analytics',
    included: true
  }, {
    text: 'Multi-user team accounts (5)',
    included: true
  }, {
    text: 'Venue network features',
    included: false
  }, {
    text: 'White-label solution',
    included: false
  }]
}, {
  id: 'platinum',
  name: 'Enterprise',
  priceMonthly: 199,
  priceAnnual: 1988,
  description: 'Enterprise-grade platform',
  features: [{
    text: 'Everything in Pro',
    included: true
  }, {
    text: 'Advanced ML + historical analysis',
    included: true
  }, {
    text: 'Real-time dynamic pricing engine',
    included: true
  }, {
    text: 'Complete automation suite + analytics',
    included: true
  }, {
    text: 'Unlimited sponsor matching',
    included: true
  }, {
    text: 'Multi-venue management (15 venues)',
    included: true
  }, {
    text: 'Multi-user team accounts (15)',
    included: true
  }, {
    text: 'Custom branding',
    included: true
  }, {
    text: 'API access',
    included: true
  }, {
    text: 'Priority applicant pool',
    included: true
  }, {
    text: 'Automated workflows',
    included: true
  }, {
    text: 'Dedicated account manager',
    included: true
  }, {
    text: 'Venue network features',
    included: false
  }, {
    text: 'White-label solution',
    included: false
  }]
}];
export interface EnterprisePlan {
  id: string;
  name: string;
  priceMonthly: number;
  description: string;
  features: PlanFeature[];
  contactSales?: boolean;
}
export const ENTERPRISE_PROMOTER_PLANS: EnterprisePlan[] = [{
  id: 'venue_network',
  name: 'Venue Network',
  priceMonthly: 999,
  description: 'For venue chains and booking networks',
  features: [{
    text: 'Everything in Enterprise',
    included: true
  }, {
    text: 'Unlimited venue management',
    included: true
  }, {
    text: 'Unlimited team accounts',
    included: true
  }, {
    text: 'Cross-venue analytics & reporting',
    included: true
  }, {
    text: 'Centralized booking dashboard',
    included: true
  }, {
    text: 'Network-wide artist database',
    included: true
  }, {
    text: 'Shared calendars across venues',
    included: true
  }, {
    text: 'Bulk operations & scheduling',
    included: true
  }, {
    text: 'Advanced revenue optimization',
    included: true
  }, {
    text: 'Network performance insights',
    included: true
  }, {
    text: 'Custom integrations',
    included: true
  }, {
    text: 'Priority onboarding & training',
    included: true
  }, {
    text: 'Quarterly business reviews',
    included: true
  }, {
    text: 'White-label solution',
    included: false
  }]
}, {
  id: 'white_label',
  name: 'White-Label Solution',
  priceMonthly: 2500,
  description: 'Complete branded platform for large promoters',
  contactSales: true,
  features: [{
    text: 'Everything in Venue Network',
    included: true
  }, {
    text: 'Fully branded platform (your logo, colors)',
    included: true
  }, {
    text: 'Custom domain (yourbrand.com)',
    included: true
  }, {
    text: 'Branded mobile apps (iOS & Android)',
    included: true
  }, {
    text: 'Custom email templates & notifications',
    included: true
  }, {
    text: 'White-labeled artist portal',
    included: true
  }, {
    text: 'Custom feature development',
    included: true
  }, {
    text: 'Dedicated development team',
    included: true
  }, {
    text: 'SLA guarantees (99.9% uptime)',
    included: true
  }, {
    text: 'Advanced security & compliance',
    included: true
  }, {
    text: 'Custom reporting & analytics',
    included: true
  }, {
    text: 'API & webhook customization',
    included: true
  }, {
    text: 'Dedicated account team',
    included: true
  }, {
    text: 'Monthly strategy sessions',
    included: true
  }]
}];
export function useSubscription() {
  const {
    user,
    updateUser
  } = useAuth();
  const currentTier = user?.subscriptionTier || 'bronze';
  const currentBilling = user?.subscriptionBilling || 'monthly';
  const currentStatus = user?.subscriptionStatus || 'active';
  const upgradeTier = (tier: SubscriptionTier, billing: BillingCycle) => {
    // In a real app, this would trigger a payment flow
    const now = new Date();
    const nextYear = new Date(now);
    nextYear.setFullYear(now.getFullYear() + 1);
    const nextMonth = new Date(now);
    nextMonth.setMonth(now.getMonth() + 1);
    updateUser({
      subscriptionTier: tier,
      subscriptionBilling: billing,
      subscriptionStatus: 'active',
      subscriptionStartDate: now.toISOString(),
      subscriptionEndDate: billing === 'annual' ? nextYear.toISOString() : nextMonth.toISOString()
    });
  };
  const downgradeTier = (tier: SubscriptionTier) => {
    // In a real app, this might be scheduled for end of billing cycle
    updateUser({
      subscriptionTier: tier,
      subscriptionBilling: 'monthly' // Reset to monthly for bronze tier usually
    });
  };
  const cancelSubscription = () => {
    updateUser({
      subscriptionStatus: 'canceled'
    });
  };
  const reactivateSubscription = () => {
    updateUser({
      subscriptionStatus: 'active'
    });
  };
  const checkFeatureAccess = (requiredTier: SubscriptionTier): boolean => {
    const tierOrder: SubscriptionTier[] = ['bronze', 'silver', 'gold', 'platinum'];
    const currentIndex = tierOrder.indexOf(currentTier);
    const requiredIndex = tierOrder.indexOf(requiredTier);
    return currentIndex >= requiredIndex;
  };
  return {
    currentTier,
    currentBilling,
    currentStatus,
    upgradeTier,
    downgradeTier,
    cancelSubscription,
    reactivateSubscription,
    checkFeatureAccess,
    plans: user?.type === 'artist' ? ARTIST_PLANS : PROMOTER_PLANS
  };
}