export type CompletionStatus = 'completed' | 'no-show-artist' | 'no-show-promoter' | 'cancelled' | 'disputed';
export interface CompletionRecord {
  id: string;
  showId: string;
  artistId: string;
  promoterId: string;

  // Status
  status: CompletionStatus;

  // Verification
  artistConfirmed: boolean;
  promoterConfirmed: boolean;
  artistConfirmedAt?: string;
  promoterConfirmedAt?: string;

  // Details
  notes?: string;
  disputeReason?: string;

  // Timestamps
  showDate: string;
  recordedAt: string;
}
export interface CompletionStats {
  userId: string;
  userType: 'artist' | 'promoter';

  // Counts
  totalShows: number;
  completed: number;
  noShows: number;
  cancelled: number;
  disputed: number;

  // Rates
  completionRate: number; // Percentage
  noShowRate: number; // Percentage

  // Streak
  currentStreak: number; // Consecutive completed shows
  longestStreak: number;

  // Reliability score (0-100)
  reliabilityScore: number;

  // Last updated
  lastUpdated: string;
}
export const mockCompletionRecords: CompletionRecord[] = [{
  id: 'cr1',
  showId: 's1',
  artistId: 'u1',
  promoterId: 'u3',
  status: 'completed',
  artistConfirmed: true,
  promoterConfirmed: true,
  artistConfirmedAt: '2023-11-16T10:00:00Z',
  promoterConfirmedAt: '2023-11-16T11:30:00Z',
  showDate: '2023-11-15',
  recordedAt: '2023-11-16T11:30:00Z'
}, {
  id: 'cr2',
  showId: 's4',
  artistId: 'u4',
  promoterId: 'u2',
  status: 'completed',
  artistConfirmed: true,
  promoterConfirmed: true,
  artistConfirmedAt: '2023-11-21T09:00:00Z',
  promoterConfirmedAt: '2023-11-21T10:00:00Z',
  showDate: '2023-11-20',
  recordedAt: '2023-11-21T10:00:00Z'
}, {
  id: 'cr3',
  showId: 's5',
  artistId: 'u1',
  promoterId: 'u2',
  status: 'no-show-artist',
  artistConfirmed: false,
  promoterConfirmed: true,
  promoterConfirmedAt: '2023-10-16T10:00:00Z',
  notes: 'Artist did not show up, no communication',
  showDate: '2023-10-15',
  recordedAt: '2023-10-16T10:00:00Z'
}];
export const mockCompletionStats: CompletionStats[] = [{
  userId: 'u1',
  userType: 'artist',
  totalShows: 42,
  completed: 40,
  noShows: 1,
  cancelled: 1,
  disputed: 0,
  completionRate: 95.2,
  noShowRate: 2.4,
  currentStreak: 15,
  longestStreak: 20,
  reliabilityScore: 94,
  lastUpdated: '2023-11-20T10:00:00Z'
}, {
  userId: 'u2',
  userType: 'promoter',
  totalShows: 128,
  completed: 122,
  noShows: 2,
  cancelled: 3,
  disputed: 1,
  completionRate: 95.3,
  noShowRate: 1.6,
  currentStreak: 25,
  longestStreak: 35,
  reliabilityScore: 96,
  lastUpdated: '2023-11-20T10:00:00Z'
}, {
  userId: 'u3',
  userType: 'promoter',
  totalShows: 85,
  completed: 78,
  noShows: 3,
  cancelled: 4,
  disputed: 0,
  completionRate: 91.8,
  noShowRate: 3.5,
  currentStreak: 12,
  longestStreak: 18,
  reliabilityScore: 89,
  lastUpdated: '2023-11-20T10:00:00Z'
}, {
  userId: 'u4',
  userType: 'artist',
  totalShows: 18,
  completed: 17,
  noShows: 0,
  cancelled: 1,
  disputed: 0,
  completionRate: 94.4,
  noShowRate: 0,
  currentStreak: 8,
  longestStreak: 10,
  reliabilityScore: 92,
  lastUpdated: '2023-11-20T10:00:00Z'
}];
export function getCompletionStats(userId: string): CompletionStats | undefined {
  return mockCompletionStats.find(cs => cs.userId === userId);
}
export function getCompletionRecordsForUser(userId: string): CompletionRecord[] {
  return mockCompletionRecords.filter(cr => cr.artistId === userId || cr.promoterId === userId);
}
export function getReliabilityBadge(score: number): {
  label: string;
  color: string;
  icon: string;
} {
  if (score >= 95) {
    return {
      label: 'Highly Reliable',
      color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      icon: '⭐'
    };
  }
  if (score >= 85) {
    return {
      label: 'Reliable',
      color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      icon: '✓'
    };
  }
  if (score >= 70) {
    return {
      label: 'Moderately Reliable',
      color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      icon: '~'
    };
  }
  return {
    label: 'Unreliable',
    color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    icon: '!'
  };
}
export function needsCompletionConfirmation(showDate: string): boolean {
  const show = new Date(showDate);
  const now = new Date();
  const daysSinceShow = (now.getTime() - show.getTime()) / (1000 * 60 * 60 * 24);

  // Shows need confirmation within 7 days after completion
  return daysSinceShow > 0 && daysSinceShow <= 7;
}