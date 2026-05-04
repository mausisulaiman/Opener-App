export interface ResponseTimeRecord {
  id: string;
  userId: string;

  // Message response times (in hours)
  messageResponseTimes: number[];
  averageMessageResponseTime: number;

  // Application response times (in hours)
  applicationResponseTimes: number[];
  averageApplicationResponseTime: number;

  // Overall stats
  totalResponses: number;
  fastResponses: number; // Responded within 24 hours
  slowResponses: number; // Took more than 72 hours

  // Response rate
  responseRate: number; // Percentage of messages/applications responded to

  // Badges
  badges: ResponseBadge[];

  // Last updated
  lastUpdated: string;
}
export type ResponseBadge = 'lightning-fast' // < 1 hour average
| 'very-responsive' // < 6 hours average
| 'responsive' // < 24 hours average
| 'slow'; // > 72 hours average

export const mockResponseTimes: ResponseTimeRecord[] = [{
  id: 'rt1',
  userId: 'u1',
  messageResponseTimes: [2, 4, 1, 3, 5, 2, 1, 4, 3, 2],
  averageMessageResponseTime: 2.7,
  applicationResponseTimes: [12, 8, 15, 10, 6],
  averageApplicationResponseTime: 10.2,
  totalResponses: 15,
  fastResponses: 13,
  slowResponses: 0,
  responseRate: 95,
  badges: ['very-responsive'],
  lastUpdated: '2023-11-20T10:00:00Z'
}, {
  id: 'rt2',
  userId: 'u2',
  messageResponseTimes: [0.5, 1, 0.8, 1.2, 0.6, 0.9, 1.1, 0.7],
  averageMessageResponseTime: 0.85,
  applicationResponseTimes: [4, 2, 3, 5, 2],
  averageApplicationResponseTime: 3.2,
  totalResponses: 13,
  fastResponses: 13,
  slowResponses: 0,
  responseRate: 98,
  badges: ['lightning-fast'],
  lastUpdated: '2023-11-20T10:00:00Z'
}, {
  id: 'rt3',
  userId: 'u3',
  messageResponseTimes: [24, 36, 18, 48, 12, 72, 24],
  averageMessageResponseTime: 33.4,
  applicationResponseTimes: [48, 36, 24, 60],
  averageApplicationResponseTime: 42,
  totalResponses: 11,
  fastResponses: 4,
  slowResponses: 4,
  responseRate: 75,
  badges: ['responsive'],
  lastUpdated: '2023-11-20T10:00:00Z'
}, {
  id: 'rt4',
  userId: 'u4',
  messageResponseTimes: [6, 8, 4, 12, 5, 7, 9],
  averageMessageResponseTime: 7.3,
  applicationResponseTimes: [18, 12, 24, 15],
  averageApplicationResponseTime: 17.25,
  totalResponses: 11,
  fastResponses: 9,
  slowResponses: 0,
  responseRate: 88,
  badges: ['very-responsive'],
  lastUpdated: '2023-11-20T10:00:00Z'
}];
export function getResponseTimeForUser(userId: string): ResponseTimeRecord | undefined {
  return mockResponseTimes.find(rt => rt.userId === userId);
}
export function getResponseBadge(averageHours: number): ResponseBadge | null {
  if (averageHours < 1) return 'lightning-fast';
  if (averageHours < 6) return 'very-responsive';
  if (averageHours < 24) return 'responsive';
  if (averageHours > 72) return 'slow';
  return null;
}
export function getResponseBadgeLabel(badge: ResponseBadge): string {
  const labels: Record<ResponseBadge, string> = {
    'lightning-fast': 'Lightning Fast',
    'very-responsive': 'Very Responsive',
    responsive: 'Responsive',
    slow: 'Slow Response'
  };
  return labels[badge];
}
export function getResponseBadgeColor(badge: ResponseBadge): string {
  const colors: Record<ResponseBadge, string> = {
    'lightning-fast': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    'very-responsive': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    responsive: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    slow: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };
  return colors[badge];
}
export function formatResponseTime(hours: number): string {
  if (hours < 1) {
    return `${Math.round(hours * 60)} minutes`;
  }
  if (hours < 24) {
    return `${Math.round(hours)} hours`;
  }
  const days = Math.round(hours / 24);
  return `${days} ${days === 1 ? 'day' : 'days'}`;
}