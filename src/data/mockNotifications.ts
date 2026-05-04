export type NotificationType = 'application_accepted' | 'application_denied' | 'new_application' | 'show_reminder' | 'new_opening';
export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  metadata?: {
    openingId?: string;
    applicationId?: string;
    artistName?: string;
    venueName?: string;
  };
}
export const mockNotifications: Notification[] = [{
  id: 'n1',
  type: 'application_accepted',
  title: 'Application Accepted! 🎉',
  message: "You've been selected to open for Nation of Language at The Echo!",
  timestamp: '2023-10-20T14:30:00',
  read: false,
  actionUrl: '/dashboard',
  metadata: {
    openingId: '4',
    venueName: 'The Echo'
  }
}, {
  id: 'n2',
  type: 'new_application',
  title: 'New Application Received',
  message: 'Kevin Parker applied to open for Neon Trees at The Velvet Lounge',
  timestamp: '2023-10-19T10:15:00',
  read: false,
  actionUrl: '/opening/1/applicants',
  metadata: {
    openingId: '1',
    artistName: 'Kevin Parker',
    venueName: 'The Velvet Lounge'
  }
}, {
  id: 'n3',
  type: 'application_denied',
  title: 'Application Update',
  message: 'Your application for The Lone Bellow at Basement East was not selected this time.',
  timestamp: '2023-10-18T16:45:00',
  read: false,
  actionUrl: '/dashboard',
  metadata: {
    openingId: '2',
    venueName: 'Basement East'
  }
}, {
  id: 'n4',
  type: 'show_reminder',
  title: 'Show Coming Up!',
  message: 'Your opening for Nation of Language is in 3 days. Load-in at 6 PM.',
  timestamp: '2023-10-17T09:00:00',
  read: true,
  actionUrl: '/opening/4',
  metadata: {
    openingId: '4',
    venueName: 'The Echo'
  }
}, {
  id: 'n5',
  type: 'new_opening',
  title: 'New Opening in Your Area',
  message: 'A new indie rock opening was posted in Austin, TX',
  timestamp: '2023-10-16T11:20:00',
  read: true,
  actionUrl: '/browse',
  metadata: {
    openingId: '8'
  }
}, {
  id: 'n6',
  type: 'new_application',
  title: 'New Application Received',
  message: 'Johnny Rotten applied to open for IDLES at 9:30 Club',
  timestamp: '2023-10-15T13:30:00',
  read: true,
  actionUrl: '/opening/3/applicants',
  metadata: {
    openingId: '3',
    artistName: 'Johnny Rotten',
    venueName: '9:30 Club'
  }
}];