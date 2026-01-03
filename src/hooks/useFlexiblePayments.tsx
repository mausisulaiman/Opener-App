import React, { useState } from 'react';
export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank' | 'venmo' | 'cashapp' | 'crypto' | 'paypal';
  name: string;
  last4?: string;
  email?: string;
  walletAddress?: string;
  isDefault: boolean;
  verified: boolean;
}
export interface SplitPayment {
  id: string;
  bookingId: string;
  totalAmount: number;
  depositAmount: number;
  depositPercentage: number;
  balanceAmount: number;
  depositDueDate: Date;
  balanceDueDate: Date;
  depositPaid: boolean;
  balancePaid: boolean;
  depositPaidAt?: Date;
  balancePaidAt?: Date;
  status: 'pending' | 'deposit_paid' | 'completed' | 'overdue';
}
export interface InstantPayout {
  id: string;
  userId: string;
  amount: number;
  fee: number;
  netAmount: number;
  requestedAt: Date;
  processedAt?: Date;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  paymentMethod: PaymentMethod;
  estimatedArrival: Date;
}
export const PAYMENT_METHOD_INFO = {
  card: {
    name: 'Credit/Debit Card',
    icon: '💳',
    processingTime: 'Instant',
    fee: 2.9
  },
  bank: {
    name: 'Bank Account (ACH)',
    icon: '🏦',
    processingTime: '1-3 business days',
    fee: 0.8
  },
  venmo: {
    name: 'Venmo',
    icon: '💙',
    processingTime: 'Instant',
    fee: 1.9
  },
  cashapp: {
    name: 'Cash App',
    icon: '💚',
    processingTime: 'Instant',
    fee: 1.9
  },
  crypto: {
    name: 'Cryptocurrency',
    icon: '₿',
    processingTime: '10-30 minutes',
    fee: 1.0
  },
  paypal: {
    name: 'PayPal',
    icon: '💰',
    processingTime: 'Instant',
    fee: 2.9
  }
};
export const INSTANT_PAYOUT_FEE = 0.02; // 2%
export const STANDARD_PAYOUT_DAYS = 7; // 7 days for standard payout
export function useFlexiblePayments() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [splitPayments, setSplitPayments] = useState<SplitPayment[]>([]);
  const [instantPayouts, setInstantPayouts] = useState<InstantPayout[]>([]);
  // Add payment method
  const addPaymentMethod = async (method: Omit<PaymentMethod, 'id' | 'verified'>): Promise<PaymentMethod> => {
    const newMethod: PaymentMethod = {
      ...method,
      id: Date.now().toString(),
      verified: false
    };
    setPaymentMethods(prev => [...prev, newMethod]);
    return newMethod;
  };
  // Remove payment method
  const removePaymentMethod = (methodId: string) => {
    setPaymentMethods(prev => prev.filter(m => m.id !== methodId));
  };
  // Set default payment method
  const setDefaultPaymentMethod = (methodId: string) => {
    setPaymentMethods(prev => prev.map(m => ({
      ...m,
      isDefault: m.id === methodId
    })));
  };
  // Create split payment
  const createSplitPayment = (bookingId: string, totalAmount: number, depositPercentage: number = 50, balanceDueDays: number = 7): SplitPayment => {
    const depositAmount = Math.round(totalAmount * (depositPercentage / 100));
    const balanceAmount = totalAmount - depositAmount;
    const now = new Date();
    const depositDueDate = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours
    const balanceDueDate = new Date(now.getTime() + balanceDueDays * 24 * 60 * 60 * 1000);
    const splitPayment: SplitPayment = {
      id: Date.now().toString(),
      bookingId,
      totalAmount,
      depositAmount,
      depositPercentage,
      balanceAmount,
      depositDueDate,
      balanceDueDate,
      depositPaid: false,
      balancePaid: false,
      status: 'pending'
    };
    setSplitPayments(prev => [...prev, splitPayment]);
    return splitPayment;
  };
  // Pay deposit
  const payDeposit = async (splitPaymentId: string, paymentMethodId: string): Promise<boolean> => {
    setSplitPayments(prev => prev.map(sp => {
      if (sp.id === splitPaymentId) {
        return {
          ...sp,
          depositPaid: true,
          depositPaidAt: new Date(),
          status: 'deposit_paid' as const
        };
      }
      return sp;
    }));
    return true;
  };
  // Pay balance
  const payBalance = async (splitPaymentId: string, paymentMethodId: string): Promise<boolean> => {
    setSplitPayments(prev => prev.map(sp => {
      if (sp.id === splitPaymentId) {
        return {
          ...sp,
          balancePaid: true,
          balancePaidAt: new Date(),
          status: 'completed' as const
        };
      }
      return sp;
    }));
    return true;
  };
  // Request instant payout
  const requestInstantPayout = async (userId: string, amount: number, paymentMethodId: string): Promise<InstantPayout> => {
    const paymentMethod = paymentMethods.find(m => m.id === paymentMethodId);
    if (!paymentMethod) throw new Error('Payment method not found');
    const fee = Math.round(amount * INSTANT_PAYOUT_FEE);
    const netAmount = amount - fee;
    const now = new Date();
    const estimatedArrival = new Date(now.getTime() + 30 * 60 * 1000); // 30 minutes
    const payout: InstantPayout = {
      id: Date.now().toString(),
      userId,
      amount,
      fee,
      netAmount,
      requestedAt: now,
      status: 'pending',
      paymentMethod,
      estimatedArrival
    };
    setInstantPayouts(prev => [...prev, payout]);
    // Simulate processing
    setTimeout(() => {
      setInstantPayouts(prev => prev.map(p => p.id === payout.id ? {
        ...p,
        status: 'processing' as const
      } : p));
    }, 2000);
    setTimeout(() => {
      setInstantPayouts(prev => prev.map(p => p.id === payout.id ? {
        ...p,
        status: 'completed' as const,
        processedAt: new Date()
      } : p));
    }, 5000);
    return payout;
  };
  // Get user payment methods
  const getUserPaymentMethods = (userId: string): PaymentMethod[] => {
    return paymentMethods;
  };
  // Get split payment by booking
  const getSplitPaymentByBooking = (bookingId: string): SplitPayment | undefined => {
    return splitPayments.find(sp => sp.bookingId === bookingId);
  };
  // Get user instant payouts
  const getUserInstantPayouts = (userId: string): InstantPayout[] => {
    return instantPayouts.filter(p => p.userId === userId);
  };
  // Calculate instant payout details
  const calculateInstantPayoutDetails = (amount: number) => {
    const fee = Math.round(amount * INSTANT_PAYOUT_FEE);
    const netAmount = amount - fee;
    const standardPayoutDate = new Date();
    standardPayoutDate.setDate(standardPayoutDate.getDate() + STANDARD_PAYOUT_DAYS);
    return {
      amount,
      fee,
      netAmount,
      feePercentage: INSTANT_PAYOUT_FEE * 100,
      standardPayoutDate,
      instantArrival: '30 minutes'
    };
  };
  return {
    paymentMethods,
    splitPayments,
    instantPayouts,
    addPaymentMethod,
    removePaymentMethod,
    setDefaultPaymentMethod,
    createSplitPayment,
    payDeposit,
    payBalance,
    requestInstantPayout,
    getUserPaymentMethods,
    getSplitPaymentByBooking,
    getUserInstantPayouts,
    calculateInstantPayoutDetails,
    PAYMENT_METHOD_INFO,
    INSTANT_PAYOUT_FEE
  };
}