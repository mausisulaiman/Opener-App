export type VerificationStatus = 'pending' | 'approved' | 'rejected' | 'needs-info';
export interface VenueVerification {
  id: string;
  promoterId: string;
  venueName: string;

  // Verification documents
  businessLicense?: string; // URL to document
  venuePhotos: string[]; // URLs to photos
  venueAddress: string;
  venuePhone: string;
  venueEmail: string;
  venueWebsite?: string;

  // Proof of ownership/management
  ownershipProof?: string; // Contract, lease, etc.

  // Social proof
  socialMediaLinks?: string[];
  previousEvents?: string[]; // Links to past event pages

  // Status
  status: VerificationStatus;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReason?: string;

  // Verification level
  verificationLevel: 'basic' | 'standard' | 'premium';
}
export interface ShowVerification {
  id: string;
  openingId: string;
  promoterId: string;

  // Show details
  venueName: string;
  showDate: string;
  headliner: string;

  // Verification proof
  venueConfirmation?: string; // Email/contract from venue
  ticketingLink?: string;
  eventPageUrl?: string;

  // Status
  status: VerificationStatus;
  submittedAt: string;
  reviewedAt?: string;

  // Auto-verification (for verified promoters)
  autoVerified: boolean;
}
export const mockVenueVerifications: VenueVerification[] = [{
  id: 'vv1',
  promoterId: 'u2',
  venueName: 'The Velvet Lounge',
  businessLicense: 'https://example.com/license.pdf',
  venuePhotos: ['https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800', 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800'],
  venueAddress: '123 Music St, Austin, TX 78701',
  venuePhone: '+1 (512) 555-0100',
  venueEmail: 'booking@velvetlounge.com',
  venueWebsite: 'https://velvetlounge.com',
  ownershipProof: 'https://example.com/lease.pdf',
  socialMediaLinks: ['https://instagram.com/velvetloungeatx', 'https://facebook.com/velvetloungeatx'],
  previousEvents: ['https://example.com/event1', 'https://example.com/event2'],
  status: 'approved',
  submittedAt: '2023-10-01T10:00:00Z',
  reviewedAt: '2023-10-02T14:30:00Z',
  reviewedBy: 'admin1',
  verificationLevel: 'premium'
}, {
  id: 'vv2',
  promoterId: 'u3',
  venueName: 'Red River Music Hall',
  venuePhotos: ['https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800'],
  venueAddress: '456 Red River St, Austin, TX 78701',
  venuePhone: '+1 (512) 555-0200',
  venueEmail: 'info@redriverhall.com',
  venueWebsite: 'https://redriverhall.com',
  status: 'approved',
  submittedAt: '2023-09-15T09:00:00Z',
  reviewedAt: '2023-09-16T11:00:00Z',
  reviewedBy: 'admin1',
  verificationLevel: 'standard'
}];
export const mockShowVerifications: ShowVerification[] = [{
  id: 'sv1',
  openingId: 'o1',
  promoterId: 'u2',
  venueName: 'The Velvet Lounge',
  showDate: '2023-12-15',
  headliner: 'The National',
  venueConfirmation: 'https://example.com/confirmation.pdf',
  ticketingLink: 'https://tickets.example.com/event123',
  eventPageUrl: 'https://velvetlounge.com/events/the-national',
  status: 'approved',
  submittedAt: '2023-11-01T10:00:00Z',
  reviewedAt: '2023-11-01T12:00:00Z',
  autoVerified: true
}];
export function getVenueVerification(promoterId: string): VenueVerification | undefined {
  return mockVenueVerifications.find(vv => vv.promoterId === promoterId);
}
export function isPromoterVerified(promoterId: string): boolean {
  const verification = getVenueVerification(promoterId);
  return verification?.status === 'approved';
}
export function getVerificationLevel(promoterId: string): 'basic' | 'standard' | 'premium' | null {
  const verification = getVenueVerification(promoterId);
  return verification?.status === 'approved' ? verification.verificationLevel : null;
}
export function canAutoVerifyShows(promoterId: string): boolean {
  const level = getVerificationLevel(promoterId);
  return level === 'premium';
}