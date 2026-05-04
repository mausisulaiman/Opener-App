export type ContractStatus = 'draft' | 'pending_signatures' | 'active' | 'completed' | 'cancelled' | 'disputed';
export interface ContractSignature {
  userId: string;
  userName: string;
  signedAt: string;
  ipAddress?: string;
}
export interface ContractTerms {
  // Show details
  showDate: string;
  venue: string;
  venuAddress: string;
  loadInTime: string;
  soundCheckTime: string;
  doorsTime: string;
  setTime: string;
  setLength: number;

  // Parties
  artistId: string;
  artistName: string;
  promoterId: string;
  promoterName: string;

  // Compensation
  compensationType: 'paid' | 'door-split' | 'exposure';
  totalAmount?: number;
  depositAmount?: number;
  finalPaymentAmount?: number;
  doorSplitPercentage?: number;

  // Technical requirements
  backline: string[];
  inputs: number;
  monitors: number;
  specialRequests?: string;

  // Cancellation policy
  cancellationPolicy: {
    fullRefundDays: number;
    partialRefundDays: number;
    partialRefundPercentage: number;
    forceMajeureClause: boolean;
  };

  // Additional terms
  merchandiseSalesAllowed: boolean;
  guestListAllotment: number;
  parkingProvided: boolean;
  greenRoomProvided: boolean;
  mealsProvided: boolean;

  // Legal
  disputeResolutionMethod: string;
  governingLaw: string;
}
export interface Contract {
  id: string;
  showId: string;
  status: ContractStatus;

  // Terms
  terms: ContractTerms;

  // Signatures
  artistSignature?: ContractSignature;
  promoterSignature?: ContractSignature;

  // Timestamps
  createdAt: string;
  lastModified: string;
  activatedAt?: string;
  completedAt?: string;
  cancelledAt?: string;

  // Metadata
  version: number;
  notes?: string;
  cancellationReason?: string;
}
export const mockContracts: Contract[] = [{
  id: 'contract1',
  showId: 's1',
  status: 'completed',
  terms: {
    showDate: '2023-11-15',
    venue: 'The Velvet Lounge',
    venuAddress: '123 Music Street, Austin, TX 78701',
    loadInTime: '18:00',
    soundCheckTime: '18:30',
    doorsTime: '20:00',
    setTime: '20:30',
    setLength: 45,
    artistId: 'u1',
    artistName: 'Arctic Monkeys Cover Band',
    promoterId: 'u3',
    promoterName: 'Red River Productions',
    compensationType: 'paid',
    totalAmount: 250,
    depositAmount: 62.5,
    finalPaymentAmount: 187.5,
    backline: ['Drum kit', 'Bass amp', 'Guitar amp'],
    inputs: 8,
    monitors: 4,
    specialRequests: 'Need two vocal mics with stands',
    cancellationPolicy: {
      fullRefundDays: 30,
      partialRefundDays: 15,
      partialRefundPercentage: 50,
      forceMajeureClause: true
    },
    merchandiseSalesAllowed: true,
    guestListAllotment: 5,
    parkingProvided: true,
    greenRoomProvided: true,
    mealsProvided: false,
    disputeResolutionMethod: 'Platform Mediation',
    governingLaw: 'State of Texas'
  },
  artistSignature: {
    userId: 'u1',
    userName: 'Arctic Monkeys Cover Band',
    signedAt: '2023-11-01T09:30:00Z',
    ipAddress: '192.168.1.1'
  },
  promoterSignature: {
    userId: 'u3',
    userName: 'Red River Productions',
    signedAt: '2023-11-01T09:15:00Z',
    ipAddress: '192.168.1.2'
  },
  createdAt: '2023-11-01T09:00:00Z',
  lastModified: '2023-11-01T09:30:00Z',
  activatedAt: '2023-11-01T09:30:00Z',
  completedAt: '2023-11-16T00:00:00Z',
  version: 1
}, {
  id: 'contract2',
  showId: 's2',
  status: 'active',
  terms: {
    showDate: '2023-12-01',
    venue: '9:30 Club',
    venuAddress: '815 V Street NW, Washington, DC 20001',
    loadInTime: '17:00',
    soundCheckTime: '17:45',
    doorsTime: '19:30',
    setTime: '20:00',
    setLength: 40,
    artistId: 'u1',
    artistName: 'Arctic Monkeys Cover Band',
    promoterId: 'u2',
    promoterName: 'Sarah Jenkins',
    compensationType: 'paid',
    totalAmount: 500,
    depositAmount: 125,
    finalPaymentAmount: 375,
    backline: ['Full backline provided'],
    inputs: 10,
    monitors: 6,
    specialRequests: 'Wireless system for vocals preferred',
    cancellationPolicy: {
      fullRefundDays: 30,
      partialRefundDays: 15,
      partialRefundPercentage: 50,
      forceMajeureClause: true
    },
    merchandiseSalesAllowed: true,
    guestListAllotment: 10,
    parkingProvided: true,
    greenRoomProvided: true,
    mealsProvided: true,
    disputeResolutionMethod: 'Platform Mediation',
    governingLaw: 'District of Columbia'
  },
  artistSignature: {
    userId: 'u1',
    userName: 'Arctic Monkeys Cover Band',
    signedAt: '2023-11-15T08:45:00Z',
    ipAddress: '192.168.1.1'
  },
  promoterSignature: {
    userId: 'u2',
    userName: 'Sarah Jenkins',
    signedAt: '2023-11-15T08:30:00Z',
    ipAddress: '192.168.1.3'
  },
  createdAt: '2023-11-15T08:00:00Z',
  lastModified: '2023-11-15T08:45:00Z',
  activatedAt: '2023-11-15T08:45:00Z',
  version: 1
}, {
  id: 'contract3',
  showId: 's4',
  status: 'completed',
  terms: {
    showDate: '2023-11-20',
    venue: 'Basement East',
    venuAddress: '917 Woodland St, Nashville, TN 37206',
    loadInTime: '18:00',
    soundCheckTime: '18:45',
    doorsTime: '20:00',
    setTime: '20:30',
    setLength: 30,
    artistId: 'u4',
    artistName: 'The Pistols Tribute',
    promoterId: 'u2',
    promoterName: 'Sarah Jenkins',
    compensationType: 'door-split',
    doorSplitPercentage: 20,
    backline: ['Acoustic setup'],
    inputs: 4,
    monitors: 2,
    cancellationPolicy: {
      fullRefundDays: 30,
      partialRefundDays: 15,
      partialRefundPercentage: 50,
      forceMajeureClause: true
    },
    merchandiseSalesAllowed: true,
    guestListAllotment: 3,
    parkingProvided: false,
    greenRoomProvided: false,
    mealsProvided: false,
    disputeResolutionMethod: 'Platform Mediation',
    governingLaw: 'State of Tennessee'
  },
  artistSignature: {
    userId: 'u4',
    userName: 'The Pistols Tribute',
    signedAt: '2023-11-10T13:30:00Z',
    ipAddress: '192.168.1.4'
  },
  promoterSignature: {
    userId: 'u2',
    userName: 'Sarah Jenkins',
    signedAt: '2023-11-10T13:15:00Z',
    ipAddress: '192.168.1.3'
  },
  createdAt: '2023-11-10T13:00:00Z',
  lastModified: '2023-11-10T13:30:00Z',
  activatedAt: '2023-11-10T13:30:00Z',
  completedAt: '2023-11-21T00:00:00Z',
  version: 1
}, {
  id: 'contract4',
  showId: 's3',
  status: 'pending_signatures',
  terms: {
    showDate: '2023-11-25',
    venue: 'Empty Bottle',
    venuAddress: '1035 N Western Ave, Chicago, IL 60622',
    loadInTime: '19:00',
    soundCheckTime: '19:30',
    doorsTime: '21:00',
    setTime: '21:30',
    setLength: 30,
    artistId: 'u1',
    artistName: 'Arctic Monkeys Cover Band',
    promoterId: 'u2',
    promoterName: 'Sarah Jenkins',
    compensationType: 'paid',
    totalAmount: 400,
    depositAmount: 100,
    finalPaymentAmount: 300,
    backline: ['Drum kit', 'Amps available'],
    inputs: 6,
    monitors: 3,
    cancellationPolicy: {
      fullRefundDays: 30,
      partialRefundDays: 15,
      partialRefundPercentage: 50,
      forceMajeureClause: true
    },
    merchandiseSalesAllowed: true,
    guestListAllotment: 5,
    parkingProvided: true,
    greenRoomProvided: false,
    mealsProvided: false,
    disputeResolutionMethod: 'Platform Mediation',
    governingLaw: 'State of Illinois'
  },
  promoterSignature: {
    userId: 'u2',
    userName: 'Sarah Jenkins',
    signedAt: '2023-11-18T10:00:00Z',
    ipAddress: '192.168.1.3'
  },
  createdAt: '2023-11-18T09:30:00Z',
  lastModified: '2023-11-18T10:00:00Z',
  version: 1,
  notes: 'Waiting for artist signature'
}];
export function getContractForShow(showId: string): Contract | undefined {
  return mockContracts.find(c => c.showId === showId);
}
export function getContractsForUser(userId: string): Contract[] {
  return mockContracts.filter(c => c.terms.artistId === userId || c.terms.promoterId === userId);
}
export function isContractFullySigned(contract: Contract): boolean {
  return !!(contract.artistSignature && contract.promoterSignature);
}
export function needsUserSignature(contract: Contract, userId: string): boolean {
  if (contract.terms.artistId === userId) {
    return !contract.artistSignature;
  }
  if (contract.terms.promoterId === userId) {
    return !contract.promoterSignature;
  }
  return false;
}