export interface TourShow {
  id: string;
  tourId: string;

  // Show details
  openingId?: string; // If booked through platform
  venueName: string;
  venueAddress: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;

  // Date & time
  date: string;
  loadInTime?: string;
  soundCheckTime?: string;
  doorsTime: string;
  setTime: string;

  // Status
  status: 'confirmed' | 'pending' | 'tentative' | 'cancelled';

  // Financial
  guarantee?: number;
  doorSplit?: number;
  expectedPayout?: number;

  // Travel
  distanceFromPrevious?: number; // miles
  driveTimeFromPrevious?: number; // minutes

  // Notes
  notes?: string;
}
export interface Tour {
  id: string;
  artistId: string;
  name: string;
  description?: string;

  // Dates
  startDate: string;
  endDate: string;

  // Shows
  shows: TourShow[];

  // Route
  optimizedRoute?: string[]; // Array of show IDs in optimal order
  totalDistance?: number; // miles
  totalDriveTime?: number; // minutes

  // Costs
  estimatedCosts?: {
    gas: number;
    hotels: number;
    meals: number;
    tolls: number;
    total: number;
  };

  // Status
  status: 'planning' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';

  // Metadata
  createdAt: string;
  lastModified: string;
}
export const mockTours: Tour[] = [{
  id: 'tour1',
  artistId: 'u1',
  name: 'Texas Summer Tour 2024',
  description: 'Summer tour across major Texas cities',
  startDate: '2024-06-15',
  endDate: '2024-06-22',
  shows: [{
    id: 'ts1',
    tourId: 'tour1',
    openingId: 'o1',
    venueName: 'The Velvet Lounge',
    venueAddress: '123 Music St',
    city: 'Austin',
    state: 'TX',
    latitude: 30.2672,
    longitude: -97.7431,
    date: '2024-06-15',
    doorsTime: '20:00',
    setTime: '21:00',
    status: 'confirmed',
    guarantee: 500,
    expectedPayout: 500
  }, {
    id: 'ts2',
    tourId: 'tour1',
    venueName: 'Deep Ellum Art Company',
    venueAddress: '3200 Commerce St',
    city: 'Dallas',
    state: 'TX',
    latitude: 32.7831,
    longitude: -96.7806,
    date: '2024-06-17',
    doorsTime: '19:30',
    setTime: '20:30',
    status: 'confirmed',
    guarantee: 600,
    expectedPayout: 600,
    distanceFromPrevious: 195,
    driveTimeFromPrevious: 180
  }, {
    id: 'ts3',
    tourId: 'tour1',
    venueName: 'White Oak Music Hall',
    venueAddress: '2915 N Main St',
    city: 'Houston',
    state: 'TX',
    latitude: 29.8011,
    longitude: -95.3675,
    date: '2024-06-19',
    doorsTime: '20:00',
    setTime: '21:00',
    status: 'pending',
    doorSplit: 70,
    expectedPayout: 450,
    distanceFromPrevious: 239,
    driveTimeFromPrevious: 225
  }, {
    id: 'ts4',
    tourId: 'tour1',
    venueName: 'Paper Tiger',
    venueAddress: "2410 N St Mary's St",
    city: 'San Antonio',
    state: 'TX',
    latitude: 29.4376,
    longitude: -98.4934,
    date: '2024-06-21',
    doorsTime: '20:00',
    setTime: '21:00',
    status: 'tentative',
    guarantee: 400,
    expectedPayout: 400,
    distanceFromPrevious: 197,
    driveTimeFromPrevious: 180
  }],
  optimizedRoute: ['ts1', 'ts2', 'ts3', 'ts4'],
  totalDistance: 631,
  totalDriveTime: 585,
  estimatedCosts: {
    gas: 189,
    hotels: 450,
    meals: 280,
    tolls: 0,
    total: 919
  },
  status: 'planning',
  createdAt: '2024-01-15T10:00:00Z',
  lastModified: '2024-01-20T14:30:00Z'
}];
export function getToursForArtist(artistId: string): Tour[] {
  return mockTours.filter(t => t.artistId === artistId);
}
export function getTourById(tourId: string): Tour | undefined {
  return mockTours.find(t => t.id === tourId);
}
export function getActiveTours(artistId: string): Tour[] {
  return mockTours.filter(t => t.artistId === artistId && (t.status === 'planning' || t.status === 'confirmed' || t.status === 'in-progress'));
}
export function getTourShowCount(tour: Tour): number {
  return tour.shows.length;
}
export function getTourRevenue(tour: Tour): number {
  return tour.shows.reduce((sum, show) => sum + (show.expectedPayout || 0), 0);
}
export function getTourProfit(tour: Tour): number {
  const revenue = getTourRevenue(tour);
  const costs = tour.estimatedCosts?.total || 0;
  return revenue - costs;
}