export type OpportunityType = 'festival' | 'venue-series' | 'special-event' | 'residency' | 'tour-support' | 'showcase';
export interface SeasonalOpportunity {
  id: string;
  type: OpportunityType;

  // Event details
  name: string;
  organizer: string;
  location: string;

  // Timing
  eventDate?: string;
  applicationDeadline: string;
  applicationOpensDate: string;
  daysUntilDeadline: number;

  // Opportunity details
  description: string;
  compensation: string;
  estimatedPayout?: number;

  // Requirements
  genres: string[];
  experienceLevel: 'emerging' | 'established' | 'any';
  minDrawPower?: number;

  // Match score
  matchScore: number;
  matchReasons: string[];

  // Application
  applicationUrl: string;
  applicationMethod: 'online' | 'email' | 'sonicbids' | 'other';

  // Stats
  competitiveness: 'low' | 'medium' | 'high';
  acceptanceRate?: number;

  // Priority
  priority: 'low' | 'medium' | 'high' | 'urgent';

  // Tags
  tags: string[];
}
export interface SeasonalAlert {
  id: string;
  artistId: string;
  opportunity: SeasonalOpportunity;

  // Alert details
  alertType: 'new-opportunity' | 'deadline-approaching' | 'perfect-match';
  message: string;

  // Status
  status: 'active' | 'dismissed' | 'applied' | 'expired';

  // Timestamps
  createdAt: string;
  expiresAt: string;
  dismissedAt?: string;
}
export const mockSeasonalOpportunities: SeasonalOpportunity[] = [{
  id: 'so1',
  type: 'festival',
  name: 'Austin Summer Music Festival',
  organizer: 'Austin Music Foundation',
  location: 'Austin, TX',
  eventDate: '2024-07-15',
  applicationDeadline: '2024-02-15',
  applicationOpensDate: '2024-01-01',
  daysUntilDeadline: 45,
  description: 'Three-day outdoor festival featuring 50+ local and regional acts across multiple stages. Great exposure opportunity with 10,000+ attendees.',
  compensation: 'Paid + exposure',
  estimatedPayout: 500,
  genres: ['rock', 'indie', 'folk', 'electronic', 'hip-hop'],
  experienceLevel: 'any',
  minDrawPower: 150,
  matchScore: 92,
  matchReasons: ['Your genre (indie rock) is featured prominently', 'You meet the draw requirement (280 avg)', 'Local Austin event - home advantage', 'Past attendees love your style of music', 'Perfect timing for summer touring'],
  applicationUrl: 'https://austinsummerfest.com/apply',
  applicationMethod: 'online',
  competitiveness: 'high',
  acceptanceRate: 15,
  priority: 'high',
  tags: ['festival', 'summer', 'local', 'paid', 'high-exposure']
}, {
  id: 'so2',
  type: 'venue-series',
  name: 'Deep Ellum Summer Series',
  organizer: 'Deep Ellum Art Company',
  location: 'Dallas, TX',
  eventDate: '2024-06-01',
  applicationDeadline: '2024-03-01',
  applicationOpensDate: '2024-01-15',
  daysUntilDeadline: 60,
  description: 'Weekly Thursday night series throughout summer. Guaranteed $600 + door split. Great for building Dallas fanbase.',
  compensation: '$600 guarantee + 70% door',
  estimatedPayout: 850,
  genres: ['indie', 'rock', 'alternative'],
  experienceLevel: 'established',
  minDrawPower: 200,
  matchScore: 88,
  matchReasons: ["You've played this venue successfully before", 'Promoter Alex Thompson knows and likes your band', 'Your Dallas draw (310 avg) exceeds requirement', 'Summer series = consistent bookings'],
  applicationUrl: 'mailto:booking@deepellumartco.com',
  applicationMethod: 'email',
  competitiveness: 'medium',
  acceptanceRate: 35,
  priority: 'high',
  tags: ['series', 'summer', 'guaranteed', 'repeat-venue']
}, {
  id: 'so3',
  type: 'showcase',
  name: 'SXSW Official Showcase',
  organizer: 'SXSW',
  location: 'Austin, TX',
  eventDate: '2024-03-15',
  applicationDeadline: '2024-01-31',
  applicationOpensDate: '2023-09-01',
  daysUntilDeadline: 30,
  description: 'Official SXSW showcase slot. Massive industry exposure, press coverage, and networking opportunities.',
  compensation: 'Exposure + wristband',
  genres: ['all'],
  experienceLevel: 'any',
  matchScore: 75,
  matchReasons: ['Local Austin band - strong advantage', 'Your genre fits SXSW programming', 'Career-defining opportunity', 'Industry connections and press'],
  applicationUrl: 'https://sxsw.com/apply',
  applicationMethod: 'online',
  competitiveness: 'high',
  acceptanceRate: 8,
  priority: 'urgent',
  tags: ['showcase', 'industry', 'sxsw', 'high-exposure', 'deadline-soon']
}, {
  id: 'so4',
  type: 'tour-support',
  name: 'Regional Tour Support - The Midnight Riders',
  organizer: 'The Midnight Riders',
  location: 'Texas (multiple cities)',
  eventDate: '2024-05-01',
  applicationDeadline: '2024-02-28',
  applicationOpensDate: '2024-01-10',
  daysUntilDeadline: 58,
  description: '10-date Texas tour as opening act. $300/night + exposure to established fanbase. Great networking opportunity.',
  compensation: '$300 per show',
  estimatedPayout: 3000,
  genres: ['rock', 'indie'],
  experienceLevel: 'emerging',
  matchScore: 85,
  matchReasons: ["You've shared bills before - good relationship", 'Similar genre and fanbase', 'Tour hits all major Texas cities', 'Opens doors to new markets'],
  applicationUrl: 'mailto:booking@midnightriders.com',
  applicationMethod: 'email',
  competitiveness: 'medium',
  priority: 'high',
  tags: ['tour', 'support-slot', 'multi-city', 'networking']
}, {
  id: 'so5',
  type: 'residency',
  name: 'Monday Night Residency',
  organizer: 'The Saxon Pub',
  location: 'Austin, TX',
  eventDate: '2024-04-01',
  applicationDeadline: '2024-02-15',
  applicationOpensDate: '2024-01-01',
  daysUntilDeadline: 45,
  description: 'Four-week Monday residency. Build local following, test new material, guaranteed income.',
  compensation: '$250 per night',
  estimatedPayout: 1000,
  genres: ['folk', 'blues', 'acoustic', 'singer-songwriter'],
  experienceLevel: 'any',
  matchScore: 65,
  matchReasons: ['Local venue - easy logistics', 'Low-pressure environment to experiment', 'Build consistent local presence'],
  applicationUrl: 'mailto:booking@saxonpub.com',
  applicationMethod: 'email',
  competitiveness: 'low',
  acceptanceRate: 60,
  priority: 'medium',
  tags: ['residency', 'local', 'consistent-income', 'low-pressure']
}];
export const mockSeasonalAlerts: SeasonalAlert[] = [{
  id: 'sa1',
  artistId: 'u1',
  opportunity: mockSeasonalOpportunities[2],
  // SXSW
  alertType: 'deadline-approaching',
  message: 'SXSW applications close in 30 days! This is a career-defining opportunity for local Austin bands.',
  status: 'active',
  createdAt: '2024-01-01T10:00:00Z',
  expiresAt: '2024-01-31T23:59:59Z'
}, {
  id: 'sa2',
  artistId: 'u1',
  opportunity: mockSeasonalOpportunities[0],
  // Austin Summer Festival
  alertType: 'perfect-match',
  message: 'New opportunity! Austin Summer Music Festival is accepting applications. You have a 92% match score!',
  status: 'active',
  createdAt: '2024-01-02T09:00:00Z',
  expiresAt: '2024-02-15T23:59:59Z'
}];
export function getSeasonalOpportunities(artistId: string, filters?: {
  type?: OpportunityType;
  location?: string;
  minMatchScore?: number;
  priority?: string[];
}): SeasonalOpportunity[] {
  let opportunities = mockSeasonalOpportunities;
  if (filters?.type) {
    opportunities = opportunities.filter(o => o.type === filters.type);
  }
  if (filters?.location) {
    opportunities = opportunities.filter(o => o.location.toLowerCase().includes(filters.location!.toLowerCase()));
  }
  if (filters?.minMatchScore) {
    opportunities = opportunities.filter(o => o.matchScore >= filters.minMatchScore!);
  }
  if (filters?.priority && filters.priority.length > 0) {
    opportunities = opportunities.filter(o => filters.priority!.includes(o.priority));
  }
  return opportunities.sort((a, b) => {
    // Sort by priority first
    const priorityOrder = {
      urgent: 4,
      high: 3,
      medium: 2,
      low: 1
    };
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
    if (priorityDiff !== 0) return priorityDiff;

    // Then by match score
    return b.matchScore - a.matchScore;
  });
}
export function getActiveAlerts(artistId: string): SeasonalAlert[] {
  return mockSeasonalAlerts.filter(alert => alert.artistId === artistId && alert.status === 'active');
}
export function getUpcomingDeadlines(artistId: string, daysAhead: number = 30): SeasonalOpportunity[] {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() + daysAhead);
  return mockSeasonalOpportunities.filter(opp => {
    const deadline = new Date(opp.applicationDeadline);
    const now = new Date();
    return deadline > now && deadline <= cutoffDate;
  }).sort((a, b) => a.daysUntilDeadline - b.daysUntilDeadline);
}
export function generateSeasonalRecommendations(artistProfile: {
  genres: string[];
  location: string;
  averageDraw: number;
  experienceLevel: 'emerging' | 'established';
}): SeasonalOpportunity[] {
  return mockSeasonalOpportunities.filter(opp => {
    // Genre match
    const genreMatch = opp.genres.some(g => artistProfile.genres.some(ag => g.toLowerCase().includes(ag.toLowerCase()) || ag.toLowerCase().includes(g.toLowerCase()))) || opp.genres.includes('all');

    // Experience level match
    const experienceMatch = opp.experienceLevel === 'any' || opp.experienceLevel === artistProfile.experienceLevel;

    // Draw requirement
    const drawMatch = !opp.minDrawPower || artistProfile.averageDraw >= opp.minDrawPower;
    return genreMatch && experienceMatch && drawMatch;
  }).sort((a, b) => b.matchScore - a.matchScore);
}