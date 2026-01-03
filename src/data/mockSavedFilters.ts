export interface SavedFilter {
  id: string;
  userId: string;
  name: string;
  isDefault: boolean;

  // Filter values
  filters: {
    search: string;
    location: string;
    genre: string;
    compensation: string;
    dateRange: string;
    nearMe: boolean;
    minPayout: string;
    locations?: string[]; // New: array of locations
  };

  // Metadata
  createdAt: string;
  lastUsed?: string;
  useCount: number;
}
export const mockSavedFilters: SavedFilter[] = [{
  id: 'sf1',
  userId: 'u1',
  name: 'Austin Rock Shows',
  isDefault: true,
  filters: {
    search: '',
    location: '',
    genre: 'rock',
    compensation: 'paid',
    dateRange: 'thisMonth',
    nearMe: false,
    minPayout: '200',
    locations: ['Austin, TX']
  },
  createdAt: '2023-10-01T10:00:00Z',
  lastUsed: '2023-11-20T14:30:00Z',
  useCount: 15
}, {
  id: 'sf2',
  userId: 'u1',
  name: 'Nearby Gigs',
  isDefault: false,
  filters: {
    search: '',
    location: '',
    genre: '',
    compensation: '',
    dateRange: 'upcoming',
    nearMe: true,
    minPayout: '',
    locations: []
  },
  createdAt: '2023-10-15T12:00:00Z',
  lastUsed: '2023-11-18T09:15:00Z',
  useCount: 8
}, {
  id: 'sf3',
  userId: 'u1',
  name: 'High Paying Shows',
  isDefault: false,
  filters: {
    search: '',
    location: '',
    genre: '',
    compensation: 'paid',
    dateRange: '',
    nearMe: false,
    minPayout: '400',
    locations: []
  },
  createdAt: '2023-11-01T08:00:00Z',
  lastUsed: '2023-11-19T16:45:00Z',
  useCount: 5
}, {
  id: 'sf4',
  userId: 'u1',
  name: 'Texas Tour',
  isDefault: false,
  filters: {
    search: '',
    location: '',
    genre: 'rock',
    compensation: 'paid',
    dateRange: '',
    nearMe: false,
    minPayout: '250',
    locations: ['Austin, TX', 'Dallas, TX', 'Houston, TX', 'San Antonio, TX']
  },
  createdAt: '2023-11-05T10:00:00Z',
  lastUsed: '2023-11-20T08:00:00Z',
  useCount: 3
}];
export function getSavedFiltersForUser(userId: string): SavedFilter[] {
  return mockSavedFilters.filter(sf => sf.userId === userId);
}
export function getDefaultFilter(userId: string): SavedFilter | undefined {
  return mockSavedFilters.find(sf => sf.userId === userId && sf.isDefault);
}