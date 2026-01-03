export interface Endorsement {
  id: string;
  artistId: string;

  // Endorser details
  endorserId: string;
  endorserName: string;
  endorserTitle: string;
  endorserAvatar?: string;
  endorserType: 'promoter' | 'venue-owner' | 'artist' | 'manager' | 'agent';

  // Verification
  verified: boolean;
  verifiedAt?: string;

  // Endorsement content
  skills: string[];
  message?: string;

  // Context
  relationshipType: 'worked-together' | 'booked' | 'toured-together' | 'professional';
  showsWorkedTogether?: number;

  // Visibility
  visible: boolean;
  featured: boolean;

  // Metadata
  endorsedAt: string;
}
export interface EndorsementRequest {
  id: string;
  fromArtistId: string;
  toUserId: string;

  // Request details
  message: string;
  suggestedSkills?: string[];

  // Context
  relationshipContext: string;

  // Status
  status: 'pending' | 'accepted' | 'declined' | 'expired';

  // Timestamps
  requestedAt: string;
  respondedAt?: string;
  expiresAt: string;
}
export interface EndorsementSkill {
  id: string;
  name: string;
  category: 'performance' | 'professionalism' | 'technical' | 'business';
  description: string;
  icon: string;
}
export const mockEndorsementSkills: EndorsementSkill[] = [
// Performance skills
{
  id: 'es1',
  name: 'Stage Presence',
  category: 'performance',
  description: 'Commands the stage and engages the audience',
  icon: '🎤'
}, {
  id: 'es2',
  name: 'Crowd Engagement',
  category: 'performance',
  description: 'Connects with and energizes the audience',
  icon: '🙌'
}, {
  id: 'es3',
  name: 'Musical Talent',
  category: 'performance',
  description: 'Exceptional musical ability and skill',
  icon: '🎸'
}, {
  id: 'es4',
  name: 'Showmanship',
  category: 'performance',
  description: 'Creates memorable and entertaining performances',
  icon: '⭐'
},
// Professionalism skills
{
  id: 'es5',
  name: 'Reliability',
  category: 'professionalism',
  description: 'Always shows up on time and prepared',
  icon: '✅'
}, {
  id: 'es6',
  name: 'Communication',
  category: 'professionalism',
  description: 'Responsive and clear in all communications',
  icon: '💬'
}, {
  id: 'es7',
  name: 'Professionalism',
  category: 'professionalism',
  description: 'Conducts business in a professional manner',
  icon: '👔'
}, {
  id: 'es8',
  name: 'Easy to Work With',
  category: 'professionalism',
  description: 'Flexible, cooperative, and pleasant',
  icon: '🤝'
},
// Technical skills
{
  id: 'es9',
  name: 'Sound Quality',
  category: 'technical',
  description: 'Delivers excellent audio quality',
  icon: '🔊'
}, {
  id: 'es10',
  name: 'Equipment Knowledge',
  category: 'technical',
  description: 'Understands and manages technical requirements',
  icon: '🎛️'
}, {
  id: 'es11',
  name: 'Load-In Efficiency',
  category: 'technical',
  description: 'Quick and organized setup/teardown',
  icon: '📦'
},
// Business skills
{
  id: 'es12',
  name: 'Draw Power',
  category: 'business',
  description: 'Consistently brings a strong audience',
  icon: '👥'
}, {
  id: 'es13',
  name: 'Marketing',
  category: 'business',
  description: 'Effectively promotes shows and builds audience',
  icon: '📱'
}, {
  id: 'es14',
  name: 'Repeat Booking',
  category: 'business',
  description: 'Worth booking again and again',
  icon: '🔄'
}];
export const mockEndorsements: Endorsement[] = [{
  id: 'end1',
  artistId: 'u1',
  endorserId: 'u2',
  endorserName: 'Sarah Jenkins',
  endorserTitle: 'Venue Owner & Promoter at The Velvet Lounge',
  endorserAvatar: 'https://i.pravatar.cc/150?img=5',
  endorserType: 'promoter',
  verified: true,
  verifiedAt: '2023-11-20T10:00:00Z',
  skills: ['Stage Presence', 'Crowd Engagement', 'Reliability', 'Communication', 'Draw Power', 'Repeat Booking'],
  message: "One of the most professional and talented acts I've worked with. They consistently deliver amazing shows and are a pleasure to work with. Highly recommended!",
  relationshipType: 'booked',
  showsWorkedTogether: 8,
  visible: true,
  featured: true,
  endorsedAt: '2023-11-20T10:00:00Z'
}, {
  id: 'end2',
  artistId: 'u1',
  endorserId: 'u9',
  endorserName: 'Alex Thompson',
  endorserTitle: 'Booking Manager at Deep Ellum Art Company',
  endorserAvatar: 'https://i.pravatar.cc/150?img=15',
  endorserType: 'promoter',
  verified: true,
  verifiedAt: '2023-11-18T14:00:00Z',
  skills: ['Professionalism', 'Communication', 'Musical Talent', 'Easy to Work With', 'Sound Quality'],
  message: 'Excellent band with a strong following. Always professional and deliver quality performances.',
  relationshipType: 'booked',
  showsWorkedTogether: 3,
  visible: true,
  featured: false,
  endorsedAt: '2023-11-18T14:00:00Z'
}, {
  id: 'end3',
  artistId: 'u1',
  endorserId: 'u4',
  endorserName: 'The Midnight Riders',
  endorserTitle: 'Rock Band',
  endorserAvatar: 'https://i.pravatar.cc/150?img=8',
  endorserType: 'artist',
  verified: true,
  verifiedAt: '2023-10-15T12:00:00Z',
  skills: ['Stage Presence', 'Showmanship', 'Easy to Work With', 'Marketing'],
  message: 'Great band to share a bill with. Professional, talented, and their fans are awesome.',
  relationshipType: 'toured-together',
  visible: true,
  featured: false,
  endorsedAt: '2023-10-15T12:00:00Z'
}];
export const mockEndorsementRequests: EndorsementRequest[] = [{
  id: 'er1',
  fromArtistId: 'u1',
  toUserId: 'u3',
  message: "Hi Mike! We've really enjoyed working with you at Red River Music Hall. Would you be willing to endorse us on Opener? It would really help us book more shows.",
  suggestedSkills: ['Reliability', 'Stage Presence', 'Communication'],
  relationshipContext: 'Played 4 shows together at Red River Music Hall',
  status: 'pending',
  requestedAt: '2023-11-22T10:00:00Z',
  expiresAt: '2023-12-22T10:00:00Z'
}];
export function getEndorsements(artistId: string): Endorsement[] {
  return mockEndorsements.filter(e => e.artistId === artistId);
}
export function getVerifiedEndorsements(artistId: string): Endorsement[] {
  return mockEndorsements.filter(e => e.artistId === artistId && e.verified);
}
export function getFeaturedEndorsements(artistId: string): Endorsement[] {
  return mockEndorsements.filter(e => e.artistId === artistId && e.featured);
}
export function getEndorsementsBySkill(artistId: string): Record<string, number> {
  const endorsements = getEndorsements(artistId);
  const skillCounts: Record<string, number> = {};
  endorsements.forEach(endorsement => {
    endorsement.skills.forEach(skill => {
      skillCounts[skill] = (skillCounts[skill] || 0) + 1;
    });
  });
  return skillCounts;
}
export function getTopSkills(artistId: string, limit: number = 5): Array<{
  skill: string;
  count: number;
  percentage: number;
}> {
  const skillCounts = getEndorsementsBySkill(artistId);
  const totalEndorsements = getEndorsements(artistId).length;
  return Object.entries(skillCounts).map(([skill, count]) => ({
    skill,
    count,
    percentage: Math.round(count / totalEndorsements * 100)
  })).sort((a, b) => b.count - a.count).slice(0, limit);
}
export function getEndorsementRequests(artistId: string): {
  sent: EndorsementRequest[];
  received: EndorsementRequest[];
} {
  return {
    sent: mockEndorsementRequests.filter(er => er.fromArtistId === artistId),
    received: mockEndorsementRequests.filter(er => er.toUserId === artistId)
  };
}
export function calculateEndorsementScore(endorsements: Endorsement[]): number {
  const verifiedCount = endorsements.filter(e => e.verified).length;
  const totalSkills = endorsements.reduce((sum, e) => sum + e.skills.length, 0);
  const promoterEndorsements = endorsements.filter(e => e.endorserType === 'promoter' || e.endorserType === 'venue-owner').length;

  // Score based on quantity, verification, skills, and promoter endorsements
  const score = Math.min(100, endorsements.length * 8 + verifiedCount * 12 + totalSkills * 2 + promoterEndorsements * 15);
  return Math.round(score);
}
export function getEndorsementSkills(): EndorsementSkill[] {
  return mockEndorsementSkills;
}
export function getSkillsByCategory(category: EndorsementSkill['category']): EndorsementSkill[] {
  return mockEndorsementSkills.filter(skill => skill.category === category);
}