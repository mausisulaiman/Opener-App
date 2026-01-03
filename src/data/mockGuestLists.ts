export interface GuestEntry {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  plusOnes: number;
  checkedIn: boolean;
  checkedInAt?: string;
  notes?: string;
}
export interface GuestList {
  id: string;
  showId: string;
  artistId: string;
  artistName: string;

  // Limits
  maxGuests: number;
  maxPlusOnes: number;

  // Guests
  guests: GuestEntry[];

  // Status
  submittedAt?: string;
  approvedAt?: string;
  status: 'draft' | 'submitted' | 'approved' | 'locked';

  // Deadline
  deadline: string;

  // Metadata
  createdAt: string;
  lastModified: string;
  notes?: string;
}
export const mockGuestLists: GuestList[] = [{
  id: 'gl1',
  showId: 's1',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Cover Band',
  maxGuests: 5,
  maxPlusOnes: 2,
  guests: [{
    id: 'g1',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (512) 555-0101',
    plusOnes: 1,
    checkedIn: true,
    checkedInAt: '2023-11-15T20:15:00Z'
  }, {
    id: 'g2',
    name: 'Mike Chen',
    email: 'mike.chen@email.com',
    plusOnes: 0,
    checkedIn: true,
    checkedInAt: '2023-11-15T20:22:00Z'
  }, {
    id: 'g3',
    name: 'Emily Rodriguez',
    phone: '+1 (512) 555-0103',
    plusOnes: 2,
    checkedIn: false,
    notes: 'VIP - photographer'
  }, {
    id: 'g4',
    name: 'David Park',
    email: 'david.park@email.com',
    plusOnes: 0,
    checkedIn: true,
    checkedInAt: '2023-11-15T20:18:00Z'
  }],
  status: 'locked',
  submittedAt: '2023-11-10T10:00:00Z',
  approvedAt: '2023-11-10T14:00:00Z',
  deadline: '2023-11-12T23:59:59Z',
  createdAt: '2023-11-08T09:00:00Z',
  lastModified: '2023-11-10T10:00:00Z'
}, {
  id: 'gl2',
  showId: 's2',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Cover Band',
  maxGuests: 10,
  maxPlusOnes: 3,
  guests: [{
    id: 'g5',
    name: 'Jessica Martinez',
    email: 'jess.m@email.com',
    plusOnes: 1,
    checkedIn: false
  }, {
    id: 'g6',
    name: 'Tom Wilson',
    email: 'tom.w@email.com',
    phone: '+1 (202) 555-0201',
    plusOnes: 2,
    checkedIn: false
  }, {
    id: 'g7',
    name: 'Amanda Lee',
    email: 'amanda.lee@email.com',
    plusOnes: 0,
    checkedIn: false,
    notes: 'Press - needs photo pass'
  }],
  status: 'submitted',
  submittedAt: '2023-11-25T10:00:00Z',
  deadline: '2023-11-28T23:59:59Z',
  createdAt: '2023-11-20T12:00:00Z',
  lastModified: '2023-11-25T10:00:00Z',
  notes: 'Larger venue, more guest spots available'
}, {
  id: 'gl3',
  showId: 's3',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Cover Band',
  maxGuests: 5,
  maxPlusOnes: 2,
  guests: [{
    id: 'g8',
    name: 'Chris Anderson',
    email: 'chris.a@email.com',
    plusOnes: 1,
    checkedIn: false
  }],
  status: 'draft',
  deadline: '2023-11-22T23:59:59Z',
  createdAt: '2023-11-18T15:00:00Z',
  lastModified: '2023-11-18T15:30:00Z'
}];
export function getGuestListForShow(showId: string): GuestList | undefined {
  return mockGuestLists.find(gl => gl.showId === showId);
}
export function getGuestListsForArtist(artistId: string): GuestList[] {
  return mockGuestLists.filter(gl => gl.artistId === artistId);
}
export function getTotalGuestsCount(guestList: GuestList): number {
  return guestList.guests.reduce((sum, g) => sum + 1 + g.plusOnes, 0);
}
export function getCheckedInCount(guestList: GuestList): number {
  return guestList.guests.filter(g => g.checkedIn).length;
}