export interface SceneReport {
  id: string;
  city: string;
  state: string;
  region: string;
  month: string;
  year: number;

  // Market metrics
  bookingActivity: number; // percentage change
  averageGuarantee: number;
  averageAttendance: number;

  // Trends
  hotGenres: string[];
  emergingVenues: string[];
  insights: string[];

  // Opportunities
  opportunities: {
    type: 'venue' | 'festival' | 'series' | 'residency';
    name: string;
    description: string;
  }[];
  createdAt: string;
}
export const mockSceneReports: SceneReport[] = [{
  id: 'report1',
  city: 'Austin',
  state: 'TX',
  region: 'Central Texas',
  month: 'November',
  year: 2023,
  bookingActivity: 42,
  averageGuarantee: 450,
  averageAttendance: 220,
  hotGenres: ['Indie Rock', 'Psych Rock', 'Alt-Country'],
  emergingVenues: ['The Far Out Lounge', 'Cheer Up Charlies', 'Hotel Vegas'],
  insights: ['Indie rock scene is experiencing 40% growth in bookings', 'Mid-week shows (Wed-Thu) seeing increased attendance', 'Venues prioritizing artists with strong social media presence', 'Door split deals becoming more common for emerging acts'],
  opportunities: [{
    type: 'series',
    name: 'Red River Residency',
    description: '4-week Thursday night residency for local indie bands'
  }, {
    type: 'festival',
    name: 'Austin Psych Fest',
    description: 'Accepting applications for 2024 lineup'
  }],
  createdAt: '2023-11-15T10:00:00Z'
}, {
  id: 'report2',
  city: 'Nashville',
  state: 'TN',
  region: 'Middle Tennessee',
  month: 'November',
  year: 2023,
  bookingActivity: 28,
  averageGuarantee: 380,
  averageAttendance: 180,
  hotGenres: ['Americana', 'Alt-Country', 'Folk'],
  emergingVenues: ['The Basement East', 'Drkmttr', 'The Blue Room'],
  insights: ['Americana scene growing steadily with 28% more bookings', 'Songwriter rounds gaining popularity', 'Venues looking for artists who can draw tourists', 'Sunday matinee shows performing well'],
  opportunities: [{
    type: 'series',
    name: 'Writers in the Round',
    description: 'Weekly songwriter showcase at The Bluebird Cafe'
  }, {
    type: 'venue',
    name: 'The Basement East Expansion',
    description: 'New venue opening, seeking local support acts'
  }],
  createdAt: '2023-11-15T10:00:00Z'
}, {
  id: 'report3',
  city: 'Los Angeles',
  state: 'CA',
  region: 'Southern California',
  month: 'November',
  year: 2023,
  bookingActivity: 35,
  averageGuarantee: 520,
  averageAttendance: 240,
  hotGenres: ['Dream Pop', 'Shoegaze', 'Indie Electronic'],
  emergingVenues: ['The Echo', 'Zebulon', 'The Moroccan Lounge'],
  insights: ['Dream pop and shoegaze seeing 35% increase in bookings', 'Silver Lake/Echo Park venues very active', 'Weeknight shows competitive, weekends easier to book', 'Collaborative bills (2-3 bands) performing best'],
  opportunities: [{
    type: 'venue',
    name: 'The Echo Residency Program',
    description: 'Monthly residency opportunities for local acts'
  }],
  createdAt: '2023-11-15T10:00:00Z'
}];
export function getReportsByRegion(region: string): SceneReport[] {
  return mockSceneReports.filter(r => r.region === region);
}
export function getLatestReports(limit: number = 5): SceneReport[] {
  return mockSceneReports.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, limit);
}