export interface TourBuddy {
  id: string;
  artistId: string;

  // Artist details
  name: string;
  avatar?: string;
  genres: string[];
  homeLocation: string;

  // Tour details
  tourName?: string;
  tourDates: {
    start: string;
    end: string;
  };

  // Route
  cities: Array<{
    city: string;
    state: string;
    date: string;
    venueBooked: boolean;
    venueName?: string;
  }>;

  // Match metrics
  routeOverlap: number; // percentage of overlapping cities
  dateOverlap: number; // percentage of overlapping dates
  matchScore: number; // 0-100

  // Shared costs potential
  estimatedSharedCosts: {
    gas: number;
    hotels: number;
    total: number;
  };
  potentialSavings: number; // dollars

  // Compatibility
  travelStyle: 'budget' | 'moderate' | 'comfortable';
  vehicleType: 'van' | 'car' | 'bus';
  bandSize: number;

  // Status
  lookingForBuddy: boolean;
  openToSharing: {
    transportation: boolean;
    accommodation: boolean;
    equipment: boolean;
  };

  // Contact
  lastActive: string;
  responseRate: number;

  // Match reasons
  matchReasons: string[];
}
export interface TourBuddyRequest {
  id: string;
  fromArtistId: string;
  toArtistId: string;
  tourId?: string;
  message: string;
  proposedSharing: {
    transportation: boolean;
    accommodation: boolean;
    equipment: boolean;
  };
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  createdAt: string;
  respondedAt?: string;
}
export const mockTourBuddies: TourBuddy[] = [{
  id: 'tb1',
  artistId: 'u7',
  name: 'Sunset Drive',
  avatar: 'https://i.pravatar.cc/150?img=11',
  genres: ['indie', 'rock'],
  homeLocation: 'Austin, TX',
  tourName: 'Southwest Summer Tour',
  tourDates: {
    start: '2024-06-10',
    end: '2024-06-25'
  },
  cities: [{
    city: 'Austin',
    state: 'TX',
    date: '2024-06-10',
    venueBooked: true,
    venueName: 'Mohawk Austin'
  }, {
    city: 'San Antonio',
    state: 'TX',
    date: '2024-06-12',
    venueBooked: true,
    venueName: 'Paper Tiger'
  }, {
    city: 'Houston',
    state: 'TX',
    date: '2024-06-14',
    venueBooked: false
  }, {
    city: 'Dallas',
    state: 'TX',
    date: '2024-06-16',
    venueBooked: true,
    venueName: 'Trees'
  }, {
    city: 'Oklahoma City',
    state: 'OK',
    date: '2024-06-18',
    venueBooked: false
  }],
  routeOverlap: 80,
  dateOverlap: 75,
  matchScore: 88,
  estimatedSharedCosts: {
    gas: 280,
    hotels: 600,
    total: 880
  },
  potentialSavings: 440,
  travelStyle: 'moderate',
  vehicleType: 'van',
  bandSize: 4,
  lookingForBuddy: true,
  openToSharing: {
    transportation: true,
    accommodation: true,
    equipment: false
  },
  lastActive: '2024-01-20T14:00:00Z',
  responseRate: 92,
  matchReasons: ['80% route overlap (Austin → Dallas)', 'Similar tour dates (June 10-25)', 'Could save $440 on shared costs', 'Both play similar venue sizes', 'Compatible travel style']
}, {
  id: 'tb2',
  artistId: 'u8',
  name: 'The Wanderers',
  avatar: 'https://i.pravatar.cc/150?img=12',
  genres: ['folk', 'indie'],
  homeLocation: 'Nashville, TN',
  tourName: 'Southern Circuit',
  tourDates: {
    start: '2024-06-08',
    end: '2024-06-22'
  },
  cities: [{
    city: 'Nashville',
    state: 'TN',
    date: '2024-06-08',
    venueBooked: true,
    venueName: 'The Basement'
  }, {
    city: 'Memphis',
    state: 'TN',
    date: '2024-06-10',
    venueBooked: true,
    venueName: 'Hi-Tone Cafe'
  }, {
    city: 'Little Rock',
    state: 'AR',
    date: '2024-06-12',
    venueBooked: false
  }, {
    city: 'Dallas',
    state: 'TX',
    date: '2024-06-15',
    venueBooked: false
  }, {
    city: 'Austin',
    state: 'TX',
    date: '2024-06-17',
    venueBooked: false
  }],
  routeOverlap: 40,
  dateOverlap: 60,
  matchScore: 72,
  estimatedSharedCosts: {
    gas: 320,
    hotels: 540,
    total: 860
  },
  potentialSavings: 430,
  travelStyle: 'budget',
  vehicleType: 'van',
  bandSize: 3,
  lookingForBuddy: true,
  openToSharing: {
    transportation: true,
    accommodation: true,
    equipment: true
  },
  lastActive: '2024-01-19T09:30:00Z',
  responseRate: 88,
  matchReasons: ['Overlapping Texas dates', 'Budget-conscious travel style', 'Open to sharing equipment', 'Similar indie/folk audience', 'Could coordinate Austin/Dallas shows']
}];
export const mockTourBuddyRequests: TourBuddyRequest[] = [];
export function getTourBuddies(artistId: string, filters?: {
  startDate?: string;
  endDate?: string;
  states?: string[];
  minOverlap?: number;
}): TourBuddy[] {
  let buddies = mockTourBuddies;
  if (filters?.startDate || filters?.endDate) {
    buddies = buddies.filter(tb => {
      const tourStart = new Date(tb.tourDates.start);
      const tourEnd = new Date(tb.tourDates.end);
      if (filters.startDate) {
        const filterStart = new Date(filters.startDate);
        if (tourEnd < filterStart) return false;
      }
      if (filters.endDate) {
        const filterEnd = new Date(filters.endDate);
        if (tourStart > filterEnd) return false;
      }
      return true;
    });
  }
  if (filters?.states && filters.states.length > 0) {
    buddies = buddies.filter(tb => tb.cities.some(city => filters.states!.includes(city.state)));
  }
  if (filters?.minOverlap) {
    buddies = buddies.filter(tb => tb.routeOverlap >= filters.minOverlap!);
  }
  return buddies;
}
export function calculateRouteOverlap(route1: Array<{
  city: string;
  state: string;
}>, route2: Array<{
  city: string;
  state: string;
}>): number {
  const route1Cities = route1.map(r => `${r.city}, ${r.state}`);
  const route2Cities = route2.map(r => `${r.city}, ${r.state}`);
  const overlap = route1Cities.filter(city => route2Cities.includes(city)).length;
  const total = Math.max(route1Cities.length, route2Cities.length);
  return total > 0 ? Math.round(overlap / total * 100) : 0;
}
export function estimateSharedSavings(totalDistance: number, nights: number, sharingOptions: {
  transportation: boolean;
  accommodation: boolean;
}): number {
  let savings = 0;
  if (sharingOptions.transportation) {
    // Split gas costs
    savings += totalDistance * 0.3 * 0.5; // $0.30/mile, split 50%
  }
  if (sharingOptions.accommodation) {
    // Split hotel costs
    savings += nights * 110 * 0.5; // $110/night average, split 50%
  }
  return Math.round(savings);
}