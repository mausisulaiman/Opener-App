export interface VenueCircuit {
  id: string;
  name: string;
  description: string;

  // Venues in circuit
  venues: Array<{
    id: string;
    name: string;
    city: string;
    state: string;
    capacity: number;
    typicalGuarantee: number;
    genres: string[];
    promoterName: string;
    difficulty: 'easy' | 'moderate' | 'hard'; // Booking difficulty
  }>;

  // Circuit stats
  totalVenues: number;
  averageCapacity: number;
  averageGuarantee: number;
  geographicSpread: number; // miles between furthest venues

  // Success metrics
  artistsWhoPlayed: number;
  averageSuccessRate: number; // percentage who book multiple venues
  recommendationScore: number; // 0-100

  // Timing
  typicalTourDuration: number; // days
  bestSeasonality: string[]; // months

  // Why recommended
  reasons: string[];
}
export interface VenueRecommendation {
  venueId: string;
  venueName: string;
  city: string;
  state: string;

  // Recommendation strength
  score: number; // 0-100
  confidence: 'low' | 'medium' | 'high';

  // Why recommended
  reasons: string[];

  // Supporting data
  artistsLikeYou: number; // How many similar artists played here
  averageAttendance: number;
  typicalGuarantee: number;

  // Next steps
  promoterContact?: string;
  bestTimeToApply: string;
  applicationTips: string[];
}
export const mockVenueCircuits: VenueCircuit[] = [{
  id: 'vc1',
  name: 'Texas Rock Circuit',
  description: 'Classic Texas rock venue circuit hitting all major cities',
  venues: [{
    id: 'v1',
    name: 'The Velvet Lounge',
    city: 'Austin',
    state: 'TX',
    capacity: 300,
    typicalGuarantee: 500,
    genres: ['rock', 'indie'],
    promoterName: 'Sarah Jenkins',
    difficulty: 'moderate'
  }, {
    id: 'v2',
    name: 'Mohawk Austin',
    city: 'Austin',
    state: 'TX',
    capacity: 400,
    typicalGuarantee: 600,
    genres: ['rock', 'punk', 'indie'],
    promoterName: 'Mike Rodriguez',
    difficulty: 'moderate'
  }, {
    id: 'v6',
    name: 'Deep Ellum Art Company',
    city: 'Dallas',
    state: 'TX',
    capacity: 450,
    typicalGuarantee: 600,
    genres: ['rock', 'indie'],
    promoterName: 'Alex Thompson',
    difficulty: 'moderate'
  }, {
    id: 'v7',
    name: 'Trees',
    city: 'Dallas',
    state: 'TX',
    capacity: 350,
    typicalGuarantee: 500,
    genres: ['indie', 'rock'],
    promoterName: 'Jordan Lee',
    difficulty: 'easy'
  }, {
    id: 'v9',
    name: 'White Oak Music Hall',
    city: 'Houston',
    state: 'TX',
    capacity: 550,
    typicalGuarantee: 650,
    genres: ['rock', 'indie'],
    promoterName: 'Taylor Chen',
    difficulty: 'hard'
  }, {
    id: 'v12',
    name: 'Paper Tiger',
    city: 'San Antonio',
    state: 'TX',
    capacity: 400,
    typicalGuarantee: 450,
    genres: ['rock', 'indie'],
    promoterName: 'Casey Martinez',
    difficulty: 'easy'
  }],
  totalVenues: 6,
  averageCapacity: 408,
  averageGuarantee: 550,
  geographicSpread: 280,
  artistsWhoPlayed: 142,
  averageSuccessRate: 78,
  recommendationScore: 92,
  typicalTourDuration: 7,
  bestSeasonality: ['March', 'April', 'September', 'October', 'November'],
  reasons: ["You've already played 2 venues in this circuit", '78% of similar artists book multiple venues here', 'Strong rock scene with supportive promoters', 'Venues are 2-4 hours apart - easy routing', 'Your average draw matches these capacities']
}, {
  id: 'vc2',
  name: 'Southwest Indie Trail',
  description: 'Indie-focused venues across TX, AZ, NM',
  venues: [{
    id: 'v1',
    name: 'The Velvet Lounge',
    city: 'Austin',
    state: 'TX',
    capacity: 300,
    typicalGuarantee: 500,
    genres: ['indie', 'folk'],
    promoterName: 'Sarah Jenkins',
    difficulty: 'moderate'
  }, {
    id: 'v13',
    name: 'Crescent Ballroom',
    city: 'Phoenix',
    state: 'AZ',
    capacity: 500,
    typicalGuarantee: 700,
    genres: ['indie', 'rock'],
    promoterName: 'Sam Rivera',
    difficulty: 'hard'
  }, {
    id: 'v14',
    name: 'The Launchpad',
    city: 'Albuquerque',
    state: 'NM',
    capacity: 250,
    typicalGuarantee: 400,
    genres: ['indie', 'punk'],
    promoterName: 'Morgan Davis',
    difficulty: 'easy'
  }],
  totalVenues: 3,
  averageCapacity: 350,
  averageGuarantee: 533,
  geographicSpread: 580,
  artistsWhoPlayed: 89,
  averageSuccessRate: 65,
  recommendationScore: 75,
  typicalTourDuration: 5,
  bestSeasonality: ['February', 'March', 'October', 'November'],
  reasons: ['Expanding beyond Texas could grow your fanbase', 'Indie-friendly venues with loyal audiences', 'Lower competition than Texas circuit', 'Good stepping stone to West Coast tours']
}];
export const mockVenueRecommendations: VenueRecommendation[] = [{
  venueId: 'v7',
  venueName: 'Trees',
  city: 'Dallas',
  state: 'TX',
  score: 94,
  confidence: 'high',
  reasons: ['You played Deep Ellum Art Company - 87% of those artists also play Trees', 'Your genre (rock/indie) is their top booking category', 'Your average draw (280) matches their typical attendance', 'Promoter Jordan Lee has fast response times', 'Currently booking for your preferred months'],
  artistsLikeYou: 23,
  averageAttendance: 290,
  typicalGuarantee: 500,
  promoterContact: 'Jordan Lee',
  bestTimeToApply: '6-8 weeks before desired date',
  applicationTips: ['Mention your Deep Ellum show in application', 'Include attendance numbers from similar venues', 'Jordan prefers video submissions over audio', 'Weekends book 3 months out - apply early']
}, {
  venueId: 'v9',
  venueName: 'White Oak Music Hall',
  city: 'Houston',
  state: 'TX',
  score: 88,
  confidence: 'high',
  reasons: ['Natural next step after Austin venues', 'Your recent shows averaged 280 attendance - ready for 550 capacity', 'Houston is 2.5 hours from Austin - easy tour routing', 'Strong rock scene with engaged audiences', '68% of Austin artists successfully book here'],
  artistsLikeYou: 31,
  averageAttendance: 420,
  typicalGuarantee: 650,
  promoterContact: 'Taylor Chen',
  bestTimeToApply: '8-12 weeks before desired date',
  applicationTips: ['Highlight your Austin track record', 'They prioritize artists with strong social media presence', 'Include video of recent live performance', 'Mention if you have Houston-area fans (check Spotify data)']
}, {
  venueId: 'v12',
  venueName: 'Paper Tiger',
  city: 'San Antonio',
  state: 'TX',
  score: 91,
  confidence: 'high',
  reasons: ['Only 80 miles from Austin - perfect for weekend routing', 'Easier booking than Houston (promoter responds quickly)', 'Your capacity range (300-400) is their sweet spot', 'Strong indie/rock community', 'Good merch sales reported by similar artists'],
  artistsLikeYou: 19,
  averageAttendance: 310,
  typicalGuarantee: 450,
  promoterContact: 'Casey Martinez',
  bestTimeToApply: '4-6 weeks before desired date',
  applicationTips: ["Casey books quickly - don't overthink the application", 'Mention any San Antonio connections or previous visits', 'They love artists who engage with local scene', 'Flexible on dates - suggest multiple options']
}];
export function getVenueCircuits(artistGenres: string[]): VenueCircuit[] {
  return mockVenueCircuits.filter(circuit => circuit.venues.some(venue => venue.genres.some(g => artistGenres.includes(g))));
}
export function getVenueRecommendations(artistId: string, playedVenues: string[], limit: number = 5): VenueRecommendation[] {
  // In real app, this would use ML to find patterns
  return mockVenueRecommendations.filter(rec => !playedVenues.includes(rec.venueId)).sort((a, b) => b.score - a.score).slice(0, limit);
}
export function findCircuitFromVenue(venueName: string): VenueCircuit | null {
  return mockVenueCircuits.find(circuit => circuit.venues.some(v => v.name === venueName)) || null;
}