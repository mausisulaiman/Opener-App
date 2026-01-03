export interface AttendancePrediction {
  id: string;
  showId: string;
  showDate: string;
  venue: string;
  headliner: string;
  predictedAttendance: number;
  confidenceLevel: number; // 0-100
  factors: {
    name: string;
    impact: 'positive' | 'negative' | 'neutral';
    description: string;
  }[];
  historicalComparison: {
    similarShows: number;
    averageAttendance: number;
  };
  recommendations: string[];
}
export interface PricingRecommendation {
  id: string;
  showId: string;
  currentPrice?: number;
  recommendedPrice: number;
  priceRange: {
    min: number;
    max: number;
  };
  reasoning: string[];
  demandIndicators: {
    socialBuzz: number; // 0-100
    ticketInquiries: number;
    competingEvents: number;
  };
  dynamicAdjustments: {
    earlyBird: number;
    lastMinute: number;
    groupDiscount: number;
  };
}
export interface CrossPromotionCampaign {
  id: string;
  showId: string;
  status: 'draft' | 'scheduled' | 'active' | 'completed';
  platforms: ('facebook' | 'instagram' | 'twitter' | 'email')[];
  scheduledPosts: {
    platform: string;
    content: string;
    scheduledFor: string;
    status: 'pending' | 'posted' | 'failed';
    engagement?: {
      likes: number;
      shares: number;
      clicks: number;
    };
  }[];
  emailCampaign?: {
    subject: string;
    recipients: number;
    openRate?: number;
    clickRate?: number;
  };
  totalReach: number;
  conversions: number;
}
export interface SponsorMatch {
  id: string;
  businessName: string;
  businessType: string;
  location: string;
  sponsorshipBudget: {
    min: number;
    max: number;
  };
  interests: string[];
  previousSponsored: number;
  matchScore: number; // 0-100
  contactInfo: {
    name: string;
    email: string;
    phone?: string;
  };
  sponsorshipTypes: ('venue_branding' | 'ticket_sponsor' | 'bar_sponsor' | 'merch_table')[];
}
export interface VenueManagement {
  id: string;
  venueName: string;
  location: string;
  capacity: number;
  activeShows: number;
  upcomingShows: number;
  totalRevenue: number;
  averageAttendance: number;
  status: 'active' | 'inactive';
}
export const mockAttendancePredictions: AttendancePrediction[] = [{
  id: 'pred1',
  showId: 'show1',
  showDate: '2024-02-15T20:00:00Z',
  venue: 'The Echo',
  headliner: 'The Midnight Riders',
  predictedAttendance: 245,
  confidenceLevel: 87,
  factors: [{
    name: 'Artist Social Following',
    impact: 'positive',
    description: 'Headliner has 45k Instagram followers with high engagement'
  }, {
    name: 'Day of Week',
    impact: 'positive',
    description: 'Friday shows typically see 20% higher attendance'
  }, {
    name: 'Competing Events',
    impact: 'negative',
    description: '2 similar shows happening same night in area'
  }, {
    name: 'Historical Performance',
    impact: 'positive',
    description: 'Artist sold out last 3 shows at similar venues'
  }],
  historicalComparison: {
    similarShows: 8,
    averageAttendance: 220
  },
  recommendations: ['Consider raising ticket price by $5 based on demand', 'Promote heavily on Instagram where artist has strongest following', 'Offer early bird discount to secure advance sales']
}, {
  id: 'pred2',
  showId: 'show2',
  showDate: '2024-02-20T19:00:00Z',
  venue: 'The Basement',
  headliner: 'Electric Dreams',
  predictedAttendance: 180,
  confidenceLevel: 82,
  factors: [{
    name: 'Genre Popularity',
    impact: 'positive',
    description: 'Electronic music trending in local market'
  }, {
    name: 'Ticket Price',
    impact: 'negative',
    description: 'Current price $5 above market average'
  }, {
    name: 'Weather Forecast',
    impact: 'neutral',
    description: 'Clear weather expected'
  }],
  historicalComparison: {
    similarShows: 12,
    averageAttendance: 165
  },
  recommendations: ['Consider $3 price reduction to match market', 'Partner with local electronic music blogs for promotion', 'Create Facebook event to boost discovery']
}];
export const mockPricingRecommendations: PricingRecommendation[] = [{
  id: 'price1',
  showId: 'show1',
  currentPrice: 20,
  recommendedPrice: 25,
  priceRange: {
    min: 22,
    max: 28
  },
  reasoning: ['High social media engagement indicates strong demand', 'Artist sold out last 3 shows at $25 price point', 'No competing shows on same night', 'Venue capacity allows for premium pricing'],
  demandIndicators: {
    socialBuzz: 85,
    ticketInquiries: 42,
    competingEvents: 0
  },
  dynamicAdjustments: {
    earlyBird: 20,
    // $5 off
    lastMinute: 28,
    // $3 increase
    groupDiscount: 22 // $3 off for 4+
  }
}];
export const mockCrossPromotionCampaigns: CrossPromotionCampaign[] = [{
  id: 'campaign1',
  showId: 'show1',
  status: 'active',
  platforms: ['facebook', 'instagram', 'twitter', 'email'],
  scheduledPosts: [{
    platform: 'instagram',
    content: '🎸 The Midnight Riders are coming to The Echo! Feb 15th. Tickets: link in bio',
    scheduledFor: '2024-02-01T10:00:00Z',
    status: 'posted',
    engagement: {
      likes: 342,
      shares: 28,
      clicks: 156
    }
  }, {
    platform: 'facebook',
    content: "Don't miss The Midnight Riders live at The Echo! Opening act TBA. Get tickets now!",
    scheduledFor: '2024-02-01T12:00:00Z',
    status: 'posted',
    engagement: {
      likes: 189,
      shares: 45,
      clicks: 203
    }
  }, {
    platform: 'twitter',
    content: '🔥 JUST ANNOUNCED: The Midnight Riders @ The Echo - Feb 15th! Early bird tix available now',
    scheduledFor: '2024-02-01T14:00:00Z',
    status: 'posted',
    engagement: {
      likes: 67,
      shares: 23,
      clicks: 89
    }
  }],
  emailCampaign: {
    subject: '🎵 The Midnight Riders - Live at The Echo',
    recipients: 2450,
    openRate: 42,
    clickRate: 18
  },
  totalReach: 15680,
  conversions: 87
}];
export const mockSponsorMatches: SponsorMatch[] = [{
  id: 'sponsor1',
  businessName: 'Local Craft Brewery Co.',
  businessType: 'Brewery',
  location: 'Downtown',
  sponsorshipBudget: {
    min: 500,
    max: 2000
  },
  interests: ['Music', 'Local Events', 'Young Adults'],
  previousSponsored: 8,
  matchScore: 92,
  contactInfo: {
    name: 'Sarah Johnson',
    email: 'sarah@localbrewery.com',
    phone: '(555) 123-4567'
  },
  sponsorshipTypes: ['bar_sponsor', 'venue_branding']
}, {
  id: 'sponsor2',
  businessName: 'Urban Apparel',
  businessType: 'Clothing Store',
  location: 'Arts District',
  sponsorshipBudget: {
    min: 300,
    max: 1500
  },
  interests: ['Fashion', 'Music', 'Youth Culture'],
  previousSponsored: 5,
  matchScore: 85,
  contactInfo: {
    name: 'Mike Chen',
    email: 'mike@urbanapparel.com'
  },
  sponsorshipTypes: ['merch_table', 'ticket_sponsor']
}, {
  id: 'sponsor3',
  businessName: 'Tech Startup Hub',
  businessType: 'Coworking Space',
  location: 'Tech District',
  sponsorshipBudget: {
    min: 1000,
    max: 5000
  },
  interests: ['Innovation', 'Networking', 'Creative Events'],
  previousSponsored: 12,
  matchScore: 78,
  contactInfo: {
    name: 'Alex Rivera',
    email: 'alex@techstartup.com',
    phone: '(555) 987-6543'
  },
  sponsorshipTypes: ['venue_branding', 'ticket_sponsor']
}];
export const mockVenueManagement: VenueManagement[] = [{
  id: 'venue1',
  venueName: 'The Echo',
  location: 'Los Angeles, CA',
  capacity: 300,
  activeShows: 3,
  upcomingShows: 8,
  totalRevenue: 45680,
  averageAttendance: 245,
  status: 'active'
}, {
  id: 'venue2',
  venueName: 'The Basement',
  location: 'Nashville, TN',
  capacity: 200,
  activeShows: 2,
  upcomingShows: 5,
  totalRevenue: 28340,
  averageAttendance: 180,
  status: 'active'
}, {
  id: 'venue3',
  venueName: 'The Moroccan Lounge',
  location: 'Los Angeles, CA',
  capacity: 250,
  activeShows: 1,
  upcomingShows: 3,
  totalRevenue: 15200,
  averageAttendance: 190,
  status: 'active'
}];
export function getPredictionForShow(showId: string): AttendancePrediction | undefined {
  return mockAttendancePredictions.find(p => p.showId === showId);
}
export function getPricingForShow(showId: string): PricingRecommendation | undefined {
  return mockPricingRecommendations.find(p => p.showId === showId);
}
export function getCampaignForShow(showId: string): CrossPromotionCampaign | undefined {
  return mockCrossPromotionCampaigns.find(c => c.showId === showId);
}
export function getSponsorsByMatchScore(minScore: number = 70): SponsorMatch[] {
  return mockSponsorMatches.filter(s => s.matchScore >= minScore).sort((a, b) => b.matchScore - a.matchScore);
}
export function getVenuesByPromoter(promoterId: string): VenueManagement[] {
  // In a real app, this would filter by promoterId
  return mockVenueManagement;
}