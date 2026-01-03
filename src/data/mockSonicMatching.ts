export interface AudioProfile {
  id: string;
  entityId: string; // artistId or venueId
  entityType: 'artist' | 'venue';

  // Audio characteristics
  tempo: number; // BPM
  energy: number; // 0-100
  danceability: number; // 0-100
  acousticness: number; // 0-100
  instrumentalness: number; // 0-100
  valence: number; // 0-100 (positivity)

  // Musical features
  key: string;
  mode: 'major' | 'minor';
  timeSignature: string;

  // Genre tags
  primaryGenre: string;
  subGenres: string[];

  // Sonic fingerprint (simplified)
  sonicFingerprint: string;

  // Metadata
  analyzedAt: string;
  confidence: number; // 0-100
}
export interface SonicMatch {
  id: string;
  targetId: string; // venue or artist ID
  targetName: string;
  targetType: 'venue' | 'artist';

  // Match score
  similarityScore: number; // 0-100
  confidence: 'low' | 'medium' | 'high';

  // Matching factors
  matchingFactors: {
    tempo: number;
    energy: number;
    genre: number;
    vibe: number;
    overall: number;
  };

  // Venue details (if venue match)
  venueName?: string;
  venueCity?: string;
  venueCapacity?: number;
  typicalGenres?: string[];

  // Why it matches
  reasons: string[];

  // Additional context
  artistsLikeYou: number;
  successRate: number;
}
export const mockAudioProfiles: AudioProfile[] = [{
  id: 'ap1',
  entityId: 'u1',
  entityType: 'artist',
  tempo: 128,
  energy: 85,
  danceability: 75,
  acousticness: 15,
  instrumentalness: 20,
  valence: 60,
  key: 'A',
  mode: 'minor',
  timeSignature: '4/4',
  primaryGenre: 'rock',
  subGenres: ['indie rock', 'alternative rock', 'garage rock'],
  sonicFingerprint: 'high-energy-guitar-driven-rock',
  analyzedAt: '2023-11-15T10:00:00Z',
  confidence: 92
}, {
  id: 'ap2',
  entityId: 'v1',
  entityType: 'venue',
  tempo: 125,
  energy: 82,
  danceability: 72,
  acousticness: 18,
  instrumentalness: 25,
  valence: 65,
  key: 'various',
  mode: 'minor',
  timeSignature: '4/4',
  primaryGenre: 'rock',
  subGenres: ['indie rock', 'alternative', 'punk'],
  sonicFingerprint: 'high-energy-guitar-driven-rock',
  analyzedAt: '2023-11-10T14:00:00Z',
  confidence: 88
}];
export const mockSonicMatches: SonicMatch[] = [{
  id: 'sm1',
  targetId: 'v7',
  targetName: 'Trees',
  targetType: 'venue',
  similarityScore: 94,
  confidence: 'high',
  matchingFactors: {
    tempo: 96,
    energy: 92,
    genre: 95,
    vibe: 93,
    overall: 94
  },
  venueName: 'Trees',
  venueCity: 'Dallas',
  venueCapacity: 350,
  typicalGenres: ['indie rock', 'alternative', 'punk'],
  reasons: ['Nearly identical energy levels (85 vs 82)', 'Perfect tempo match (128 vs 125 BPM)', 'Venue primarily books indie/alternative rock', 'Similar danceability and vibe', '23 artists with your sound have played here'],
  artistsLikeYou: 23,
  successRate: 87
}, {
  id: 'sm2',
  targetId: 'v9',
  targetName: 'White Oak Music Hall',
  targetType: 'venue',
  similarityScore: 89,
  confidence: 'high',
  matchingFactors: {
    tempo: 92,
    energy: 88,
    genre: 90,
    vibe: 87,
    overall: 89
  },
  venueName: 'White Oak Music Hall',
  venueCity: 'Houston',
  venueCapacity: 550,
  typicalGenres: ['rock', 'indie', 'electronic'],
  reasons: ['High energy rock venue', 'Books similar tempo ranges', 'Strong indie rock following', '31 similar artists successful here'],
  artistsLikeYou: 31,
  successRate: 82
}, {
  id: 'sm3',
  targetId: 'v13',
  targetName: 'Crescent Ballroom',
  targetType: 'venue',
  similarityScore: 85,
  confidence: 'medium',
  matchingFactors: {
    tempo: 88,
    energy: 85,
    genre: 82,
    vibe: 86,
    overall: 85
  },
  venueName: 'Crescent Ballroom',
  venueCity: 'Phoenix',
  venueCapacity: 500,
  typicalGenres: ['indie', 'rock', 'alternative'],
  reasons: ['Similar energy and vibe', 'Expanding to Phoenix market recommended', 'Good fit for your sound', '18 similar artists played here'],
  artistsLikeYou: 18,
  successRate: 76
}];
export function getAudioProfile(entityId: string): AudioProfile | null {
  return mockAudioProfiles.find(ap => ap.entityId === entityId) || null;
}
export function findSonicMatches(artistId: string, filters?: {
  minScore?: number;
  location?: string;
  maxDistance?: number;
}): SonicMatch[] {
  let matches = mockSonicMatches;
  if (filters?.minScore) {
    matches = matches.filter(m => m.similarityScore >= filters.minScore!);
  }
  if (filters?.location) {
    matches = matches.filter(m => m.venueCity?.toLowerCase().includes(filters.location!.toLowerCase()));
  }
  return matches.sort((a, b) => b.similarityScore - a.similarityScore);
}
export function calculateSonicSimilarity(profile1: AudioProfile, profile2: AudioProfile): number {
  // Calculate similarity based on audio features
  const tempoDiff = Math.abs(profile1.tempo - profile2.tempo) / 200;
  const energyDiff = Math.abs(profile1.energy - profile2.energy) / 100;
  const danceabilityDiff = Math.abs(profile1.danceability - profile2.danceability) / 100;
  const acousticnessDiff = Math.abs(profile1.acousticness - profile2.acousticness) / 100;

  // Genre similarity
  const genreMatch = profile1.primaryGenre === profile2.primaryGenre ? 1 : 0.5;
  const subGenreOverlap = profile1.subGenres.filter(sg => profile2.subGenres.includes(sg)).length / Math.max(profile1.subGenres.length, profile2.subGenres.length);

  // Weighted average
  const similarity = ((1 - tempoDiff) * 0.15 + (1 - energyDiff) * 0.25 + (1 - danceabilityDiff) * 0.15 + (1 - acousticnessDiff) * 0.1 + genreMatch * 0.2 + subGenreOverlap * 0.15) * 100;
  return Math.round(similarity);
}
export function analyzeSonicProfile(audioUrl: string): Promise<AudioProfile> {
  // In real app, this would use audio analysis API
  // Simulating async analysis
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockAudioProfiles[0]);
    }, 2000);
  });
}