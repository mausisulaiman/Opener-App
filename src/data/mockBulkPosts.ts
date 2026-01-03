export interface BulkPostDate {
  id: string;
  date: string;
  doorsTime: string;
  setTime: string;
  headliner?: string; // Can override template headliner
  customNotes?: string;
}
export interface BulkPost {
  id: string;
  promoterId: string;

  // Template or custom
  templateId?: string;

  // Base opening data (if not using template)
  venue: string;
  genre: string[];
  compensation: 'paid' | 'door-split' | 'exposure';
  amount?: string;
  description: string;
  requirements: string;
  location: string;

  // Multiple dates
  dates: BulkPostDate[];

  // Status
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  publishedCount: number;
  failedCount: number;

  // Timestamps
  createdAt: string;
  publishedAt?: string;

  // Errors (if any)
  errors?: {
    dateId: string;
    error: string;
  }[];
}
export const mockBulkPosts: BulkPost[] = [{
  id: 'bp1',
  promoterId: 'u2',
  templateId: 'ot1',
  venue: 'The Velvet Lounge',
  genre: ['rock', 'indie'],
  compensation: 'paid',
  amount: '$250',
  description: "High-energy rock show at one of Austin's premier venues.",
  requirements: 'Must have professional equipment and previous live experience.',
  location: 'Austin, TX',
  dates: [{
    id: 'bpd1',
    date: '2023-12-08',
    doorsTime: '20:00',
    setTime: '20:30',
    headliner: 'The Strokes Tribute'
  }, {
    id: 'bpd2',
    date: '2023-12-15',
    doorsTime: '20:00',
    setTime: '20:30',
    headliner: 'Arctic Monkeys Tribute'
  }, {
    id: 'bpd3',
    date: '2023-12-22',
    doorsTime: '20:00',
    setTime: '20:30',
    headliner: 'Holiday Rock Special'
  }],
  status: 'published',
  publishedCount: 3,
  failedCount: 0,
  createdAt: '2023-11-01T10:00:00Z',
  publishedAt: '2023-11-01T10:15:00Z'
}, {
  id: 'bp2',
  promoterId: 'u2',
  templateId: 'ot2',
  venue: 'The Velvet Lounge',
  genre: ['folk', 'indie'],
  compensation: 'door-split',
  description: 'Relaxed Sunday afternoon acoustic session.',
  requirements: 'Acoustic instruments only.',
  location: 'Austin, TX',
  dates: [{
    id: 'bpd4',
    date: '2023-12-03',
    doorsTime: '15:00',
    setTime: '15:30'
  }, {
    id: 'bpd5',
    date: '2023-12-10',
    doorsTime: '15:00',
    setTime: '15:30'
  }, {
    id: 'bpd6',
    date: '2023-12-17',
    doorsTime: '15:00',
    setTime: '15:30'
  }, {
    id: 'bpd7',
    date: '2023-12-24',
    doorsTime: '15:00',
    setTime: '15:30',
    customNotes: 'Christmas Eve special - holiday songs welcome'
  }],
  status: 'published',
  publishedCount: 4,
  failedCount: 0,
  createdAt: '2023-11-05T09:00:00Z',
  publishedAt: '2023-11-05T09:10:00Z'
}];
export function getBulkPostsForPromoter(promoterId: string): BulkPost[] {
  return mockBulkPosts.filter(bp => bp.promoterId === promoterId);
}
export function getBulkPostById(bulkPostId: string): BulkPost | undefined {
  return mockBulkPosts.find(bp => bp.id === bulkPostId);
}
export function getMaxBulkDates(tier: 'free' | 'basic' | 'pro' | 'enterprise'): number {
  const limits = {
    free: 1,
    // No bulk posting
    basic: 5,
    pro: 20,
    enterprise: -1 // Unlimited
  };
  return limits[tier];
}