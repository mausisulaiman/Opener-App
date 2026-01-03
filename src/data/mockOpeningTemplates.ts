export interface OpeningTemplate {
  id: string;
  promoterId: string;
  name: string;
  description?: string;

  // Template data (same structure as opening form)
  venue: string;
  headliner: string;
  genre: string[];
  compensation: 'paid' | 'door-split' | 'exposure';
  amount?: string;
  description: string;
  requirements: string;

  // Location
  location: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;

  // Timing (relative or specific)
  doorsTime: string;
  setTime: string;

  // Application settings
  applicationDeadline: number; // Days before show
  slotsAvailable: number;

  // Usage stats
  timesUsed: number;
  lastUsed?: string;

  // Metadata
  createdAt: string;
  lastModified: string;
  isFavorite: boolean;
}
export const mockOpeningTemplates: OpeningTemplate[] = [{
  id: 'ot1',
  promoterId: 'u2',
  name: 'Friday Night Rock Show',
  description: 'Standard Friday night lineup at The Velvet Lounge',
  venue: 'The Velvet Lounge',
  headliner: '[Headliner Name]',
  genre: ['rock', 'indie'],
  compensation: 'paid',
  amount: '$250',
  description: "High-energy rock show at one of Austin's premier venues. Great opportunity for exposure and building your fanbase.",
  requirements: 'Must have professional equipment, at least 45 minutes of original material, and previous live performance experience.',
  location: 'Austin, TX',
  city: 'Austin',
  state: 'TX',
  latitude: 30.2672,
  longitude: -97.7431,
  doorsTime: '20:00',
  setTime: '20:30',
  applicationDeadline: 14,
  slotsAvailable: 2,
  timesUsed: 12,
  lastUsed: '2023-11-15T10:00:00Z',
  createdAt: '2023-08-01T10:00:00Z',
  lastModified: '2023-11-01T14:00:00Z',
  isFavorite: true
}, {
  id: 'ot2',
  promoterId: 'u2',
  name: 'Acoustic Sunday Sessions',
  description: 'Intimate acoustic performances on Sunday afternoons',
  venue: 'The Velvet Lounge',
  headliner: '[Acoustic Artist]',
  genre: ['folk', 'indie'],
  compensation: 'door-split',
  description: 'Relaxed Sunday afternoon acoustic session. Perfect for singer-songwriters and acoustic acts.',
  requirements: 'Acoustic instruments only. 30-45 minute set. Must have original material.',
  location: 'Austin, TX',
  city: 'Austin',
  state: 'TX',
  latitude: 30.2672,
  longitude: -97.7431,
  doorsTime: '15:00',
  setTime: '15:30',
  applicationDeadline: 7,
  slotsAvailable: 3,
  timesUsed: 8,
  lastUsed: '2023-11-12T09:00:00Z',
  createdAt: '2023-09-01T10:00:00Z',
  lastModified: '2023-10-15T11:00:00Z',
  isFavorite: false
}, {
  id: 'ot3',
  promoterId: 'u3',
  name: 'Thursday Showcase',
  description: 'Weekly Thursday showcase at Red River Music Hall',
  venue: 'Red River Music Hall',
  headliner: '[Featured Artist]',
  genre: ['rock', 'indie', 'pop'],
  compensation: 'paid',
  amount: '$300',
  description: 'Prime Thursday night slot at Red River Music Hall. Great stage, professional sound, and enthusiastic crowd.',
  requirements: 'Professional-level performance required. Must provide tech rider and stage plot. Minimum 1 hour set.',
  location: 'Austin, TX',
  city: 'Austin',
  state: 'TX',
  latitude: 30.2672,
  longitude: -97.7431,
  doorsTime: '19:30',
  setTime: '20:00',
  applicationDeadline: 21,
  slotsAvailable: 1,
  timesUsed: 15,
  lastUsed: '2023-11-18T08:00:00Z',
  createdAt: '2023-07-15T10:00:00Z',
  lastModified: '2023-11-10T16:00:00Z',
  isFavorite: true
}];
export function getTemplatesForPromoter(promoterId: string): OpeningTemplate[] {
  return mockOpeningTemplates.filter(t => t.promoterId === promoterId);
}
export function getFavoriteTemplates(promoterId: string): OpeningTemplate[] {
  return mockOpeningTemplates.filter(t => t.promoterId === promoterId && t.isFavorite);
}
export function getMostUsedTemplates(promoterId: string, limit: number = 5): OpeningTemplate[] {
  return mockOpeningTemplates.filter(t => t.promoterId === promoterId).sort((a, b) => b.timesUsed - a.timesUsed).slice(0, limit);
}