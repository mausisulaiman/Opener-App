export interface FeatureLimit {
  free: number | boolean;
  basic: number | boolean;
  pro: number | boolean;
  enterprise: number | boolean;
}
export interface SubscriptionFeatures {
  // Application limits
  dailyApplications: FeatureLimit;
  weeklyApplications: FeatureLimit;
  monthlyApplications: FeatureLimit;

  // Posting features
  bulkPosting: FeatureLimit; // Max dates per bulk post
  savedTemplates: FeatureLimit;

  // Team features
  teamMembers: FeatureLimit;

  // Verification
  verification: {
    free: 'manual' | 'standard' | 'priority' | 'instant';
    basic: 'manual' | 'standard' | 'priority' | 'instant';
    pro: 'manual' | 'standard' | 'priority' | 'instant';
    enterprise: 'manual' | 'standard' | 'priority' | 'instant';
  };

  // Analytics
  advancedAnalytics: FeatureLimit;
  exportData: FeatureLimit;

  // Communication
  prioritySupport: FeatureLimit;
  dedicatedManager: FeatureLimit;

  // Visibility
  featuredPlacement: FeatureLimit;
  customBranding: FeatureLimit;

  // Integration
  apiAccess: FeatureLimit;
  webhooks: FeatureLimit;

  // NEW: Tour Planning & Logistics
  tourPlanning: FeatureLimit;
  routeOptimization: FeatureLimit;
  tourBuddyFinder: FeatureLimit;
  travelCostCalculator: FeatureLimit;

  // NEW: Performance Insights & Analytics
  setlistTracking: FeatureLimit; // Number of shows tracked
  performanceMetrics: FeatureLimit;
  careerAnalytics: FeatureLimit;
  comparativeAnalytics: FeatureLimit;

  // NEW: Collaborative Booking & Networking
  coBillMatching: FeatureLimit; // Matches per month
  venueCircuits: FeatureLimit;
  promoterRelationships: FeatureLimit;
  artistReferrals: FeatureLimit; // Referrals per month

  // NEW: Financial Intelligence
  revenueForecast: FeatureLimit;
  taxPreparation: FeatureLimit;
  breakEvenCalculator: FeatureLimit;
  pricingRecommendations: FeatureLimit;

  // NEW: Reputation & Social Proof
  videoTestimonials: FeatureLimit; // Number of testimonials
  highlightReels: FeatureLimit; // Number of reels
  pressKitGenerator: FeatureLimit;
  mediaCoverageTracking: FeatureLimit; // Number of items
  endorsements: FeatureLimit; // Number of endorsements

  // NEW: Advanced Matching & Discovery
  sonicMatching: FeatureLimit;
  vibeSearch: FeatureLimit;
  audienceDemographics: FeatureLimit;
  genreEvolution: FeatureLimit;
  seasonalAlerts: FeatureLimit;

  // NEW: Premium Promoter Tools
  attendancePrediction: FeatureLimit; // ML-based crowd predictions
  dynamicPricing: FeatureLimit; // AI pricing recommendations
  crossPromotionAutomation: FeatureLimit; // Auto social/email
  sponsorMatching: FeatureLimit; // Connect with sponsors
  multiVenueManagement: FeatureLimit; // Number of venues
}
export const subscriptionFeatures: SubscriptionFeatures = {
  dailyApplications: {
    free: 1,
    // Reduced from 3
    basic: 10,
    pro: 25,
    enterprise: -1 // Unlimited
  },
  weeklyApplications: {
    free: 5,
    // Reduced from 10
    basic: 40,
    pro: 100,
    enterprise: -1
  },
  monthlyApplications: {
    free: 10,
    // Reduced from 30 - KEY CHANGE
    basic: 120,
    pro: 300,
    enterprise: -1
  },
  bulkPosting: {
    free: 1,
    // Single posts only
    basic: 5,
    pro: 20,
    enterprise: -1
  },
  savedTemplates: {
    free: 0,
    basic: 3,
    pro: -1,
    // Unlimited
    enterprise: -1
  },
  teamMembers: {
    free: 0,
    basic: 0,
    pro: 3,
    enterprise: -1
  },
  verification: {
    free: 'manual',
    basic: 'standard',
    pro: 'priority',
    enterprise: 'instant'
  },
  advancedAnalytics: {
    free: false,
    basic: false,
    pro: true,
    enterprise: true
  },
  exportData: {
    free: false,
    basic: false,
    pro: true,
    enterprise: true
  },
  prioritySupport: {
    free: false,
    basic: true,
    pro: true,
    enterprise: true
  },
  dedicatedManager: {
    free: false,
    basic: false,
    pro: false,
    enterprise: true
  },
  featuredPlacement: {
    free: false,
    basic: false,
    pro: true,
    enterprise: true
  },
  customBranding: {
    free: false,
    basic: false,
    pro: false,
    enterprise: true
  },
  apiAccess: {
    free: false,
    basic: false,
    pro: false,
    enterprise: true
  },
  webhooks: {
    free: false,
    basic: false,
    pro: false,
    enterprise: true
  },
  // Tour Planning & Logistics
  tourPlanning: {
    free: 1,
    // 1 tour at a time
    basic: 2,
    pro: -1,
    // Unlimited
    enterprise: -1
  },
  routeOptimization: {
    free: false,
    basic: true,
    pro: true,
    enterprise: true
  },
  tourBuddyFinder: {
    free: false,
    basic: true,
    // Same state only
    pro: true,
    // Nationwide
    enterprise: true
  },
  travelCostCalculator: {
    free: false,
    basic: true,
    pro: true,
    enterprise: true
  },
  // Performance Insights & Analytics
  setlistTracking: {
    free: 5,
    // Last 5 shows
    basic: 20,
    pro: -1,
    // Unlimited
    enterprise: -1
  },
  performanceMetrics: {
    free: false,
    basic: true,
    // 6 months
    pro: true,
    // Unlimited
    enterprise: true
  },
  careerAnalytics: {
    free: false,
    basic: true,
    // Basic trajectory
    pro: true,
    // Full analytics
    enterprise: true
  },
  comparativeAnalytics: {
    free: false,
    basic: false,
    pro: true,
    enterprise: true
  },
  // Collaborative Booking & Networking
  coBillMatching: {
    free: 3,
    // 3 matches per month
    basic: 10,
    pro: -1,
    // Unlimited
    enterprise: -1
  },
  venueCircuits: {
    free: false,
    basic: true,
    pro: true,
    enterprise: true
  },
  promoterRelationships: {
    free: 5,
    // Last 5 shows
    basic: -1,
    // All shows
    pro: -1,
    enterprise: -1
  },
  artistReferrals: {
    free: 0,
    basic: 3,
    // 3 per month
    pro: -1,
    // Unlimited
    enterprise: -1
  },
  // Financial Intelligence
  revenueForecast: {
    free: false,
    basic: true,
    // Basic forecasting
    pro: true,
    // Advanced ML-based
    enterprise: true
  },
  taxPreparation: {
    free: false,
    basic: true,
    // Basic categorization
    pro: true,
    // Full 1099 generation
    enterprise: true
  },
  breakEvenCalculator: {
    free: true,
    basic: true,
    pro: true,
    enterprise: true
  },
  pricingRecommendations: {
    free: false,
    basic: true,
    pro: true,
    enterprise: true
  },
  // Reputation & Social Proof
  videoTestimonials: {
    free: 2,
    basic: 5,
    pro: -1,
    // Unlimited
    enterprise: -1
  },
  highlightReels: {
    free: 0,
    basic: 1,
    // 30 seconds
    pro: 5,
    // Up to 2 minutes each
    enterprise: -1
  },
  pressKitGenerator: {
    free: false,
    // Manual only
    basic: true,
    // 3 AI versions
    pro: true,
    // Full AI generator
    enterprise: true
  },
  mediaCoverageTracking: {
    free: 5,
    // 5 items
    basic: 20,
    pro: -1,
    // Unlimited
    enterprise: -1
  },
  endorsements: {
    free: 0,
    basic: 5,
    pro: -1,
    // Unlimited
    enterprise: -1
  },
  // Advanced Matching & Discovery
  sonicMatching: {
    free: false,
    basic: false,
    pro: true,
    enterprise: true
  },
  vibeSearch: {
    free: false,
    basic: true,
    // 3 vibes
    pro: true,
    // All vibes
    enterprise: true
  },
  audienceDemographics: {
    free: false,
    basic: true,
    // Limited data
    pro: true,
    // Complete data
    enterprise: true
  },
  genreEvolution: {
    free: false,
    basic: true,
    // 6 months
    pro: true,
    // Full tracking
    enterprise: true
  },
  seasonalAlerts: {
    free: false,
    basic: true,
    // Monthly
    pro: true,
    // Weekly
    enterprise: true
  },
  // Premium Promoter Tools
  attendancePrediction: {
    free: false,
    basic: true,
    // Basic predictions
    pro: true,
    // ML-powered with confidence scores
    enterprise: true // Advanced ML + historical analysis
  },
  dynamicPricing: {
    free: false,
    basic: false,
    pro: true,
    // AI recommendations
    enterprise: true // Real-time dynamic pricing
  },
  crossPromotionAutomation: {
    free: false,
    basic: true,
    // 2 platforms
    pro: true,
    // All platforms + email
    enterprise: true // Full automation + analytics
  },
  sponsorMatching: {
    free: false,
    basic: false,
    pro: 5,
    // 5 matches per month
    enterprise: -1 // Unlimited
  },
  multiVenueManagement: {
    free: 1,
    // Single venue
    basic: 2,
    // Changed from 1 to 2
    pro: 5,
    // Changed from 3 to 5
    enterprise: 15 // Changed from -1 to 15 (Venue Network = unlimited)
  }
};
export function getFeatureLimit(feature: keyof SubscriptionFeatures, tier: 'free' | 'basic' | 'pro' | 'enterprise'): number | boolean | string {
  return subscriptionFeatures[feature][tier];
}
export function hasFeature(feature: keyof SubscriptionFeatures, tier: 'free' | 'basic' | 'pro' | 'enterprise'): boolean {
  const limit = getFeatureLimit(feature, tier);
  if (typeof limit === 'boolean') return limit;
  if (typeof limit === 'number') return limit !== 0;
  return limit !== 'manual';
}
export function getNewFeaturesAfterUpgrade(fromTier: 'free' | 'basic' | 'pro', toTier: 'basic' | 'pro' | 'enterprise'): string[] {
  const newFeatures: string[] = [];
  const featureDescriptions: Record<string, Record<string, string>> = {
    bulkPosting: {
      basic: 'Bulk posting (up to 5 dates)',
      pro: 'Bulk posting (up to 20 dates)',
      enterprise: 'Unlimited bulk posting'
    },
    savedTemplates: {
      basic: '3 saved templates',
      pro: 'Unlimited templates',
      enterprise: 'Unlimited templates'
    },
    teamMembers: {
      pro: 'Team management (up to 3 members)',
      enterprise: 'Unlimited team members'
    },
    verification: {
      basic: 'Standard verification',
      pro: 'Priority verification',
      enterprise: 'Instant verification'
    },
    advancedAnalytics: {
      pro: 'Advanced analytics dashboard',
      enterprise: 'Advanced analytics dashboard'
    },
    exportData: {
      pro: 'Data export capabilities',
      enterprise: 'Data export capabilities'
    },
    prioritySupport: {
      basic: 'Priority email support',
      pro: 'Priority email support',
      enterprise: 'Priority email support'
    },
    dedicatedManager: {
      enterprise: 'Dedicated account manager'
    },
    featuredPlacement: {
      pro: 'Featured placement in listings',
      enterprise: 'Featured placement in listings'
    },
    customBranding: {
      enterprise: 'Custom branding options'
    },
    apiAccess: {
      enterprise: 'Full API access'
    },
    webhooks: {
      enterprise: 'Webhook integrations'
    },
    // Tour Planning
    tourPlanning: {
      basic: 'Create up to 2 tours',
      pro: 'Unlimited tour planning',
      enterprise: 'Unlimited tour planning'
    },
    routeOptimization: {
      basic: 'AI-powered route optimization',
      pro: 'Advanced route optimization',
      enterprise: 'Advanced route optimization'
    },
    tourBuddyFinder: {
      basic: 'Find tour buddies (same state)',
      pro: 'Find tour buddies (nationwide)',
      enterprise: 'Find tour buddies (nationwide)'
    },
    travelCostCalculator: {
      basic: 'Travel cost calculator',
      pro: 'Advanced cost calculator',
      enterprise: 'Advanced cost calculator'
    },
    // Performance Insights
    setlistTracking: {
      basic: 'Track last 20 shows',
      pro: 'Unlimited setlist tracking',
      enterprise: 'Unlimited setlist tracking'
    },
    performanceMetrics: {
      basic: 'Performance metrics (6 months)',
      pro: 'Full performance analytics',
      enterprise: 'Full performance analytics'
    },
    careerAnalytics: {
      basic: 'Basic career trajectory',
      pro: 'Advanced career analytics',
      enterprise: 'Advanced career analytics'
    },
    comparativeAnalytics: {
      pro: 'Compare to industry benchmarks',
      enterprise: 'Compare to industry benchmarks'
    },
    // Networking
    coBillMatching: {
      basic: '10 co-bill matches/month',
      pro: 'Unlimited co-bill matching',
      enterprise: 'Unlimited co-bill matching'
    },
    venueCircuits: {
      basic: 'Venue circuit recommendations',
      pro: 'Advanced venue circuits',
      enterprise: 'Advanced venue circuits'
    },
    artistReferrals: {
      basic: 'Send 3 referrals/month',
      pro: 'Unlimited artist referrals',
      enterprise: 'Unlimited artist referrals'
    },
    // Financial Intelligence
    revenueForecast: {
      basic: 'Basic revenue forecasting',
      pro: 'ML-powered revenue forecasting',
      enterprise: 'ML-powered revenue forecasting'
    },
    taxPreparation: {
      basic: 'Basic tax categorization',
      pro: 'Full tax prep + 1099 generation',
      enterprise: 'Full tax prep + 1099 generation'
    },
    pricingRecommendations: {
      basic: 'Pricing recommendations',
      pro: 'Advanced pricing intelligence',
      enterprise: 'Advanced pricing intelligence'
    },
    // Reputation
    videoTestimonials: {
      basic: 'Up to 5 video testimonials',
      pro: 'Unlimited video testimonials',
      enterprise: 'Unlimited video testimonials'
    },
    highlightReels: {
      basic: '1 highlight reel (30 sec)',
      pro: '5 highlight reels (2 min each)',
      enterprise: 'Unlimited highlight reels'
    },
    pressKitGenerator: {
      basic: 'AI press kit generator (3 versions)',
      pro: 'Full AI press kit suite',
      enterprise: 'Full AI press kit suite'
    },
    mediaCoverageTracking: {
      basic: 'Track 20 media mentions',
      pro: 'Unlimited media tracking',
      enterprise: 'Unlimited media tracking'
    },
    endorsements: {
      basic: 'Up to 5 endorsements',
      pro: 'Unlimited endorsements',
      enterprise: 'Unlimited endorsements'
    },
    // Advanced Matching
    sonicMatching: {
      pro: 'Sonic similarity matching',
      enterprise: 'Sonic similarity matching'
    },
    vibeSearch: {
      basic: 'Vibe-based search (3 vibes)',
      pro: 'Advanced vibe search (all vibes)',
      enterprise: 'Advanced vibe search (all vibes)'
    },
    audienceDemographics: {
      basic: 'Basic audience demographics',
      pro: 'Complete demographic matching',
      enterprise: 'Complete demographic matching'
    },
    genreEvolution: {
      basic: 'Genre evolution tracking (6 months)',
      pro: 'Full genre evolution analytics',
      enterprise: 'Full genre evolution analytics'
    },
    seasonalAlerts: {
      basic: 'Monthly seasonal alerts',
      pro: 'Weekly seasonal alerts',
      enterprise: 'Weekly seasonal alerts'
    },
    // Premium Promoter Tools
    attendancePrediction: {
      basic: 'Basic attendance predictions',
      pro: 'ML-powered predictions with confidence scores',
      enterprise: 'Advanced ML + historical analysis'
    },
    dynamicPricing: {
      pro: 'AI-powered pricing recommendations',
      enterprise: 'Real-time dynamic pricing engine'
    },
    crossPromotionAutomation: {
      basic: 'Auto-post to 2 social platforms',
      pro: 'Full social + email automation',
      enterprise: 'Complete automation suite + analytics'
    },
    sponsorMatching: {
      pro: 'Connect with 5 sponsors/month',
      enterprise: 'Unlimited sponsor matching'
    },
    multiVenueManagement: {
      pro: 'Manage up to 5 venues',
      enterprise: 'Unlimited venue management (Venue Network)'
    }
  };
  Object.keys(subscriptionFeatures).forEach(feature => {
    const fromValue = getFeatureLimit(feature as keyof SubscriptionFeatures, fromTier);
    const toValue = getFeatureLimit(feature as keyof SubscriptionFeatures, toTier);

    // Check if feature is newly available or improved
    const isNewFeature = typeof fromValue === 'boolean' && !fromValue && toValue || typeof fromValue === 'number' && fromValue === 0 && toValue !== 0 || typeof fromValue === 'number' && typeof toValue === 'number' && toValue > fromValue && toValue !== -1 || fromValue === 'manual' && toValue !== 'manual';
    if (isNewFeature && featureDescriptions[feature]?.[toTier]) {
      newFeatures.push(featureDescriptions[feature][toTier]);
    }
  });
  return newFeatures;
}