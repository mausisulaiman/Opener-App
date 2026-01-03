export type MediaType = 'article' | 'review' | 'interview' | 'radio' | 'podcast' | 'video' | 'blog';
export interface MediaCoverage {
  id: string;
  artistId: string;

  // Publication details
  type: MediaType;
  publicationName: string;
  publicationLogo?: string;
  publicationReach: number; // estimated audience size

  // Content
  title: string;
  url: string;
  excerpt?: string;

  // Sentiment
  sentiment: 'positive' | 'neutral' | 'negative';
  rating?: number; // 0-5 stars if review

  // Key quotes
  pullQuotes: string[];

  // Metadata
  publishedAt: string;
  author?: string;

  // Engagement
  shares: number;
  views?: number;

  // Tags
  tags: string[];

  // Featured
  featured: boolean;

  // Added to press kit
  addedAt: string;
}
export interface MediaOutlet {
  id: string;
  name: string;
  type: 'magazine' | 'blog' | 'radio' | 'podcast' | 'newspaper' | 'online';
  logo?: string;

  // Reach
  estimatedReach: number;
  location: string;

  // Focus
  genres: string[];
  coverage: 'local' | 'regional' | 'national' | 'international';

  // Contact
  submissionEmail?: string;
  website: string;

  // Stats
  responseRate: number; // percentage
  averageTimeToPublish: number; // days

  // Notes
  submissionGuidelines?: string;
}
export interface MediaPitch {
  id: string;
  artistId: string;
  outletId: string;

  // Pitch details
  subject: string;
  message: string;
  attachments: string[];

  // Status
  status: 'draft' | 'sent' | 'opened' | 'responded' | 'published' | 'declined';

  // Timestamps
  sentAt?: string;
  openedAt?: string;
  respondedAt?: string;

  // Follow-up
  followUpScheduled?: string;
  followUpCount: number;
}
export const mockMediaCoverage: MediaCoverage[] = [{
  id: 'mc1',
  artistId: 'u1',
  type: 'article',
  publicationName: 'Austin Chronicle',
  publicationLogo: 'https://example.com/chronicle-logo.png',
  publicationReach: 50000,
  title: 'Arctic Monkeys Tribute Band Brings Sheffield Sound to Austin',
  url: 'https://austinchronicle.com/article/am-tribute',
  excerpt: "This local tribute band has been making waves in the Austin music scene with their authentic recreation of Arctic Monkeys' sound and energy...",
  sentiment: 'positive',
  pullQuotes: ["The band's attention to detail is impressive, from the guitar tones to the stage presence.", "If you close your eyes, you'd swear you were at an actual Arctic Monkeys show."],
  publishedAt: '2023-10-15T10:00:00Z',
  author: 'Michael Rodriguez',
  shares: 234,
  views: 3200,
  tags: ['tribute band', 'rock', 'live music', 'austin'],
  featured: true,
  addedAt: '2023-10-16T09:00:00Z'
}, {
  id: 'mc2',
  artistId: 'u1',
  type: 'review',
  publicationName: 'Do512',
  publicationReach: 30000,
  title: 'Show Review: Arctic Monkeys Tribute at The Velvet Lounge',
  url: 'https://do512.com/review/am-tribute-velvet',
  excerpt: "Last night's sold-out show at The Velvet Lounge proved why this tribute band has become one of Austin's hottest tickets...",
  sentiment: 'positive',
  rating: 4.5,
  pullQuotes: ['The energy in the room was electric from the first note.', 'A must-see for any Arctic Monkeys fan.'],
  publishedAt: '2023-11-16T14:00:00Z',
  author: 'Sarah Chen',
  shares: 156,
  views: 2100,
  tags: ['show review', 'the velvet lounge', 'sold out'],
  featured: true,
  addedAt: '2023-11-17T10:00:00Z'
}, {
  id: 'mc3',
  artistId: 'u1',
  type: 'radio',
  publicationName: 'KUTX 98.9',
  publicationReach: 100000,
  title: 'Local Music Spotlight: Arctic Monkeys Tribute',
  url: 'https://kutx.org/spotlight/am-tribute',
  excerpt: "We sat down with the band to talk about their journey, their love for Arctic Monkeys, and what's next...",
  sentiment: 'positive',
  pullQuotes: ['Their passion for the music really comes through in their performances.'],
  publishedAt: '2023-09-20T15:00:00Z',
  author: 'DJ Marcus',
  shares: 89,
  tags: ['radio', 'interview', 'local music'],
  featured: false,
  addedAt: '2023-09-21T11:00:00Z'
}, {
  id: 'mc4',
  artistId: 'u1',
  type: 'blog',
  publicationName: 'Austin Music Blog',
  publicationReach: 5000,
  title: '5 Austin Tribute Bands You Need to See',
  url: 'https://austinmusicblog.com/tribute-bands',
  excerpt: 'From Beatles to Bowie, Austin has some incredible tribute acts. Here are our top picks...',
  sentiment: 'positive',
  pullQuotes: ['Arctic Monkeys Tribute tops our list for their authentic sound and high-energy shows.'],
  publishedAt: '2023-08-10T12:00:00Z',
  shares: 67,
  views: 890,
  tags: ['blog', 'list', 'tribute bands'],
  featured: false,
  addedAt: '2023-08-11T09:00:00Z'
}];
export const mockMediaOutlets: MediaOutlet[] = [{
  id: 'mo1',
  name: 'Austin Chronicle',
  type: 'newspaper',
  logo: 'https://example.com/chronicle-logo.png',
  estimatedReach: 50000,
  location: 'Austin, TX',
  genres: ['all'],
  coverage: 'local',
  submissionEmail: 'music@austinchronicle.com',
  website: 'https://austinchronicle.com',
  responseRate: 35,
  averageTimeToPublish: 14,
  submissionGuidelines: 'Send EPK with high-res photos, bio, and streaming links. Include local angle.'
}, {
  id: 'mo2',
  name: 'KUTX 98.9',
  type: 'radio',
  estimatedReach: 100000,
  location: 'Austin, TX',
  genres: ['rock', 'indie', 'folk', 'electronic'],
  coverage: 'regional',
  submissionEmail: 'music@kutx.org',
  website: 'https://kutx.org',
  responseRate: 25,
  averageTimeToPublish: 21,
  submissionGuidelines: 'Submit music through Submittable. Local artists prioritized.'
}, {
  id: 'mo3',
  name: 'Do512',
  type: 'online',
  estimatedReach: 30000,
  location: 'Austin, TX',
  genres: ['all'],
  coverage: 'local',
  submissionEmail: 'events@do512.com',
  website: 'https://do512.com',
  responseRate: 45,
  averageTimeToPublish: 7,
  submissionGuidelines: 'Focus on upcoming shows and events. Include ticket links.'
}];
export function getMediaCoverage(artistId: string): MediaCoverage[] {
  return mockMediaCoverage.filter(mc => mc.artistId === artistId);
}
export function getFeaturedCoverage(artistId: string): MediaCoverage[] {
  return mockMediaCoverage.filter(mc => mc.artistId === artistId && mc.featured);
}
export function getCoverageByType(artistId: string, type: MediaType): MediaCoverage[] {
  return mockMediaCoverage.filter(mc => mc.artistId === artistId && mc.type === type);
}
export function getMediaOutlets(filters?: {
  type?: string;
  location?: string;
  genres?: string[];
}): MediaOutlet[] {
  let outlets = mockMediaOutlets;
  if (filters?.type) {
    outlets = outlets.filter(mo => mo.type === filters.type);
  }
  if (filters?.location) {
    outlets = outlets.filter(mo => mo.location === filters.location);
  }
  if (filters?.genres && filters.genres.length > 0) {
    outlets = outlets.filter(mo => mo.genres.some(g => filters.genres!.includes(g) || g === 'all'));
  }
  return outlets;
}
export function calculateMediaImpact(coverage: MediaCoverage[]): {
  totalReach: number;
  totalShares: number;
  sentimentScore: number;
  averageRating: number;
  pressScore: number;
} {
  const totalReach = coverage.reduce((sum, c) => sum + c.publicationReach, 0);
  const totalShares = coverage.reduce((sum, c) => sum + c.shares, 0);
  const sentimentScores = {
    positive: 1,
    neutral: 0,
    negative: -1
  };
  const avgSentiment = coverage.reduce((sum, c) => sum + sentimentScores[c.sentiment], 0) / coverage.length;
  const ratings = coverage.filter(c => c.rating).map(c => c.rating!);
  const avgRating = ratings.length > 0 ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length : 0;

  // Press score: combination of quantity, reach, sentiment, and engagement
  const pressScore = Math.min(100, coverage.length * 5 + totalReach / 1000 + avgSentiment * 20 + totalShares / 10);
  return {
    totalReach,
    totalShares,
    sentimentScore: Math.round(avgSentiment * 100) / 100,
    averageRating: Math.round(avgRating * 10) / 10,
    pressScore: Math.round(pressScore)
  };
}
export function suggestMediaOutlets(artistData: {
  genres: string[];
  location: string;
  recentCoverage: MediaCoverage[];
}): MediaOutlet[] {
  // Filter outlets that match artist's profile
  let suggested = mockMediaOutlets.filter(outlet => outlet.location === artistData.location && outlet.genres.some(g => artistData.genres.includes(g) || g === 'all'));

  // Exclude outlets that recently covered the artist
  const recentOutlets = artistData.recentCoverage.map(c => c.publicationName);
  suggested = suggested.filter(outlet => !recentOutlets.includes(outlet.name));

  // Sort by response rate
  return suggested.sort((a, b) => b.responseRate - a.responseRate);
}