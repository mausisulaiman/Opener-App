export type DisputeStatus = 'open' | 'under_review' | 'resolved' | 'closed';
export type DisputeType = 'payment_issue' | 'no_show_artist' | 'no_show_promoter' | 'contract_breach' | 'unprofessional_behavior' | 'venue_issue' | 'technical_issue' | 'other';
export type DisputeResolution = 'refund_issued' | 'warning_issued' | 'account_suspended' | 'mediation_successful' | 'no_action_required' | 'dismissed';
export interface DisputeMessage {
  id: string;
  userId: string;
  userName: string;
  userType: 'artist' | 'promoter' | 'admin';
  message: string;
  timestamp: string;
  attachments?: string[];
}
export interface Dispute {
  id: string;
  showId: string;
  showDetails: {
    venue: string;
    date: string;
    headliner: string;
  };

  // Parties involved
  filedBy: string;
  filedByName: string;
  filedByType: 'artist' | 'promoter';
  againstUserId: string;
  againstUserName: string;
  againstUserType: 'artist' | 'promoter';

  // Dispute details
  type: DisputeType;
  status: DisputeStatus;
  priority: 'low' | 'medium' | 'high';
  title: string;
  description: string;

  // Timeline
  filedAt: string;
  lastUpdated: string;
  resolvedAt?: string;

  // Resolution
  resolution?: DisputeResolution;
  resolutionNotes?: string;
  resolvedBy?: string;

  // Evidence
  evidence: string[];

  // Communication
  messages: DisputeMessage[];

  // Admin assignment
  assignedTo?: string;
  adminNotes?: string;
}
export const mockDisputes: Dispute[] = [{
  id: 'disp1',
  showId: 's3',
  showDetails: {
    venue: 'Empty Bottle',
    date: '2023-11-25',
    headliner: 'Ty Segall'
  },
  filedBy: 'u1',
  filedByName: 'Arctic Monkeys Cover Band',
  filedByType: 'artist',
  againstUserId: 'u2',
  againstUserName: 'Sarah Jenkins',
  againstUserType: 'promoter',
  type: 'payment_issue',
  status: 'resolved',
  priority: 'high',
  title: 'Payment not received after show',
  description: 'We performed at Empty Bottle on November 25th. The agreed payment was $400, but we have not received payment despite multiple follow-ups. The promoter has been unresponsive to our messages.',
  filedAt: '2023-11-28T10:00:00Z',
  lastUpdated: '2023-11-30T16:00:00Z',
  resolvedAt: '2023-11-30T16:00:00Z',
  resolution: 'refund_issued',
  resolutionNotes: 'Payment processing error confirmed. Payment has been issued to the artist. Promoter has been reminded of payment policies.',
  resolvedBy: 'admin1',
  evidence: ['Show contract showing $400 payment agreement', 'Screenshots of unanswered messages', 'Load-in and performance photos'],
  messages: [{
    id: 'msg1',
    userId: 'u1',
    userName: 'Arctic Monkeys Cover Band',
    userType: 'artist',
    message: 'We completed the show as agreed but have not received the $400 payment. We have sent 3 messages to the promoter with no response.',
    timestamp: '2023-11-28T10:00:00Z'
  }, {
    id: 'msg2',
    userId: 'admin1',
    userName: 'Support Team',
    userType: 'admin',
    message: 'Thank you for filing this dispute. We are reviewing the case and have contacted the promoter. We will update you within 24 hours.',
    timestamp: '2023-11-28T14:00:00Z'
  }, {
    id: 'msg3',
    userId: 'u2',
    userName: 'Sarah Jenkins',
    userType: 'promoter',
    message: 'I apologize for the delay. There was an issue with our payment processor. I am working to resolve this immediately.',
    timestamp: '2023-11-29T09:00:00Z'
  }, {
    id: 'msg4',
    userId: 'admin1',
    userName: 'Support Team',
    userType: 'admin',
    message: 'We have confirmed the payment processing error. The payment has been issued directly to the artist. This dispute is now resolved.',
    timestamp: '2023-11-30T16:00:00Z'
  }],
  assignedTo: 'admin1',
  adminNotes: 'Payment processor had a technical issue. Artist payment issued. Promoter reminded of payment timeline policies.'
}, {
  id: 'disp2',
  showId: 's4',
  showDetails: {
    venue: 'Basement East',
    date: '2023-11-20',
    headliner: 'The Lone Bellow'
  },
  filedBy: 'u2',
  filedByName: 'Sarah Jenkins',
  filedByType: 'promoter',
  againstUserId: 'u4',
  againstUserName: 'The Pistols Tribute',
  againstUserType: 'artist',
  type: 'unprofessional_behavior',
  status: 'closed',
  priority: 'low',
  title: 'Artist arrived intoxicated',
  description: 'The artist arrived 30 minutes late and appeared to be intoxicated. While they performed adequately, their behavior backstage was unprofessional and made our staff uncomfortable.',
  filedAt: '2023-11-21T09:00:00Z',
  lastUpdated: '2023-11-23T14:00:00Z',
  resolvedAt: '2023-11-23T14:00:00Z',
  resolution: 'warning_issued',
  resolutionNotes: 'After reviewing evidence and speaking with both parties, we have issued a warning to the artist. The artist has acknowledged the issue and apologized. No further action required.',
  resolvedBy: 'admin2',
  evidence: ['Staff witness statements', 'Venue security footage timestamp'],
  messages: [{
    id: 'msg5',
    userId: 'u2',
    userName: 'Sarah Jenkins',
    userType: 'promoter',
    message: 'The artist showed up late and appeared intoxicated. This is not acceptable for our venue.',
    timestamp: '2023-11-21T09:00:00Z'
  }, {
    id: 'msg6',
    userId: 'u4',
    userName: 'The Pistols Tribute',
    userType: 'artist',
    message: 'I apologize for being late - there was traffic. I had one beer before arriving but was not intoxicated. I performed the full set as agreed.',
    timestamp: '2023-11-21T15:00:00Z'
  }, {
    id: 'msg7',
    userId: 'admin2',
    userName: 'Support Team',
    userType: 'admin',
    message: 'We have reviewed the evidence. While the artist did perform, the late arrival and behavior concerns are noted. We are issuing a formal warning. Future incidents may result in account suspension.',
    timestamp: '2023-11-23T14:00:00Z'
  }],
  assignedTo: 'admin2',
  adminNotes: 'Artist acknowledged issue and apologized. Warning issued. Monitor for future incidents.'
}, {
  id: 'disp3',
  showId: 's2',
  showDetails: {
    venue: '9:30 Club',
    date: '2023-12-01',
    headliner: 'IDLES'
  },
  filedBy: 'u1',
  filedByName: 'Arctic Monkeys Cover Band',
  filedByType: 'artist',
  againstUserId: 'u2',
  againstUserName: 'Sarah Jenkins',
  againstUserType: 'promoter',
  type: 'venue_issue',
  status: 'under_review',
  priority: 'medium',
  title: 'Venue did not provide agreed backline',
  description: 'The contract specified a full backline would be provided, but when we arrived, only a drum kit was available. We had to rent additional equipment at our own expense ($150).',
  filedAt: '2023-12-02T08:00:00Z',
  lastUpdated: '2023-12-02T10:30:00Z',
  evidence: ['Original contract showing backline agreement', 'Rental receipt for $150', 'Photos of incomplete backline'],
  messages: [{
    id: 'msg8',
    userId: 'u1',
    userName: 'Arctic Monkeys Cover Band',
    userType: 'artist',
    message: 'The contract clearly stated full backline would be provided. We had to rent equipment last minute, costing us $150. We would like reimbursement.',
    timestamp: '2023-12-02T08:00:00Z'
  }, {
    id: 'msg9',
    userId: 'admin1',
    userName: 'Support Team',
    userType: 'admin',
    message: 'We are reviewing your case and have requested a response from the promoter. We will update you within 48 hours.',
    timestamp: '2023-12-02T10:30:00Z'
  }],
  assignedTo: 'admin1',
  adminNotes: 'Reviewing contract terms. Waiting for promoter response.'
}];
export function getDisputesForUser(userId: string): Dispute[] {
  return mockDisputes.filter(d => d.filedBy === userId || d.againstUserId === userId);
}
export function getDisputeById(disputeId: string): Dispute | undefined {
  return mockDisputes.find(d => d.id === disputeId);
}
export function getOpenDisputesCount(userId: string): number {
  return mockDisputes.filter(d => (d.filedBy === userId || d.againstUserId === userId) && (d.status === 'open' || d.status === 'under_review')).length;
}