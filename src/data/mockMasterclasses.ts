export interface Masterclass {
  id: string;
  title: string;
  instructor: string;
  instructorBio: string;
  category: 'booking' | 'performance' | 'business' | 'marketing' | 'technical';
  description: string;
  duration: number; // minutes
  level: 'beginner' | 'intermediate' | 'advanced';
  enrolledCount: number;
  maxEnrollment?: number;
  rating: number;
  reviewCount: number;
  thumbnail?: string;
  topics: string[];
  requiredTier: 'silver' | 'gold' | 'platinum'; // Minimum tier required
}
export interface MasterclassEnrollment {
  id: string;
  masterclassId: string;
  userId: string;
  enrolledAt: string;
  progress: number; // 0-100
  completed: boolean;
  completedAt?: string;
}
export const mockMasterclasses: Masterclass[] = [{
  id: 'mc1',
  title: 'Booking Strategy 101: From Local to Regional',
  instructor: 'Sarah Chen',
  instructorBio: '8 years touring nationally, 200+ shows',
  category: 'booking',
  description: 'Learn how to strategically book shows that build your fanbase and grow your career. Covers venue research, email templates, follow-ups, and building relationships.',
  duration: 45,
  level: 'beginner',
  enrolledCount: 234,
  rating: 4.8,
  reviewCount: 45,
  topics: ['Venue Research', 'Email Templates', 'Follow-up Strategy', 'Building Relationships'],
  requiredTier: 'silver'
}, {
  id: 'mc2',
  title: 'Stage Presence Masterclass',
  instructor: 'Marcus Johnson',
  instructorBio: 'Electronic music performer, 50k+ followers',
  category: 'performance',
  description: 'Transform your live show from good to unforgettable. Learn crowd engagement techniques, movement, energy management, and creating memorable moments.',
  duration: 60,
  level: 'intermediate',
  enrolledCount: 189,
  rating: 4.9,
  reviewCount: 38,
  topics: ['Crowd Engagement', 'Stage Movement', 'Energy Management', 'Creating Moments'],
  requiredTier: 'silver'
}, {
  id: 'mc3',
  title: 'Contract Negotiation for Musicians',
  instructor: 'Alex Rivera',
  instructorBio: '10+ years touring, contract negotiation expert',
  category: 'business',
  description: 'Understand your contracts and negotiate better deals. Covers guarantees, door splits, riders, cancellation policies, and red flags to watch for.',
  duration: 75,
  level: 'advanced',
  enrolledCount: 156,
  rating: 5.0,
  reviewCount: 42,
  topics: ['Understanding Contracts', 'Negotiation Tactics', 'Guarantee vs Door Split', 'Red Flags'],
  requiredTier: 'gold'
}, {
  id: 'mc4',
  title: 'Social Media Marketing for Touring Artists',
  instructor: 'Jamie Lee',
  instructorBio: 'Digital marketing specialist for musicians',
  category: 'marketing',
  description: 'Build your online presence and drive ticket sales. Learn content strategy, platform-specific tactics, and how to convert followers into fans.',
  duration: 50,
  level: 'beginner',
  enrolledCount: 312,
  rating: 4.7,
  reviewCount: 67,
  topics: ['Content Strategy', 'Platform Tactics', 'Driving Ticket Sales', 'Analytics'],
  requiredTier: 'silver'
}, {
  id: 'mc5',
  title: 'Advanced Tour Routing & Logistics',
  instructor: 'David Park',
  instructorBio: 'Tour manager for national acts',
  category: 'business',
  description: 'Master the logistics of efficient touring. Route optimization, budgeting, travel planning, and avoiding common pitfalls.',
  duration: 90,
  level: 'advanced',
  enrolledCount: 98,
  rating: 4.9,
  reviewCount: 28,
  topics: ['Route Optimization', 'Budget Management', 'Travel Planning', 'Problem Solving'],
  requiredTier: 'gold'
}];
export const mockEnrollments: MasterclassEnrollment[] = [{
  id: 'enr1',
  masterclassId: 'mc1',
  userId: 'u1',
  enrolledAt: '2023-11-01T10:00:00Z',
  progress: 75,
  completed: false
}];
export function getMasterclassesByTier(tier: 'bronze' | 'silver' | 'gold' | 'platinum'): Masterclass[] {
  const tierOrder = ['bronze', 'silver', 'gold', 'platinum'];
  const userTierIndex = tierOrder.indexOf(tier);
  return mockMasterclasses.filter(mc => {
    const requiredTierIndex = tierOrder.indexOf(mc.requiredTier);
    return userTierIndex >= requiredTierIndex;
  });
}
export function getMasterclassLimit(tier: 'bronze' | 'silver' | 'gold' | 'platinum'): number {
  const limits = {
    bronze: 0,
    silver: 3,
    gold: 10,
    platinum: -1 // unlimited
  };
  return limits[tier];
}