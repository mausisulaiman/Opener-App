export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded' | 'cancelled';
export type PaymentType = 'deposit' | 'final_payment' | 'refund' | 'cancellation_fee' | 'platform_fee';
export type EscrowStatus = 'held' | 'released' | 'disputed' | 'refunded';
export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank_account' | 'paypal';
  last4?: string;
  brand?: string;
  isDefault: boolean;
}
export interface Payment {
  id: string;
  showId: string;
  contractId: string;

  // Parties
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  toUserName: string;

  // Payment details
  type: PaymentType;
  amount: number;
  currency: string;
  status: PaymentStatus;

  // Escrow
  escrowStatus?: EscrowStatus;
  escrowReleaseDate?: string;
  escrowDisputeWindow: number; // days

  // Timestamps
  createdAt: string;
  processedAt?: string;
  completedAt?: string;

  // Metadata
  description: string;
  paymentMethodId?: string;
  transactionId?: string;

  // Refund info
  refundReason?: string;
  refundAmount?: number;
  refundedAt?: string;
}
export interface CancellationPolicy {
  showId: string;
  daysBeforeShow: number;
  refundPercentage: number;
  cancellationFee: number;
  isForceMajeure: boolean;
}
export const cancellationPolicyRules = {
  fullRefund: {
    days: 30,
    refundPercent: 100,
    fee: 0
  },
  partialRefund: {
    days: 15,
    refundPercent: 50,
    fee: 0
  },
  noRefund: {
    days: 0,
    refundPercent: 0,
    fee: 0
  },
  forceMajeure: {
    days: 0,
    refundPercent: 100,
    fee: 0
  }
};
export const mockPayments: Payment[] = [{
  id: 'pay1',
  showId: 's1',
  contractId: 'contract1',
  fromUserId: 'u3',
  fromUserName: 'Red River Productions',
  toUserId: 'u1',
  toUserName: 'Arctic Monkeys Cover Band',
  type: 'deposit',
  amount: 62.5,
  // 25% of $250
  currency: 'USD',
  status: 'completed',
  escrowStatus: 'held',
  escrowReleaseDate: '2023-11-23T00:00:00Z',
  // 7 days after show
  escrowDisputeWindow: 7,
  createdAt: '2023-11-01T10:00:00Z',
  processedAt: '2023-11-01T10:05:00Z',
  completedAt: '2023-11-01T10:05:00Z',
  description: 'Deposit for opening slot at The Velvet Lounge',
  transactionId: 'txn_1234567890'
}, {
  id: 'pay2',
  showId: 's1',
  contractId: 'contract1',
  fromUserId: 'u3',
  fromUserName: 'Red River Productions',
  toUserId: 'u1',
  toUserName: 'Arctic Monkeys Cover Band',
  type: 'final_payment',
  amount: 187.5,
  // 75% of $250
  currency: 'USD',
  status: 'completed',
  escrowStatus: 'released',
  escrowDisputeWindow: 7,
  createdAt: '2023-11-16T22:00:00Z',
  processedAt: '2023-11-16T22:05:00Z',
  completedAt: '2023-11-23T00:00:00Z',
  // Released after dispute window
  description: 'Final payment for opening slot at The Velvet Lounge',
  transactionId: 'txn_0987654321'
}, {
  id: 'pay3',
  showId: 's2',
  contractId: 'contract2',
  fromUserId: 'u2',
  fromUserName: 'Sarah Jenkins',
  toUserId: 'u1',
  toUserName: 'Arctic Monkeys Cover Band',
  type: 'deposit',
  amount: 125.0,
  // 25% of $500
  currency: 'USD',
  status: 'completed',
  escrowStatus: 'held',
  escrowReleaseDate: '2023-12-09T00:00:00Z',
  escrowDisputeWindow: 7,
  createdAt: '2023-11-15T09:00:00Z',
  processedAt: '2023-11-15T09:05:00Z',
  completedAt: '2023-11-15T09:05:00Z',
  description: 'Deposit for opening slot at 9:30 Club',
  transactionId: 'txn_1122334455'
}, {
  id: 'pay4',
  showId: 's2',
  contractId: 'contract2',
  fromUserId: 'u2',
  fromUserName: 'Sarah Jenkins',
  toUserId: 'u1',
  toUserName: 'Arctic Monkeys Cover Band',
  type: 'final_payment',
  amount: 375.0,
  // 75% of $500
  currency: 'USD',
  status: 'processing',
  escrowStatus: 'held',
  escrowDisputeWindow: 7,
  createdAt: '2023-12-02T10:00:00Z',
  processedAt: '2023-12-02T10:05:00Z',
  description: 'Final payment for opening slot at 9:30 Club',
  transactionId: 'txn_5544332211'
}, {
  id: 'pay5',
  showId: 's4',
  contractId: 'contract3',
  fromUserId: 'u2',
  fromUserName: 'Sarah Jenkins',
  toUserId: 'u4',
  toUserName: 'The Pistols Tribute',
  type: 'deposit',
  amount: 50.0,
  // Door split estimated deposit
  currency: 'USD',
  status: 'completed',
  escrowStatus: 'released',
  escrowDisputeWindow: 7,
  createdAt: '2023-11-10T14:00:00Z',
  processedAt: '2023-11-10T14:05:00Z',
  completedAt: '2023-11-27T00:00:00Z',
  description: 'Deposit for door split show at Basement East',
  transactionId: 'txn_9988776655'
}];
export const mockPaymentMethods: PaymentMethod[] = [{
  id: 'pm1',
  type: 'card',
  last4: '4242',
  brand: 'Visa',
  isDefault: true
}, {
  id: 'pm2',
  type: 'bank_account',
  last4: '6789',
  isDefault: false
}];
export function calculateRefund(totalAmount: number, daysBeforeShow: number, isForceMajeure: boolean = false): {
  refundAmount: number;
  refundPercentage: number;
  cancellationFee: number;
} {
  if (isForceMajeure) {
    return {
      refundAmount: totalAmount,
      refundPercentage: 100,
      cancellationFee: 0
    };
  }
  if (daysBeforeShow >= 30) {
    return {
      refundAmount: totalAmount,
      refundPercentage: 100,
      cancellationFee: 0
    };
  }
  if (daysBeforeShow >= 15) {
    return {
      refundAmount: totalAmount * 0.5,
      refundPercentage: 50,
      cancellationFee: totalAmount * 0.5
    };
  }
  return {
    refundAmount: 0,
    refundPercentage: 0,
    cancellationFee: totalAmount
  };
}
export function getPaymentsForShow(showId: string): Payment[] {
  return mockPayments.filter(p => p.showId === showId);
}
export function getPaymentsForUser(userId: string): Payment[] {
  return mockPayments.filter(p => p.fromUserId === userId || p.toUserId === userId);
}
export function getTotalEarnings(userId: string): number {
  return mockPayments.filter(p => p.toUserId === userId && p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
}
export function getPendingPayments(userId: string): Payment[] {
  return mockPayments.filter(p => (p.fromUserId === userId || p.toUserId === userId) && (p.status === 'pending' || p.status === 'processing'));
}