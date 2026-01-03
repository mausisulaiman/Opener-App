export type VibeType = 'high-energy' | 'intimate' | 'party' | 'chill' | 'underground' | 'mainstream' | 'experimental' | 'classic' | 'rowdy' | 'sophisticated';
export interface VenueVibe {
  id: string;
  venueId: string;
  venueName: string;
  city: string;
  state: string;
  capacity: number;

  // Primary vibe
  primaryVibe: VibeType;
  secondaryVibes: VibeType[];

  // Vibe characteristics
  energyLevel: number; // 0-100
  intimacyLevel: number; // 0-100
  crowdEngagement: number; // 0-100

  // Atmosphere
  lighting: 'dim' | 'moderate' | 'bright' | 'dynamic';
  soundSystem: 'basic' | 'good' | 'excellent' | 'professional';
  layout: 'standing-room' | 'seated' | 'mixed' | 'outdoor';

  // Crowd characteristics
  typicalCrowdSize: number;
  crowdAgeRange: string;
  crowdStyle: string[];

  // Show types
  showTypes: string[];

  // Best for
  bestFor: string[];

  // Description
  description: string;

  // Photos
  photos: string[];
}
export interface VibeSearchResult {
  venue: VenueVibe;
  matchScore: number;
  matchReasons: string[];
}
export const mockVenueVibes: VenueVibe[] = [{
  id: 'vv1',
  venueId: 'v1',
  venueName: 'The Velvet Lounge',
  city: 'Austin',
  state: 'TX',
  capacity: 300,
  primaryVibe: 'high-energy',
  secondaryVibes: ['party', 'underground'],
  energyLevel: 90,
  intimacyLevel: 40,
  crowdEngagement: 95,
  lighting: 'dynamic',
  soundSystem: 'excellent',
  layout: 'standing-room',
  typicalCrowdSize: 280,
  crowdAgeRange: '21-35',
  crowdStyle: ['indie', 'alternative', 'rock fans'],
  showTypes: ['rock shows', 'indie nights', 'punk shows'],
  bestFor: ['High-energy rock bands', 'Acts that get crowds moving', 'Bands with strong stage presence', 'Guitar-driven music'],
  description: 'Electric atmosphere with a passionate crowd. Standing room only, great sound system, and a reputation for memorable high-energy shows.',
  photos: ['https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800']
}, {
  id: 'vv2',
  venueId: 'v5',
  venueName: 'The Saxon Pub',
  city: 'Austin',
  state: 'TX',
  capacity: 150,
  primaryVibe: 'intimate',
  secondaryVibes: ['chill', 'classic'],
  energyLevel: 55,
  intimacyLevel: 90,
  crowdEngagement: 85,
  lighting: 'dim',
  soundSystem: 'good',
  layout: 'mixed',
  typicalCrowdSize: 120,
  crowdAgeRange: '30-55',
  crowdStyle: ['music lovers', 'blues fans', 'folk enthusiasts'],
  showTypes: ['acoustic shows', 'blues nights', 'singer-songwriter'],
  bestFor: ['Acoustic performances', 'Singer-songwriters', 'Blues and folk artists', 'Storytelling performers'],
  description: 'Cozy listening room atmosphere. Attentive audience, great acoustics, perfect for intimate performances where every note matters.',
  photos: ['https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800']
}, {
  id: 'vv3',
  venueId: 'v7',
  venueName: 'Trees',
  city: 'Dallas',
  state: 'TX',
  capacity: 350,
  primaryVibe: 'underground',
  secondaryVibes: ['high-energy', 'experimental'],
  energyLevel: 85,
  intimacyLevel: 50,
  crowdEngagement: 88,
  lighting: 'dim',
  soundSystem: 'excellent',
  layout: 'standing-room',
  typicalCrowdSize: 290,
  crowdAgeRange: '21-32',
  crowdStyle: ['indie', 'alternative', 'punk'],
  showTypes: ['indie shows', 'punk nights', 'alternative rock'],
  bestFor: ['Indie and alternative bands', 'Punk and hardcore acts', 'Experimental music', 'Up-and-coming artists'],
  description: 'Legendary Dallas venue with an underground vibe. Raw energy, dedicated crowd, and a reputation for discovering new talent.',
  photos: ['https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800']
}, {
  id: 'vv4',
  venueId: 'v10',
  venueName: 'House of Blues Houston',
  city: 'Houston',
  state: 'TX',
  capacity: 1000,
  primaryVibe: 'mainstream',
  secondaryVibes: ['party', 'sophisticated'],
  energyLevel: 80,
  intimacyLevel: 30,
  crowdEngagement: 75,
  lighting: 'dynamic',
  soundSystem: 'professional',
  layout: 'mixed',
  typicalCrowdSize: 850,
  crowdAgeRange: '25-45',
  crowdStyle: ['diverse', 'mainstream', 'music fans'],
  showTypes: ['rock shows', 'blues nights', 'pop concerts'],
  bestFor: ['Established touring acts', 'Bands with strong draw', 'Professional productions', 'Mainstream appeal'],
  description: 'Professional venue with top-tier production. Large capacity, diverse crowd, perfect for bands ready for bigger stages.',
  photos: ['https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800']
}];
export const vibeDescriptions: Record<VibeType, string> = {
  'high-energy': 'Electric atmosphere, loud music, crowd on their feet',
  intimate: 'Close quarters, attentive listening, personal connection',
  party: 'Dancing, celebration, high spirits, social atmosphere',
  chill: 'Relaxed vibe, laid-back crowd, easy-going atmosphere',
  underground: 'Alternative scene, edgy crowd, raw energy',
  mainstream: 'Broad appeal, diverse crowd, professional production',
  experimental: 'Avant-garde, open-minded audience, artistic freedom',
  classic: 'Traditional venue, established scene, timeless atmosphere',
  rowdy: 'Wild crowd, mosh pits, intense energy, no holds barred',
  sophisticated: 'Upscale atmosphere, mature crowd, refined experience'
};
export function searchByVibe(vibes: VibeType[], filters?: {
  location?: string;
  minCapacity?: number;
  maxCapacity?: number;
}): VibeSearchResult[] {
  let venues = mockVenueVibes;

  // Filter by location
  if (filters?.location) {
    venues = venues.filter(v => v.city.toLowerCase().includes(filters.location!.toLowerCase()) || v.state.toLowerCase().includes(filters.location!.toLowerCase()));
  }

  // Filter by capacity
  if (filters?.minCapacity) {
    venues = venues.filter(v => v.capacity >= filters.minCapacity!);
  }
  if (filters?.maxCapacity) {
    venues = venues.filter(v => v.capacity <= filters.maxCapacity!);
  }

  // Calculate match scores
  const results: VibeSearchResult[] = venues.map(venue => {
    let matchScore = 0;
    const matchReasons: string[] = [];

    // Primary vibe match (50 points)
    if (vibes.includes(venue.primaryVibe)) {
      matchScore += 50;
      matchReasons.push(`Primary vibe: ${venue.primaryVibe}`);
    }

    // Secondary vibe matches (10 points each)
    venue.secondaryVibes.forEach(secondaryVibe => {
      if (vibes.includes(secondaryVibe)) {
        matchScore += 10;
        matchReasons.push(`Also: ${secondaryVibe}`);
      }
    });

    // Energy level match
    const requestedEnergy = vibes.includes('high-energy') ? 80 : vibes.includes('chill') ? 40 : 60;
    const energyMatch = 100 - Math.abs(venue.energyLevel - requestedEnergy);
    matchScore += energyMatch * 0.2;

    // Intimacy level match
    const requestedIntimacy = vibes.includes('intimate') ? 80 : 40;
    const intimacyMatch = 100 - Math.abs(venue.intimacyLevel - requestedIntimacy);
    matchScore += intimacyMatch * 0.2;
    return {
      venue,
      matchScore: Math.round(matchScore),
      matchReasons
    };
  });
  return results.filter(r => r.matchScore > 30).sort((a, b) => b.matchScore - a.matchScore);
}
export function getVibesByGenre(genre: string): VibeType[] {
  const genreVibeMap: Record<string, VibeType[]> = {
    rock: ['high-energy', 'party', 'underground'],
    indie: ['underground', 'intimate', 'experimental'],
    folk: ['intimate', 'chill', 'classic'],
    punk: ['high-energy', 'rowdy', 'underground'],
    electronic: ['party', 'high-energy', 'experimental'],
    jazz: ['sophisticated', 'intimate', 'classic'],
    blues: ['intimate', 'classic', 'chill'],
    metal: ['rowdy', 'high-energy', 'underground'],
    pop: ['mainstream', 'party', 'high-energy']
  };
  return genreVibeMap[genre.toLowerCase()] || ['mainstream'];
}
export function getVenueVibe(venueId: string): VenueVibe | null {
  return mockVenueVibes.find(vv => vv.venueId === venueId) || null;
}