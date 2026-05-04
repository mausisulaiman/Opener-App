export type ReminderType = 'show_upcoming' | 'load_in' | 'soundcheck' | 'payment_due' | 'contract_signing' | 'tech_rider_needed' | 'guest_list_deadline' | 'day_of_show';
export type ReminderStatus = 'pending' | 'sent' | 'dismissed' | 'snoozed';
export interface Reminder {
  id: string;
  showId: string;
  userId: string;
  type: ReminderType;
  status: ReminderStatus;

  // Timing
  scheduledFor: string;
  sentAt?: string;
  dismissedAt?: string;
  snoozedUntil?: string;

  // Content
  title: string;
  message: string;
  actionUrl?: string;
  actionLabel?: string;

  // Metadata
  priority: 'low' | 'medium' | 'high';
  isAutomated: boolean;
}
export const reminderTemplates: Record<ReminderType, {
  title: string;
  message: (details: any) => string;
  daysBefore?: number;
  priority: 'low' | 'medium' | 'high';
}> = {
  show_upcoming: {
    title: 'Show Coming Up',
    message: details => `Your show at ${details.venue} is in ${details.daysAway} days. Make sure you're prepared!`,
    daysBefore: 7,
    priority: 'medium'
  },
  load_in: {
    title: 'Load-In Reminder',
    message: details => `Load-in for ${details.venue} is at ${details.loadInTime}. Don't forget your gear!`,
    priority: 'high'
  },
  soundcheck: {
    title: 'Soundcheck Time',
    message: details => `Soundcheck at ${details.venue} starts at ${details.soundCheckTime}.`,
    priority: 'high'
  },
  payment_due: {
    title: 'Payment Due',
    message: details => `Payment of $${details.amount} is due for your show at ${details.venue}.`,
    daysBefore: 3,
    priority: 'high'
  },
  contract_signing: {
    title: 'Contract Needs Signature',
    message: details => `Please sign the contract for your show at ${details.venue} on ${details.date}.`,
    daysBefore: 5,
    priority: 'high'
  },
  tech_rider_needed: {
    title: 'Tech Rider Required',
    message: details => `Please submit your tech rider for ${details.venue} by ${details.deadline}.`,
    daysBefore: 10,
    priority: 'medium'
  },
  guest_list_deadline: {
    title: 'Guest List Deadline',
    message: details => `Submit your guest list for ${details.venue} by ${details.deadline}.`,
    daysBefore: 3,
    priority: 'medium'
  },
  day_of_show: {
    title: 'Show Day!',
    message: details => `Today's the day! Your show at ${details.venue} starts at ${details.setTime}. Break a leg!`,
    priority: 'high'
  }
};
export const mockReminders: Reminder[] = [{
  id: 'rem1',
  showId: 's3',
  userId: 'u1',
  type: 'show_upcoming',
  status: 'pending',
  scheduledFor: '2023-11-18T09:00:00Z',
  title: 'Show Coming Up',
  message: "Your show at Empty Bottle is in 7 days. Make sure you're prepared!",
  actionUrl: '/show/s3',
  actionLabel: 'View Show Details',
  priority: 'medium',
  isAutomated: true
}, {
  id: 'rem2',
  showId: 's3',
  userId: 'u1',
  type: 'contract_signing',
  status: 'pending',
  scheduledFor: '2023-11-19T10:00:00Z',
  title: 'Contract Needs Signature',
  message: 'Please sign the contract for your show at Empty Bottle on November 25th.',
  actionUrl: '/show/s3',
  actionLabel: 'Sign Contract',
  priority: 'high',
  isAutomated: true
}, {
  id: 'rem3',
  showId: 's2',
  userId: 'u1',
  type: 'day_of_show',
  status: 'sent',
  scheduledFor: '2023-12-01T08:00:00Z',
  sentAt: '2023-12-01T08:00:00Z',
  title: 'Show Day!',
  message: "Today's the day! Your show at 9:30 Club starts at 20:00. Break a leg!",
  actionUrl: '/show/s2/logistics',
  actionLabel: 'View Show Day Info',
  priority: 'high',
  isAutomated: true
}, {
  id: 'rem4',
  showId: 's2',
  userId: 'u1',
  type: 'load_in',
  status: 'sent',
  scheduledFor: '2023-12-01T16:00:00Z',
  sentAt: '2023-12-01T16:00:00Z',
  title: 'Load-In Reminder',
  message: "Load-in for 9:30 Club is at 17:00. Don't forget your gear!",
  priority: 'high',
  isAutomated: true
}];
export function getRemindersForUser(userId: string): Reminder[] {
  return mockReminders.filter(r => r.userId === userId);
}
export function getPendingReminders(userId: string): Reminder[] {
  return mockReminders.filter(r => r.userId === userId && r.status === 'pending');
}
export function getRemindersForShow(showId: string): Reminder[] {
  return mockReminders.filter(r => r.showId === showId);
}