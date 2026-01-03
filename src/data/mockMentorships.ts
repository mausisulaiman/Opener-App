export interface Mentor {
  id: string;
  userId: string;
  name: string;
  bandName?: string;
  genre: string[];
  experience: string; // e.g., "5+ years touring"
  expertise: string[]; // e.g., ["Booking", "Stage Presence", "Marketing"]
  bio: string;
  availability: 'available' | 'limited' | 'unavailable';
  menteeCount: number;
  maxMentees: number;
  rating: number;
  reviewCount: number;
  profileImage?: string;
}
export interface MentorshipRequest {
  id: string;
  mentorId: string;
  menteeId: string;
  menteeName: string;
  status: 'pending' | 'accepted' | 'declined' | 'active' | 'completed';
  message: string;
  requestedAt: string;
  respondedAt?: string;
}
export interface MentorshipSession {
  id: string;
  mentorshipId: string;
  mentorId: string;
  menteeId: string;
  topic: string;
  scheduledAt: string;
  duration: number; // minutes
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}
export const mockMentors: Mentor[] = [{
  id: 'mentor1',
  userId: 'u5',
  name: 'Sarah Chen',
  bandName: 'The Midnight Riders',
  genre: ['Rock', 'Indie'],
  experience: '8 years touring nationally',
  expertise: ['Booking Strategy', 'Tour Planning', 'Venue Relationships'],
  bio: 'Played 200+ shows across the US. Specialized in helping indie bands break into mid-size venues.',
  availability: 'available',
  menteeCount: 3,
  maxMentees: 5,
  rating: 4.9,
  reviewCount: 12
}, {
  id: 'mentor2',
  userId: 'u6',
  name: 'Marcus Johnson',
  bandName: 'Electric Dreams',
  genre: ['Electronic', 'Synthpop'],
  experience: '6 years in electronic music scene',
  expertise: ['Stage Presence', 'Live Production', 'Social Media Marketing'],
  bio: 'Built a following from 0 to 50k through strategic touring and social media. Happy to share what worked.',
  availability: 'limited',
  menteeCount: 4,
  maxMentees: 5,
  rating: 4.8,
  reviewCount: 8
}, {
  id: 'mentor3',
  userId: 'u7',
  name: 'Alex Rivera',
  genre: ['Folk', 'Americana'],
  experience: '10+ years as touring musician',
  expertise: ['Contract Negotiation', 'Financial Planning', 'Sustainable Touring'],
  bio: 'Transitioned from side hustle to full-time musician. Focused on helping artists build sustainable careers.',
  availability: 'available',
  menteeCount: 2,
  maxMentees: 4,
  rating: 5.0,
  reviewCount: 15
}];
export const mockMentorshipRequests: MentorshipRequest[] = [{
  id: 'req1',
  mentorId: 'mentor1',
  menteeId: 'u1',
  menteeName: 'Arctic Monkeys Cover Band',
  status: 'active',
  message: 'Would love to learn about breaking into larger venues.',
  requestedAt: '2023-11-01T10:00:00Z',
  respondedAt: '2023-11-01T14:00:00Z'
}];
export function getAvailableMentors(): Mentor[] {
  return mockMentors.filter(m => m.availability !== 'unavailable' && m.menteeCount < m.maxMentees);
}
export function getMentorsByGenre(genre: string): Mentor[] {
  return mockMentors.filter(m => m.genre.includes(genre));
}