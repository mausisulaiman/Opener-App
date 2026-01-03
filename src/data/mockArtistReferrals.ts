export interface ArtistReferral {
  id: string;
  fromArtistId: string;
  toArtistId: string;

  // Referral details
  showId: string;
  openingId: string;
  venueName: string;
  city: string;
  date: string;

  // Message
  message: string;
  recommendation: string;

  // Status
  status: 'sent' | 'viewed' | 'applied' | 'booked' | 'declined' | 'expired';

  // Outcome
  wasBooked: boolean;
  bookingValue?: number;

  // Timestamps
  sentAt: string;
  viewedAt?: string;
  respondedAt?: string;

  // Gratitude
  thankYouSent: boolean;
  reciprocalReferral: boolean;
}
export interface ReferralStats {
  artistId: string;

  // Sent referrals
  totalSent: number;
  successfulReferrals: number;
  successRate: number;

  // Received referrals
  totalReceived: number;
  acceptedReferrals: number;
  acceptanceRate: number;

  // Value generated
  totalValueGenerated: number; // For others
  totalValueReceived: number; // From others

  // Reputation
  referralScore: number; // 0-100
  trustworthiness: 'low' | 'medium' | 'high' | 'excellent';

  // Network
  referralPartners: string[]; // Artist IDs who refer to each other

  // Rewards
  bonusApplications: number; // Earned from successful referrals
}
export interface ReferralOpportunity {
  id: string;
  showId: string;
  openingId: string;

  // Show details
  venueName: string;
  city: string;
  state: string;
  date: string;
  guarantee: number;

  // Why can't you take it
  reason: 'conflict' | 'location' | 'genre-mismatch' | 'capacity' | 'other';

  // Suggested artists
  suggestedArtists: Array<{
    artistId: string;
    name: string;
    matchScore: number;
    reasons: string[];
  }>;

  // Urgency
  applicationDeadline: string;
  daysUntilDeadline: number;
}
export const mockArtistReferrals: ArtistReferral[] = [{
  id: 'ar1',
  fromArtistId: 'u1',
  toArtistId: 'u4',
  showId: 's10',
  openingId: 'o8',
  venueName: 'The Basement',
  city: 'Nashville',
  date: '2024-02-15',
  message: "Hey! I got offered this Nashville show but I'm already booked that weekend. Thought of you immediately - your sound would be perfect for this venue.",
  recommendation: "The Midnight Riders would be a great fit. They have a strong rock sound that matches the venue's vibe, and they're actively touring the Southeast.",
  status: 'booked',
  wasBooked: true,
  bookingValue: 600,
  sentAt: '2024-01-10T09:00:00Z',
  viewedAt: '2024-01-10T14:30:00Z',
  respondedAt: '2024-01-11T10:00:00Z',
  thankYouSent: true,
  reciprocalReferral: false
}, {
  id: 'ar2',
  fromArtistId: 'u4',
  toArtistId: 'u1',
  showId: 's11',
  openingId: 'o9',
  venueName: "Stubb's BBQ",
  city: 'Austin',
  date: '2024-03-20',
  message: "Returning the favor! This Austin show came up but we're doing a West Coast run that week. You'd crush this venue.",
  recommendation: 'Arctic Monkeys tribute band with proven Austin track record. They consistently sell out 300-400 capacity venues.',
  status: 'applied',
  wasBooked: false,
  sentAt: '2024-01-15T11:00:00Z',
  viewedAt: '2024-01-15T15:00:00Z',
  respondedAt: '2024-01-16T09:00:00Z',
  thankYouSent: false,
  reciprocalReferral: true
}];
export const mockReferralStats: ReferralStats[] = [{
  artistId: 'u1',
  totalSent: 8,
  successfulReferrals: 6,
  successRate: 75,
  totalReceived: 5,
  acceptedReferrals: 4,
  acceptanceRate: 80,
  totalValueGenerated: 4200,
  totalValueReceived: 2800,
  referralScore: 88,
  trustworthiness: 'excellent',
  referralPartners: ['u4', 'u5'],
  bonusApplications: 3
}, {
  artistId: 'u4',
  totalSent: 5,
  successfulReferrals: 4,
  successRate: 80,
  totalReceived: 3,
  acceptedReferrals: 3,
  acceptanceRate: 100,
  totalValueGenerated: 2600,
  totalValueReceived: 1800,
  referralScore: 92,
  trustworthiness: 'excellent',
  referralPartners: ['u1'],
  bonusApplications: 2
}];
export const mockReferralOpportunities: ReferralOpportunity[] = [{
  id: 'ro1',
  showId: 's12',
  openingId: 'o10',
  venueName: 'The Troubadour',
  city: 'Los Angeles',
  state: 'CA',
  date: '2024-03-15',
  guarantee: 800,
  reason: 'location',
  suggestedArtists: [{
    artistId: 'u5',
    name: 'Echo Valley',
    matchScore: 88,
    reasons: ['Based in California', 'Similar indie/folk sound', 'Plays 400-500 capacity venues', 'Has LA connections']
  }, {
    artistId: 'u6',
    name: 'Neon Pulse',
    matchScore: 82,
    reasons: ['Touring West Coast in March', 'Rock sound fits venue', 'Strong social media presence', 'Previous LA shows']
  }],
  applicationDeadline: '2024-02-15',
  daysUntilDeadline: 21
}];
export function getReferralsForArtist(artistId: string): {
  sent: ArtistReferral[];
  received: ArtistReferral[];
} {
  return {
    sent: mockArtistReferrals.filter(r => r.fromArtistId === artistId),
    received: mockArtistReferrals.filter(r => r.toArtistId === artistId)
  };
}
export function getReferralStats(artistId: string): ReferralStats | undefined {
  return mockReferralStats.find(rs => rs.artistId === artistId);
}
export function getReferralOpportunities(artistId: string): ReferralOpportunity[] {
  // In real app, this would analyze artist's schedule and find conflicts
  return mockReferralOpportunities;
}
export function calculateReferralScore(successRate: number, acceptanceRate: number, totalSent: number, reciprocalCount: number): number {
  // Success rate (40% weight)
  const successScore = successRate * 0.4;

  // Acceptance rate (30% weight)
  const acceptScore = acceptanceRate * 0.3;

  // Activity (20% weight)
  const activityScore = Math.min(totalSent * 5, 100) * 0.2;

  // Reciprocity (10% weight)
  const reciprocityScore = Math.min(reciprocalCount * 10, 100) * 0.1;
  return Math.round(successScore + acceptScore + activityScore + reciprocityScore);
}
export function suggestArtistsForReferral(showDetails: {
  genres: string[];
  venueCapacity: number;
  city: string;
  state: string;
  guarantee: number;
}, excludeArtistId: string): Array<{
  artistId: string;
  name: string;
  matchScore: number;
  reasons: string[];
}> {
  // In real app, this would use ML to match artists
  // For now, return mock data
  return mockReferralOpportunities[0]?.suggestedArtists || [];
}
export function getReferralRewards(successfulReferrals: number): {
  bonusApplications: number;
  badgeLevel: string;
  nextReward: string;
} {
  const bonusApplications = Math.floor(successfulReferrals / 2);
  let badgeLevel = 'Newcomer';
  if (successfulReferrals >= 20) badgeLevel = 'Connector Elite';else if (successfulReferrals >= 10) badgeLevel = 'Super Connector';else if (successfulReferrals >= 5) badgeLevel = 'Connector';
  const nextMilestone = successfulReferrals < 5 ? 5 : successfulReferrals < 10 ? 10 : 20;
  const remaining = nextMilestone - successfulReferrals;
  return {
    bonusApplications,
    badgeLevel,
    nextReward: `${remaining} more successful referrals to reach ${badgeLevel === 'Newcomer' ? 'Connector' : badgeLevel === 'Connector' ? 'Super Connector' : 'Connector Elite'}`
  };
}