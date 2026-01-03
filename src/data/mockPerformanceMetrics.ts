export interface ShowMetrics {
  id: string;
  showId: string;
  artistId: string;

  // Show details
  venueName: string;
  venueCapacity: number;
  city: string;
  state: string;
  date: string;

  // Attendance
  ticketsSold?: number;
  attendance: number;
  attendanceRate: number; // percentage of capacity

  // Financial
  guarantee?: number;
  doorSplit?: number;
  actualPayout: number;
  merchSales: number;
  totalRevenue: number;

  // Engagement
  crowdEngagement: number; // 1-10 scale
  energyLevel: 'low' | 'medium' | 'high' | 'electric';

  // Social media
  socialMentions: number;
  instagramTags: number;
  twitterMentions: number;
  newFollowers: number;

  // Merch breakdown
  merchBreakdown?: {
    tshirts: number;
    vinyl: number;
    cds: number;
    posters: number;
    other: number;
  };

  // Post-show
  encoreRequested: boolean;
  standingOvation: boolean;

  // Notes
  notes?: string;

  // Metadata
  recordedAt: string;
}
export const mockPerformanceMetrics: ShowMetrics[] = [{
  id: 'pm1',
  showId: 's1',
  artistId: 'u1',
  venueName: 'The Velvet Lounge',
  venueCapacity: 300,
  city: 'Austin',
  state: 'TX',
  date: '2023-11-15',
  ticketsSold: 280,
  attendance: 280,
  attendanceRate: 93.3,
  guarantee: 500,
  actualPayout: 500,
  merchSales: 450,
  totalRevenue: 950,
  crowdEngagement: 9,
  energyLevel: 'electric',
  socialMentions: 23,
  instagramTags: 15,
  twitterMentions: 8,
  newFollowers: 47,
  merchBreakdown: {
    tshirts: 12,
    vinyl: 3,
    cds: 2,
    posters: 8,
    other: 5
  },
  encoreRequested: true,
  standingOvation: true,
  notes: 'Amazing show, crowd was incredibly engaged',
  recordedAt: '2023-11-16T02:00:00Z'
}, {
  id: 'pm2',
  showId: 's4',
  artistId: 'u1',
  venueName: 'Mohawk Austin',
  venueCapacity: 400,
  city: 'Austin',
  state: 'TX',
  date: '2023-10-20',
  ticketsSold: 320,
  attendance: 320,
  attendanceRate: 80,
  guarantee: 600,
  actualPayout: 600,
  merchSales: 380,
  totalRevenue: 980,
  crowdEngagement: 8,
  energyLevel: 'high',
  socialMentions: 18,
  instagramTags: 12,
  twitterMentions: 6,
  newFollowers: 32,
  merchBreakdown: {
    tshirts: 10,
    vinyl: 2,
    cds: 1,
    posters: 6,
    other: 3
  },
  encoreRequested: true,
  standingOvation: false,
  recordedAt: '2023-10-21T01:30:00Z'
}, {
  id: 'pm3',
  showId: 's2',
  artistId: 'u1',
  venueName: 'The Echo',
  venueCapacity: 250,
  city: 'Los Angeles',
  state: 'CA',
  date: '2023-09-10',
  attendance: 180,
  attendanceRate: 72,
  doorSplit: 70,
  actualPayout: 420,
  merchSales: 280,
  totalRevenue: 700,
  crowdEngagement: 7,
  energyLevel: 'high',
  socialMentions: 12,
  instagramTags: 8,
  twitterMentions: 4,
  newFollowers: 21,
  merchBreakdown: {
    tshirts: 7,
    vinyl: 1,
    cds: 1,
    posters: 4,
    other: 2
  },
  encoreRequested: false,
  standingOvation: false,
  recordedAt: '2023-09-11T01:00:00Z'
}, {
  id: 'pm4',
  showId: 's3',
  artistId: 'u1',
  venueName: 'The Troubadour',
  venueCapacity: 500,
  city: 'Los Angeles',
  state: 'CA',
  date: '2023-08-15',
  attendance: 420,
  attendanceRate: 84,
  guarantee: 800,
  actualPayout: 800,
  merchSales: 620,
  totalRevenue: 1420,
  crowdEngagement: 9,
  energyLevel: 'electric',
  socialMentions: 31,
  instagramTags: 20,
  twitterMentions: 11,
  newFollowers: 68,
  merchBreakdown: {
    tshirts: 18,
    vinyl: 5,
    cds: 3,
    posters: 12,
    other: 8
  },
  encoreRequested: true,
  standingOvation: true,
  notes: 'Best show of the tour so far',
  recordedAt: '2023-08-16T02:30:00Z'
}];
export function getMetricsForArtist(artistId: string): ShowMetrics[] {
  return mockPerformanceMetrics.filter(pm => pm.artistId === artistId);
}
export function getMetricsForShow(showId: string): ShowMetrics | undefined {
  return mockPerformanceMetrics.find(pm => pm.showId === showId);
}
export function calculateAverageMetrics(artistId: string) {
  const metrics = getMetricsForArtist(artistId);
  if (metrics.length === 0) return null;
  return {
    avgAttendanceRate: metrics.reduce((sum, m) => sum + m.attendanceRate, 0) / metrics.length,
    avgPayout: metrics.reduce((sum, m) => sum + m.actualPayout, 0) / metrics.length,
    avgMerchSales: metrics.reduce((sum, m) => sum + m.merchSales, 0) / metrics.length,
    avgCrowdEngagement: metrics.reduce((sum, m) => sum + m.crowdEngagement, 0) / metrics.length,
    avgSocialMentions: metrics.reduce((sum, m) => sum + m.socialMentions, 0) / metrics.length,
    avgNewFollowers: metrics.reduce((sum, m) => sum + m.newFollowers, 0) / metrics.length,
    totalShows: metrics.length,
    totalRevenue: metrics.reduce((sum, m) => sum + m.totalRevenue, 0)
  };
}
export function getBestPerformingShow(artistId: string): ShowMetrics | null {
  const metrics = getMetricsForArtist(artistId);
  if (metrics.length === 0) return null;
  return metrics.reduce((best, current) => {
    const bestScore = best.crowdEngagement * best.attendanceRate;
    const currentScore = current.crowdEngagement * current.attendanceRate;
    return currentScore > bestScore ? current : best;
  });
}
export function getMostProfitableShow(artistId: string): ShowMetrics | null {
  const metrics = getMetricsForArtist(artistId);
  if (metrics.length === 0) return null;
  return metrics.reduce((best, current) => current.totalRevenue > best.totalRevenue ? current : best);
}