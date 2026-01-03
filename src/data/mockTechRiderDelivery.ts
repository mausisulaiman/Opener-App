export interface ReadReceipt {
  userId: string;
  userName: string;
  role: string;
  readAt: string;
  ipAddress?: string;
}
export interface TechRiderDelivery {
  id: string;
  techRiderId: string;
  showId: string;
  sentTo: {
    userId: string;
    name: string;
    role: string;
    email: string;
  }[];
  sentAt: string;
  readReceipts: ReadReceipt[];
  status: 'pending' | 'delivered' | 'read_by_all';
}
export const mockDeliveries: TechRiderDelivery[] = [{
  id: 'del1',
  techRiderId: 'tr1',
  showId: 's1',
  sentTo: [{
    userId: 'venue_mgr',
    name: 'Tom Rodriguez',
    role: 'Venue Manager',
    email: 'tom@velvetlounge.com'
  }, {
    userId: 'sound_eng',
    name: 'Marcus Johnson',
    role: 'Sound Engineer',
    email: 'marcus@velvetlounge.com'
  }],
  sentAt: '2023-11-10T10:00:00Z',
  readReceipts: [{
    userId: 'venue_mgr',
    userName: 'Tom Rodriguez',
    role: 'Venue Manager',
    readAt: '2023-11-10T10:15:00Z'
  }],
  status: 'delivered'
}];
export function getDeliveryForShow(showId: string): TechRiderDelivery | undefined {
  return mockDeliveries.find(d => d.showId === showId);
}