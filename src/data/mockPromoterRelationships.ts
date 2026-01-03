export interface PromoterRelationship {
  id: string;
  artistId: string;
  promoterId: string;

  // Promoter details
  promoterName: string;
  promoterAvatar?: string;
  venues: string[];

  // Relationship metrics
  relationshipScore: number; // 0-100
  trustLevel: 'new' | 'developing' | 'established' | 'strong';

  // History
  totalShows: number;
  successfulShows: number;
  cancelledShows: number;
  disputedShows: number;

  // Performance
  averageAttendance: number;
  averagePayout: number;
  paymentReliability: number; // 0-100
  communicationQuality: number; // 0-100

  // Timing
  averageResponseTime: number; // hours
  averageBookingLeadTime: number; // days

  // Experience
  firstShow: string;
  lastShow: string;

  // Strengths & concerns
  strengths: string[];
  concerns: string[];

  // Recommendation
  recommendationLevel: 'highly-recommended' | 'recommended' | 'neutral' | 'caution';

  // Notes
  notes?: string;
}
export interface PromoterInteraction {
  id: string;
  artistId: string;
  promoterId: string;
  type: 'message' | 'booking' | 'payment' | 'review' | 'dispute';

  // Interaction details
  date: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  description: string;

  // Impact on relationship
  impactOnScore: number; // -10 to +10
}
export const mockPromoterRelationships: PromoterRelationship[] = [{
  id: 'pr1',
  artistId: 'u1',
  promoterId: 'u2',
  promoterName: 'Sarah Jenkins',
  promoterAvatar: 'https://i.pravatar.cc/150?img=5',
  venues: ['The Velvet Lounge', 'Mohawk Austin'],
  relationshipScore: 94,
  trustLevel: 'strong',
  totalShows: 8,
  successfulShows: 8,
  cancelledShows: 0,
  disputedShows: 0,
  averageAttendance: 285,
  averagePayout: 525,
  paymentReliability: 100,
  communicationQuality: 95,
  averageResponseTime: 4,
  averageBookingLeadTime: 45,
  firstShow: '2023-03-15',
  lastShow: '2023-11-15',
  strengths: ['Always pays on time', 'Excellent communication', 'Promotes shows well on social media', 'Provides good hospitality (green room, meals)', 'Flexible with scheduling changes', 'Books return shows without hesitation'],
  concerns: [],
  recommendationLevel: 'highly-recommended',
  notes: 'Sarah is fantastic to work with. She really cares about the artists and the shows. Always professional and supportive.'
}, {
  id: 'pr2',
  artistId: 'u1',
  promoterId: 'u3',
  promoterName: 'Mike Rodriguez',
  promoterAvatar: 'https://i.pravatar.cc/150?img=12',
  venues: ['Red River Music Hall'],
  relationshipScore: 78,
  trustLevel: 'established',
  totalShows: 4,
  successfulShows: 3,
  cancelledShows: 1,
  disputedShows: 0,
  averageAttendance: 220,
  averagePayout: 450,
  paymentReliability: 85,
  communicationQuality: 72,
  averageResponseTime: 18,
  averageBookingLeadTime: 60,
  firstShow: '2023-05-20',
  lastShow: '2023-10-12',
  strengths: ['Good venue with quality sound system', 'Fair guarantee offers', 'Established in the scene'],
  concerns: ['Slow to respond to messages', 'One show cancelled with short notice', 'Payment sometimes delayed by a week', 'Limited promotion effort'],
  recommendationLevel: 'recommended',
  notes: 'Solid promoter but communication could be better. Make sure to follow up on payments.'
}, {
  id: 'pr3',
  artistId: 'u1',
  promoterId: 'u9',
  promoterName: 'Alex Thompson',
  promoterAvatar: 'https://i.pravatar.cc/150?img=15',
  venues: ['Deep Ellum Art Company'],
  relationshipScore: 88,
  trustLevel: 'established',
  totalShows: 3,
  successfulShows: 3,
  cancelledShows: 0,
  disputedShows: 0,
  averageAttendance: 310,
  averagePayout: 600,
  paymentReliability: 100,
  communicationQuality: 88,
  averageResponseTime: 8,
  averageBookingLeadTime: 52,
  firstShow: '2023-07-08',
  lastShow: '2023-11-20',
  strengths: ['Professional operation', 'Great venue with loyal audience', 'Pays immediately after show', 'Good at cross-promotion with other venues', 'Provides detailed show reports'],
  concerns: ['Books far in advance - need to plan ahead', 'Strict load-in times'],
  recommendationLevel: 'highly-recommended',
  notes: 'Very professional. Alex runs a tight ship and the shows are always well-organized.'
}];
export const mockPromoterInteractions: PromoterInteraction[] = [{
  id: 'pi1',
  artistId: 'u1',
  promoterId: 'u2',
  type: 'booking',
  date: '2023-11-15',
  sentiment: 'positive',
  description: 'Successful sold-out show at The Velvet Lounge',
  impactOnScore: 5
}, {
  id: 'pi2',
  artistId: 'u1',
  promoterId: 'u2',
  type: 'payment',
  date: '2023-11-16',
  sentiment: 'positive',
  description: 'Paid guarantee plus bonus for selling out',
  impactOnScore: 3
}, {
  id: 'pi3',
  artistId: 'u1',
  promoterId: 'u3',
  type: 'booking',
  date: '2023-09-05',
  sentiment: 'negative',
  description: 'Show cancelled with 2 weeks notice due to venue conflict',
  impactOnScore: -8
}, {
  id: 'pi4',
  artistId: 'u1',
  promoterId: 'u3',
  type: 'message',
  date: '2023-10-01',
  sentiment: 'neutral',
  description: 'Slow response to booking inquiry (took 5 days)',
  impactOnScore: -2
}];
export function getPromoterRelationships(artistId: string): PromoterRelationship[] {
  return mockPromoterRelationships.filter(pr => pr.artistId === artistId);
}
export function getPromoterRelationship(artistId: string, promoterId: string): PromoterRelationship | undefined {
  return mockPromoterRelationships.find(pr => pr.artistId === artistId && pr.promoterId === promoterId);
}
export function getTopPromoters(artistId: string, limit: number = 5): PromoterRelationship[] {
  return mockPromoterRelationships.filter(pr => pr.artistId === artistId).sort((a, b) => b.relationshipScore - a.score).slice(0, limit);
}
export function getPromoterInteractions(artistId: string, promoterId: string): PromoterInteraction[] {
  return mockPromoterInteractions.filter(pi => pi.artistId === artistId && pi.promoterId === promoterId);
}
export function calculateRelationshipScore(totalShows: number, successfulShows: number, paymentReliability: number, communicationQuality: number, averageResponseTime: number): number {
  // Success rate (40% weight)
  const successRate = totalShows > 0 ? successfulShows / totalShows * 100 : 0;
  const successScore = successRate * 0.4;

  // Payment reliability (30% weight)
  const paymentScore = paymentReliability * 0.3;

  // Communication (20% weight)
  const commScore = communicationQuality * 0.2;

  // Response time (10% weight)
  const responseScore = Math.max(0, 100 - averageResponseTime * 2) * 0.1;
  return Math.round(successScore + paymentScore + commScore + responseScore);
}
export function getRelationshipInsights(relationship: PromoterRelationship): {
  summary: string;
  nextSteps: string[];
  warnings: string[];
} {
  const insights = {
    summary: '',
    nextSteps: [] as string[],
    warnings: [] as string[]
  };
  if (relationship.relationshipScore >= 90) {
    insights.summary = `Excellent relationship with ${relationship.promoterName}. They're a reliable partner for your shows.`;
    insights.nextSteps = ['Consider booking multiple shows in advance', 'Ask about opening for bigger acts they book', 'Request referrals to other promoters they know'];
  } else if (relationship.relationshipScore >= 75) {
    insights.summary = `Good working relationship with ${relationship.promoterName}. Generally reliable with some minor issues.`;
    insights.nextSteps = ['Continue building the relationship', 'Address any communication concerns directly', 'Book shows 6-8 weeks in advance'];
  } else if (relationship.relationshipScore >= 60) {
    insights.summary = `Developing relationship with ${relationship.promoterName}. Proceed with caution.`;
    insights.nextSteps = ['Get all agreements in writing', 'Confirm payment terms before show', 'Have backup plans for potential issues'];
    insights.warnings = relationship.concerns;
  } else {
    insights.summary = `Challenging relationship with ${relationship.promoterName}. Consider alternatives.`;
    insights.warnings = [...relationship.concerns, 'Low relationship score indicates recurring issues', 'Consider working with other promoters in this market'];
  }
  return insights;
}