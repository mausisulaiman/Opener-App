export interface AudienceDemographic {
  id: string;
  venueId: string;
  venueName: string;
  city: string;

  // Age distribution
  ageDistribution: {
    '18-24': number; // percentage
    '25-34': number;
    '35-44': number;
    '45-54': number;
    '55+': number;
  };

  // Gender distribution
  genderDistribution: {
    male: number;
    female: number;
    nonBinary: number;
  };

  // Interests & behaviors
  topInterests: string[];
  musicPreferences: string[];
  attendanceFrequency: 'occasional' | 'regular' | 'frequent';

  // Spending habits
  averageTicketSpend: number;
  averageMerchSpend: number;
  averageDrinkSpend: number;

  // Social media
  instagramEngagement: number; // 0-100
  tiktokEngagement: number;
  facebookEngagement: number;

  // Geographic
  localPercentage: number; // percentage from local area
  touristPercentage: number;

  // Show preferences
  preferredShowDays: string[];
  preferredShowTimes: string[];

  // Data quality
  sampleSize: number;
  lastUpdated: string;
  confidence: number; // 0-100
}
export interface DemographicMatch {
  venue: AudienceDemographic;
  matchScore: number;
  matchReasons: string[];

  // Detailed comparison
  ageMatch: number;
  interestMatch: number;
  behaviorMatch: number;

  // Recommendations
  recommendations: string[];
}
export const mockAudienceDemographics: AudienceDemographic[] = [{
  id: 'ad1',
  venueId: 'v1',
  venueName: 'The Velvet Lounge',
  city: 'Austin',
  ageDistribution: {
    '18-24': 35,
    '25-34': 45,
    '35-44': 15,
    '45-54': 4,
    '55+': 1
  },
  genderDistribution: {
    male: 55,
    female: 42,
    nonBinary: 3
  },
  topInterests: ['Live music', 'Craft beer', 'Vinyl collecting', 'Music festivals', 'Local bands', 'Indie culture'],
  musicPreferences: ['Indie rock', 'Alternative', 'Garage rock', 'Post-punk', 'Shoegaze'],
  attendanceFrequency: 'frequent',
  averageTicketSpend: 18,
  averageMerchSpend: 25,
  averageDrinkSpend: 30,
  instagramEngagement: 85,
  tiktokEngagement: 65,
  facebookEngagement: 40,
  localPercentage: 75,
  touristPercentage: 25,
  preferredShowDays: ['Friday', 'Saturday', 'Thursday'],
  preferredShowTimes: ['9:00 PM', '10:00 PM'],
  sampleSize: 1200,
  lastUpdated: '2023-11-15T10:00:00Z',
  confidence: 92
}, {
  id: 'ad2',
  venueId: 'v5',
  venueName: 'The Saxon Pub',
  city: 'Austin',
  ageDistribution: {
    '18-24': 10,
    '25-34': 25,
    '35-44': 35,
    '45-54': 20,
    '55+': 10
  },
  genderDistribution: {
    male: 60,
    female: 38,
    nonBinary: 2
  },
  topInterests: ['Blues music', 'Live music', 'Songwriting', 'Music history', 'Acoustic guitar', 'Americana'],
  musicPreferences: ['Blues', 'Folk', 'Americana', 'Singer-songwriter', 'Country'],
  attendanceFrequency: 'regular',
  averageTicketSpend: 15,
  averageMerchSpend: 18,
  averageDrinkSpend: 25,
  instagramEngagement: 45,
  tiktokEngagement: 20,
  facebookEngagement: 75,
  localPercentage: 85,
  touristPercentage: 15,
  preferredShowDays: ['Wednesday', 'Thursday', 'Saturday'],
  preferredShowTimes: ['8:00 PM', '9:00 PM'],
  sampleSize: 800,
  lastUpdated: '2023-11-10T14:00:00Z',
  confidence: 88
}, {
  id: 'ad3',
  venueId: 'v7',
  venueName: 'Trees',
  city: 'Dallas',
  ageDistribution: {
    '18-24': 40,
    '25-34': 42,
    '35-44': 13,
    '45-54': 4,
    '55+': 1
  },
  genderDistribution: {
    male: 52,
    female: 45,
    nonBinary: 3
  },
  topInterests: ['Underground music', 'Live shows', 'Punk culture', 'DIY scene', 'Record stores', 'Music discovery'],
  musicPreferences: ['Indie rock', 'Punk', 'Alternative', 'Post-hardcore', 'Emo'],
  attendanceFrequency: 'frequent',
  averageTicketSpend: 20,
  averageMerchSpend: 30,
  averageDrinkSpend: 28,
  instagramEngagement: 88,
  tiktokEngagement: 72,
  facebookEngagement: 35,
  localPercentage: 70,
  touristPercentage: 30,
  preferredShowDays: ['Friday', 'Saturday'],
  preferredShowTimes: ['9:30 PM', '10:00 PM'],
  sampleSize: 950,
  lastUpdated: '2023-11-12T16:00:00Z',
  confidence: 90
}];
export function getAudienceDemographics(venueId: string): AudienceDemographic | null {
  return mockAudienceDemographics.find(ad => ad.venueId === venueId) || null;
}
export function matchAudienceDemographics(artistProfile: {
  targetAge: string[];
  fanInterests: string[];
  musicStyle: string[];
  socialMediaStrength: 'low' | 'medium' | 'high';
}, filters?: {
  location?: string;
  minMatchScore?: number;
}): DemographicMatch[] {
  let venues = mockAudienceDemographics;
  if (filters?.location) {
    venues = venues.filter(v => v.city.toLowerCase().includes(filters.location!.toLowerCase()));
  }
  const matches: DemographicMatch[] = venues.map(venue => {
    let matchScore = 0;
    const matchReasons: string[] = [];

    // Age match (30 points)
    let ageMatch = 0;
    artistProfile.targetAge.forEach(ageRange => {
      const venuePercentage = venue.ageDistribution[ageRange as keyof typeof venue.ageDistribution] || 0;
      ageMatch += venuePercentage;
    });
    matchScore += ageMatch * 0.3;
    if (ageMatch > 50) {
      matchReasons.push(`${Math.round(ageMatch)}% of crowd in your target age range`);
    }

    // Interest match (40 points)
    const interestOverlap = artistProfile.fanInterests.filter(interest => venue.topInterests.some(vi => vi.toLowerCase().includes(interest.toLowerCase()) || interest.toLowerCase().includes(vi.toLowerCase()))).length;
    const interestMatch = interestOverlap / artistProfile.fanInterests.length * 100;
    matchScore += interestMatch * 0.4;
    if (interestMatch > 50) {
      matchReasons.push(`Strong interest overlap (${interestOverlap} shared interests)`);
    }

    // Music preference match (30 points)
    const musicOverlap = artistProfile.musicStyle.filter(style => venue.musicPreferences.some(vp => vp.toLowerCase().includes(style.toLowerCase()) || style.toLowerCase().includes(vp.toLowerCase()))).length;
    const behaviorMatch = musicOverlap / artistProfile.musicStyle.length * 100;
    matchScore += behaviorMatch * 0.3;
    if (behaviorMatch > 60) {
      matchReasons.push(`Crowd loves your genre (${musicOverlap} style matches)`);
    }

    // Social media alignment bonus
    const socialScore = artistProfile.socialMediaStrength === 'high' ? venue.instagramEngagement : artistProfile.socialMediaStrength === 'medium' ? 60 : 40;
    if (venue.instagramEngagement >= socialScore) {
      matchReasons.push('Audience is active on social media');
    }

    // Spending habits
    if (venue.averageMerchSpend > 20) {
      matchReasons.push(`Strong merch buyers ($${venue.averageMerchSpend} avg)`);
    }

    // Attendance frequency
    if (venue.attendanceFrequency === 'frequent') {
      matchReasons.push('Crowd attends shows frequently');
    }
    const recommendations: string[] = [];

    // Generate recommendations
    if (venue.instagramEngagement > 70) {
      recommendations.push('Promote heavily on Instagram - this crowd is active there');
    }
    if (venue.averageMerchSpend > 25) {
      recommendations.push('Bring plenty of merch - this crowd buys');
    }
    if (venue.localPercentage > 80) {
      recommendations.push('Focus on local promotion and building Austin fanbase');
    }
    if (venue.preferredShowDays.includes('Friday') || venue.preferredShowDays.includes('Saturday')) {
      recommendations.push('Request weekend slots for best turnout');
    }
    return {
      venue,
      matchScore: Math.round(matchScore),
      matchReasons,
      ageMatch: Math.round(ageMatch),
      interestMatch: Math.round(interestMatch),
      behaviorMatch: Math.round(behaviorMatch),
      recommendations
    };
  });
  return matches.filter(m => !filters?.minMatchScore || m.matchScore >= filters.minMatchScore).sort((a, b) => b.matchScore - a.matchScore);
}
export function getAudienceInsights(demographics: AudienceDemographic): {
  primaryAge: string;
  primaryInterests: string[];
  bestShowDays: string[];
  spendingProfile: 'low' | 'medium' | 'high';
  socialMediaFocus: string[];
} {
  // Find primary age group
  const ageEntries = Object.entries(demographics.ageDistribution);
  const primaryAge = ageEntries.reduce((max, curr) => curr[1] > max[1] ? curr : max)[0];

  // Top 3 interests
  const primaryInterests = demographics.topInterests.slice(0, 3);

  // Best show days (top 2)
  const bestShowDays = demographics.preferredShowDays.slice(0, 2);

  // Spending profile
  const totalSpend = demographics.averageTicketSpend + demographics.averageMerchSpend + demographics.averageDrinkSpend;
  const spendingProfile = totalSpend > 70 ? 'high' : totalSpend > 50 ? 'medium' : 'low';

  // Social media focus
  const socialMediaFocus: string[] = [];
  if (demographics.instagramEngagement > 70) socialMediaFocus.push('Instagram');
  if (demographics.tiktokEngagement > 60) socialMediaFocus.push('TikTok');
  if (demographics.facebookEngagement > 60) socialMediaFocus.push('Facebook');
  return {
    primaryAge,
    primaryInterests,
    bestShowDays,
    spendingProfile,
    socialMediaFocus
  };
}