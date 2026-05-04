export interface CareerMilestone {
  id: string;
  artistId: string;
  date: string;
  type: 'show' | 'follower' | 'revenue' | 'venue' | 'achievement';
  title: string;
  description: string;
  value?: number;
  icon?: string;
}
export interface CareerDataPoint {
  date: string;

  // Venue metrics
  venueCapacity: number;
  attendanceRate: number;

  // Financial
  averagePayout: number;
  totalRevenue: number;
  merchSales: number;

  // Social
  totalFollowers: number;
  socialMentions: number;

  // Engagement
  crowdEngagement: number;

  // Shows
  showsPlayed: number;
}
export interface CareerTrajectory {
  artistId: string;

  // Timeline data
  dataPoints: CareerDataPoint[];

  // Milestones
  milestones: CareerMilestone[];

  // Growth rates (percentage)
  growthRates: {
    venueSize: number;
    payout: number;
    followers: number;
    engagement: number;
  };

  // Career stats
  careerStats: {
    totalShows: number;
    totalRevenue: number;
    totalFollowers: number;
    averageVenueCapacity: number;
    careerStartDate: string;
  };
}
export const mockCareerTrajectory: CareerTrajectory = {
  artistId: 'u1',
  dataPoints: [{
    date: '2023-06-01',
    venueCapacity: 150,
    attendanceRate: 65,
    averagePayout: 250,
    totalRevenue: 500,
    merchSales: 120,
    totalFollowers: 850,
    socialMentions: 5,
    crowdEngagement: 6,
    showsPlayed: 2
  }, {
    date: '2023-07-01',
    venueCapacity: 200,
    attendanceRate: 72,
    averagePayout: 350,
    totalRevenue: 1050,
    merchSales: 210,
    totalFollowers: 920,
    socialMentions: 8,
    crowdEngagement: 7,
    showsPlayed: 3
  }, {
    date: '2023-08-01',
    venueCapacity: 350,
    attendanceRate: 78,
    averagePayout: 550,
    totalRevenue: 2200,
    merchSales: 480,
    totalFollowers: 1050,
    socialMentions: 18,
    crowdEngagement: 8,
    showsPlayed: 4
  }, {
    date: '2023-09-01',
    venueCapacity: 300,
    attendanceRate: 75,
    averagePayout: 450,
    totalRevenue: 1800,
    merchSales: 350,
    totalFollowers: 1180,
    socialMentions: 12,
    crowdEngagement: 7,
    showsPlayed: 4
  }, {
    date: '2023-10-01',
    venueCapacity: 350,
    attendanceRate: 80,
    averagePayout: 600,
    totalRevenue: 2400,
    merchSales: 520,
    totalFollowers: 1320,
    socialMentions: 22,
    crowdEngagement: 8,
    showsPlayed: 4
  }, {
    date: '2023-11-01',
    venueCapacity: 350,
    attendanceRate: 88,
    averagePayout: 550,
    totalRevenue: 2200,
    merchSales: 580,
    totalFollowers: 1480,
    socialMentions: 28,
    crowdEngagement: 9,
    showsPlayed: 4
  }],
  milestones: [{
    id: 'ms1',
    artistId: 'u1',
    date: '2023-06-15',
    type: 'show',
    title: 'First Paid Show',
    description: 'Played first guaranteed paid show at The Saxon Pub',
    value: 250
  }, {
    id: 'ms2',
    artistId: 'u1',
    date: '2023-07-20',
    type: 'follower',
    title: '1,000 Followers',
    description: 'Reached 1,000 social media followers',
    value: 1000
  }, {
    id: 'ms3',
    artistId: 'u1',
    date: '2023-08-15',
    type: 'venue',
    title: 'First Major Venue',
    description: 'Played The Troubadour (500 capacity)',
    value: 500
  }, {
    id: 'ms4',
    artistId: 'u1',
    date: '2023-08-15',
    type: 'achievement',
    title: 'Standing Ovation',
    description: 'Received first standing ovation at The Troubadour'
  }, {
    id: 'ms5',
    artistId: 'u1',
    date: '2023-10-01',
    type: 'revenue',
    title: '$10,000 Career Earnings',
    description: 'Surpassed $10,000 in total career earnings',
    value: 10000
  }, {
    id: 'ms6',
    artistId: 'u1',
    date: '2023-11-15',
    type: 'show',
    title: 'Sold Out Show',
    description: 'First sold-out show at The Velvet Lounge',
    value: 300
  }],
  growthRates: {
    venueSize: 133,
    // 133% growth in average venue capacity
    payout: 120,
    // 120% growth in average payout
    followers: 74,
    // 74% growth in followers
    engagement: 50 // 50% improvement in engagement
  },
  careerStats: {
    totalShows: 42,
    totalRevenue: 18500,
    totalFollowers: 1480,
    averageVenueCapacity: 285,
    careerStartDate: '2023-01-15'
  }
};
export function getCareerTrajectory(artistId: string): CareerTrajectory | null {
  if (artistId === 'u1') return mockCareerTrajectory;
  return null;
}
export function getRecentMilestones(artistId: string, limit: number = 5): CareerMilestone[] {
  const trajectory = getCareerTrajectory(artistId);
  if (!trajectory) return [];
  return trajectory.milestones.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, limit);
}
export function calculateGrowthRate(dataPoints: CareerDataPoint[], metric: keyof CareerDataPoint): number {
  if (dataPoints.length < 2) return 0;
  const first = dataPoints[0];
  const last = dataPoints[dataPoints.length - 1];
  const firstValue = first[metric] as number;
  const lastValue = last[metric] as number;
  if (firstValue === 0) return 0;
  return (lastValue - firstValue) / firstValue * 100;
}
export function getCareerHighlights(artistId: string) {
  const trajectory = getCareerTrajectory(artistId);
  if (!trajectory) return null;
  const dataPoints = trajectory.dataPoints;
  return {
    biggestVenue: Math.max(...dataPoints.map(dp => dp.venueCapacity)),
    highestPayout: Math.max(...dataPoints.map(dp => dp.averagePayout)),
    bestAttendance: Math.max(...dataPoints.map(dp => dp.attendanceRate)),
    mostEngagedShow: Math.max(...dataPoints.map(dp => dp.crowdEngagement)),
    totalRevenue: trajectory.careerStats.totalRevenue,
    totalShows: trajectory.careerStats.totalShows
  };
}