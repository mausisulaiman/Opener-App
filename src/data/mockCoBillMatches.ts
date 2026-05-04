export interface CoBillMatch {
  id: string;
  artistId: string; // The matched artist

  // Artist details
  name: string;
  avatar?: string;
  genres: string[];
  location: string;

  // Compatibility metrics
  compatibilityScore: number; // 0-100
  genreOverlap: number; // percentage
  audienceOverlap: number; // percentage
  drawDifference: number; // percentage difference in typical draw

  // Performance stats
  averageAttendance: number;
  averageVenueCapacity: number;
  typicalGuarantee: number;

  // Shared history
  sharedVenues: string[];
  sharedPromoters: string[];
  mutualConnections: number;

  // Co-bill potential
  complementaryDraw: boolean; // Different but compatible audience sizes
  genreCompatibility: 'perfect' | 'good' | 'fair';
  tourScheduleOverlap: boolean;

  // Contact
  openToCollaboration: boolean;
  lastActive: string;

  // Reasons for match
  matchReasons: string[];
}
export interface CoBillRequest {
  id: string;
  fromArtistId: string;
  toArtistId: string;
  showId?: string; // Specific show proposal
  message: string;
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  createdAt: string;
  respondedAt?: string;
}
export const mockCoBillMatches: CoBillMatch[] = [{
  id: 'cbm1',
  artistId: 'u4',
  name: 'The Midnight Riders',
  avatar: 'https://i.pravatar.cc/150?img=8',
  genres: ['rock', 'indie'],
  location: 'Austin, TX',
  compatibilityScore: 92,
  genreOverlap: 85,
  audienceOverlap: 70,
  drawDifference: 15,
  averageAttendance: 250,
  averageVenueCapacity: 320,
  typicalGuarantee: 450,
  sharedVenues: ['The Velvet Lounge', 'Mohawk Austin'],
  sharedPromoters: ['Sarah Jenkins'],
  mutualConnections: 3,
  complementaryDraw: true,
  genreCompatibility: 'perfect',
  tourScheduleOverlap: true,
  openToCollaboration: true,
  lastActive: '2024-01-20T10:00:00Z',
  matchReasons: ['Similar genre with complementary sound', 'Both play 300-400 capacity venues', 'Shared promoter connections', 'Active in same geographic region', 'Different but overlapping fanbases']
}, {
  id: 'cbm2',
  artistId: 'u5',
  name: 'Echo Valley',
  avatar: 'https://i.pravatar.cc/150?img=9',
  genres: ['indie', 'folk'],
  location: 'Dallas, TX',
  compatibilityScore: 85,
  genreOverlap: 60,
  audienceOverlap: 55,
  drawDifference: 25,
  averageAttendance: 180,
  averageVenueCapacity: 250,
  typicalGuarantee: 350,
  sharedVenues: ['Deep Ellum Art Company'],
  sharedPromoters: [],
  mutualConnections: 1,
  complementaryDraw: true,
  genreCompatibility: 'good',
  tourScheduleOverlap: false,
  openToCollaboration: true,
  lastActive: '2024-01-19T15:30:00Z',
  matchReasons: ['Complementary indie/folk sound', 'Smaller draw - good opener potential', 'Both touring Texas circuit', 'Similar audience demographics']
}, {
  id: 'cbm3',
  artistId: 'u6',
  name: 'Neon Pulse',
  avatar: 'https://i.pravatar.cc/150?img=10',
  genres: ['rock', 'electronic'],
  location: 'Houston, TX',
  compatibilityScore: 78,
  genreOverlap: 50,
  audienceOverlap: 45,
  drawDifference: 10,
  averageAttendance: 280,
  averageVenueCapacity: 350,
  typicalGuarantee: 500,
  sharedVenues: ['White Oak Music Hall'],
  sharedPromoters: [],
  mutualConnections: 2,
  complementaryDraw: true,
  genreCompatibility: 'good',
  tourScheduleOverlap: true,
  openToCollaboration: true,
  lastActive: '2024-01-18T20:00:00Z',
  matchReasons: ['Similar venue tier and draw', 'Electronic edge adds variety to rock shows', 'Both active in Houston scene', 'Comparable guarantee range']
}];
export const mockCoBillRequests: CoBillRequest[] = [{
  id: 'cbr1',
  fromArtistId: 'u1',
  toArtistId: 'u4',
  showId: 'o5',
  message: 'Hey! I saw you play at Mohawk last month - great set! Would love to share a bill at The Velvet Lounge on Dec 15th. I think our sounds would complement each other well.',
  status: 'pending',
  createdAt: '2024-01-18T10:00:00Z'
}];
export function getCoBillMatches(artistId: string, limit?: number): CoBillMatch[] {
  // In real app, this would filter based on artistId and use ML matching
  const matches = mockCoBillMatches;
  return limit ? matches.slice(0, limit) : matches;
}
export function getCoBillRequest(requestId: string): CoBillRequest | undefined {
  return mockCoBillRequests.find(r => r.id === requestId);
}
export function getRequestsForArtist(artistId: string): {
  sent: CoBillRequest[];
  received: CoBillRequest[];
} {
  return {
    sent: mockCoBillRequests.filter(r => r.fromArtistId === artistId),
    received: mockCoBillRequests.filter(r => r.toArtistId === artistId)
  };
}
export function calculateCompatibility(artist1Genres: string[], artist2Genres: string[], artist1Draw: number, artist2Draw: number): number {
  // Genre overlap
  const genreOverlap = artist1Genres.filter(g => artist2Genres.some(g2 => g2.toLowerCase() === g.toLowerCase())).length / Math.max(artist1Genres.length, artist2Genres.length);

  // Draw difference (complementary is good)
  const drawDiff = Math.abs(artist1Draw - artist2Draw) / Math.max(artist1Draw, artist2Draw);
  const drawScore = drawDiff > 0.1 && drawDiff < 0.4 ? 1 : 0.5; // Sweet spot: 10-40% difference

  // Weighted score
  return Math.round((genreOverlap * 0.6 + drawScore * 0.4) * 100);
}