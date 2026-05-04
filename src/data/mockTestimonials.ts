export interface VideoTestimonial {
  id: string;
  artistId: string;

  // Promoter/venue details
  promoterId: string;
  promoterName: string;
  promoterTitle: string;
  promoterAvatar?: string;
  venueName: string;
  verified: boolean;

  // Video details
  videoUrl: string;
  thumbnailUrl: string;
  duration: number; // seconds

  // Testimonial content
  quote: string;
  fullTranscript?: string;

  // Context
  showsWorkedTogether: number;
  relationshipDuration: string; // e.g., "2 years"

  // Highlights
  highlights: string[]; // Key points from testimonial

  // Metadata
  recordedAt: string;
  approvedAt: string;
  featured: boolean;
  viewCount: number;
}
export interface TestimonialRequest {
  id: string;
  fromArtistId: string;
  toPromoterId: string;

  // Request details
  message: string;
  suggestedQuestions?: string[];

  // Status
  status: 'pending' | 'accepted' | 'declined' | 'completed';

  // Timestamps
  requestedAt: string;
  respondedAt?: string;
  completedAt?: string;
}
export const mockVideoTestimonials: VideoTestimonial[] = [{
  id: 'vt1',
  artistId: 'u1',
  promoterId: 'u2',
  promoterName: 'Sarah Jenkins',
  promoterTitle: 'Venue Owner & Promoter',
  promoterAvatar: 'https://i.pravatar.cc/150?img=5',
  venueName: 'The Velvet Lounge',
  verified: true,
  videoUrl: 'https://example.com/testimonial1.mp4',
  thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800',
  duration: 45,
  quote: "This band consistently delivers incredible performances. They're professional, reliable, and always draw a great crowd.",
  fullTranscript: "I've been booking shows for over 15 years, and this band is one of the best I've worked with. They're incredibly professional - always on time, great communication, and they treat our venue and staff with respect. But what really sets them apart is their live performance. The energy they bring is electric, and their fans are engaged and respectful. We've had them back 8 times now, and every show has been a success. They consistently draw 280+ people, which is impressive for our 300-capacity room. I highly recommend them to any promoter looking for a reliable, talented act.",
  showsWorkedTogether: 8,
  relationshipDuration: '2 years',
  highlights: ['Professional and reliable', 'Consistently draws 280+ attendees', 'Great crowd engagement', 'Booked 8 times over 2 years'],
  recordedAt: '2023-11-20T14:00:00Z',
  approvedAt: '2023-11-21T10:00:00Z',
  featured: true,
  viewCount: 342
}, {
  id: 'vt2',
  artistId: 'u1',
  promoterId: 'u9',
  promoterName: 'Alex Thompson',
  promoterTitle: 'Booking Manager',
  promoterAvatar: 'https://i.pravatar.cc/150?img=15',
  venueName: 'Deep Ellum Art Company',
  verified: true,
  videoUrl: 'https://example.com/testimonial2.mp4',
  thumbnailUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
  duration: 38,
  quote: 'One of the most professional acts we work with. Their shows are always well-attended and the audience loves them.',
  fullTranscript: "We book a lot of bands at Deep Ellum, and this group stands out for their professionalism and talent. They have a strong following in Dallas, and their shows consistently perform well. What I appreciate most is their communication - they respond quickly, provide all materials on time, and are flexible when we need to make adjustments. Their live show is tight, energetic, and engaging. We've had them three times now and will definitely book them again.",
  showsWorkedTogether: 3,
  relationshipDuration: '1 year',
  highlights: ['Excellent communication', 'Strong Dallas following', 'Tight, energetic live show', 'Flexible and easy to work with'],
  recordedAt: '2023-11-18T16:30:00Z',
  approvedAt: '2023-11-19T09:00:00Z',
  featured: false,
  viewCount: 156
}];
export const mockTestimonialRequests: TestimonialRequest[] = [{
  id: 'tr1',
  fromArtistId: 'u1',
  toPromoterId: 'u3',
  message: "Hi Mike! We've really enjoyed working with you at Red River Music Hall. Would you be willing to record a short video testimonial about our shows together? It would really help us book more venues.",
  suggestedQuestions: ['How would you describe our live performance?', 'What has your experience been working with us?', 'Would you book us again?'],
  status: 'pending',
  requestedAt: '2023-11-22T10:00:00Z'
}];
export function getTestimonials(artistId: string): VideoTestimonial[] {
  return mockVideoTestimonials.filter(vt => vt.artistId === artistId);
}
export function getFeaturedTestimonials(artistId: string): VideoTestimonial[] {
  return mockVideoTestimonials.filter(vt => vt.artistId === artistId && vt.featured);
}
export function getTestimonialRequests(artistId: string): {
  sent: TestimonialRequest[];
  received: TestimonialRequest[];
} {
  return {
    sent: mockTestimonialRequests.filter(tr => tr.fromArtistId === artistId),
    received: mockTestimonialRequests.filter(tr => tr.toPromoterId === artistId)
  };
}
export function calculateTestimonialImpact(testimonials: VideoTestimonial[]): {
  totalViews: number;
  averageRating: number;
  credibilityScore: number;
} {
  const totalViews = testimonials.reduce((sum, t) => sum + t.viewCount, 0);
  const verifiedCount = testimonials.filter(t => t.verified).length;
  const featuredCount = testimonials.filter(t => t.featured).length;

  // Credibility score based on quantity, quality, and verification
  const credibilityScore = Math.min(100, testimonials.length * 10 + verifiedCount * 15 + featuredCount * 10 + totalViews / 10);
  return {
    totalViews,
    averageRating: 4.8,
    // Could be calculated from sentiment analysis
    credibilityScore: Math.round(credibilityScore)
  };
}