export type VerificationStatus = 'pending' | 'approved' | 'rejected' | 'incomplete';
export type VerificationType = 'identity' | 'business' | 'premium';
export interface VerificationDocument {
  id: string;
  type: 'id' | 'business_license' | 'tax_document' | 'proof_of_address' | 'other';
  fileName: string;
  uploadedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}
export interface VerificationRequest {
  id: string;
  userId: string;
  userName: string;
  userType: 'artist' | 'promoter';
  verificationType: VerificationType;
  status: VerificationStatus;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;

  // Identity verification fields
  fullName?: string;
  dateOfBirth?: string;
  address?: string;
  phoneNumber?: string;

  // Business verification fields (for promoters)
  businessName?: string;
  businessType?: string;
  taxId?: string;
  businessAddress?: string;
  website?: string;

  // Documents
  documents: VerificationDocument[];

  // Review notes
  adminNotes?: string;
  rejectionReason?: string;
}
export const mockVerifications: VerificationRequest[] = [{
  id: 'v1',
  userId: 'u1',
  userName: 'Arctic Monkeys Cover Band',
  userType: 'artist',
  verificationType: 'identity',
  status: 'approved',
  submittedAt: '2023-10-15T10:00:00Z',
  reviewedAt: '2023-10-16T14:30:00Z',
  reviewedBy: 'admin1',
  fullName: 'Alex Turner',
  dateOfBirth: '1990-05-15',
  address: '123 Music Lane, Austin, TX 78701',
  phoneNumber: '+1 (512) 555-0123',
  documents: [{
    id: 'd1',
    type: 'id',
    fileName: 'drivers_license.jpg',
    uploadedAt: '2023-10-15T10:00:00Z',
    status: 'approved'
  }, {
    id: 'd2',
    type: 'proof_of_address',
    fileName: 'utility_bill.pdf',
    uploadedAt: '2023-10-15T10:05:00Z',
    status: 'approved'
  }],
  adminNotes: 'All documents verified. Identity confirmed.'
}, {
  id: 'v2',
  userId: 'u3',
  userName: 'Red River Productions',
  userType: 'promoter',
  verificationType: 'business',
  status: 'approved',
  submittedAt: '2023-09-01T09:00:00Z',
  reviewedAt: '2023-09-02T11:00:00Z',
  reviewedBy: 'admin1',
  fullName: 'Sarah Chen',
  businessName: 'Red River Productions LLC',
  businessType: 'LLC',
  taxId: '12-3456789',
  businessAddress: '456 Venue Street, Austin, TX 78702',
  website: 'https://redriverproductions.com',
  phoneNumber: '+1 (512) 555-0456',
  documents: [{
    id: 'd3',
    type: 'business_license',
    fileName: 'business_license.pdf',
    uploadedAt: '2023-09-01T09:00:00Z',
    status: 'approved'
  }, {
    id: 'd4',
    type: 'tax_document',
    fileName: 'ein_document.pdf',
    uploadedAt: '2023-09-01T09:05:00Z',
    status: 'approved'
  }],
  adminNotes: 'Business verified. All documents in order.'
}, {
  id: 'v3',
  userId: 'u4',
  userName: 'The Pistols Tribute',
  userType: 'artist',
  verificationType: 'identity',
  status: 'pending',
  submittedAt: '2023-11-20T15:30:00Z',
  fullName: 'Johnny Rotten',
  dateOfBirth: '1988-03-22',
  address: '789 Punk Ave, Washington, DC 20001',
  phoneNumber: '+1 (202) 555-0789',
  documents: [{
    id: 'd5',
    type: 'id',
    fileName: 'passport.jpg',
    uploadedAt: '2023-11-20T15:30:00Z',
    status: 'pending'
  }]
}];
export function getVerificationForUser(userId: string): VerificationRequest | undefined {
  return mockVerifications.find(v => v.userId === userId);
}
export function getUserVerificationStatus(userId: string): VerificationStatus | null {
  const verification = getVerificationForUser(userId);
  return verification ? verification.status : null;
}