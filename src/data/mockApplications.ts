export type ApplicationStatus = 'pending' | 'accepted' | 'denied' | 'under_review' | 'expired';
export interface Application {
  id: string;
  openingId: string;
  artistId: string;
  artistName: string;
  bandName: string;
  status: 'pending' | 'accepted' | 'denied' | 'under_review' | 'expired';
  message: string;
  epkLink: string;
  appliedDate: string;
  viewedAt?: string | null;
  statusHistory: {
    status: 'submitted' | 'under_review' | 'accepted' | 'denied' | 'expired';
    timestamp: string;
  }[];
}
export const mockApplications: Application[] = [{
  id: 'app-1',
  openingId: '1',
  artistId: 'artist-1',
  artistName: 'Alex Rivera',
  bandName: 'Neon Horizon',
  status: 'pending',
  message: "We're a local indie pop band with a similar sound to The Midnight. We have a solid local following (2k+ on IG) and would love to open this show!",
  epkLink: 'https://soundcloud.com/neon-horizon',
  appliedDate: '2023-10-15T10:30:00Z',
  viewedAt: null,
  statusHistory: [{
    status: 'submitted',
    timestamp: '2023-10-15T10:30:00Z'
  }]
}, {
  id: 'app-2',
  openingId: '2',
  artistId: 'artist-2',
  artistName: 'Sarah Chen',
  bandName: 'Lunar Tides',
  status: 'accepted',
  message: 'Huge fans of Alvvays! We played the Knitting Factory last month and sold out. Check out our latest single.',
  epkLink: 'https://spotify.com/lunar-tides',
  appliedDate: '2023-10-12T14:20:00Z',
  viewedAt: '2023-10-13T09:15:00Z',
  statusHistory: [{
    status: 'submitted',
    timestamp: '2023-10-12T14:20:00Z'
  }, {
    status: 'under_review',
    timestamp: '2023-10-13T09:15:00Z'
  }, {
    status: 'accepted',
    timestamp: '2023-10-14T11:30:00Z'
  }]
}, {
  id: 'app-3',
  openingId: '3',
  artistId: 'artist-3',
  artistName: 'Marcus Johnson',
  bandName: 'The Echoes',
  status: 'denied',
  message: 'We bring high energy and a dedicated crowd. Would be honored to support.',
  epkLink: 'https://bandcamp.com/the-echoes',
  appliedDate: '2023-10-10T09:45:00Z',
  viewedAt: '2023-10-11T16:20:00Z',
  statusHistory: [{
    status: 'submitted',
    timestamp: '2023-10-10T09:45:00Z'
  }, {
    status: 'under_review',
    timestamp: '2023-10-11T16:20:00Z'
  }, {
    status: 'denied',
    timestamp: '2023-10-12T10:00:00Z'
  }]
}];