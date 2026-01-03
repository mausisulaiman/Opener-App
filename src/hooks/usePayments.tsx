import React, { useCallback, useState } from 'react';
import { mockPayments, mockPaymentMethods, Payment, PaymentMethod, calculateRefund } from '../data/mockPayments';
export function usePayments() {
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(mockPaymentMethods);
  const getPaymentsForShow = useCallback((showId: string) => {
    return payments.filter(p => p.showId === showId);
  }, [payments]);
  const getPaymentsForUser = useCallback((userId: string) => {
    return payments.filter(p => p.fromUserId === userId || p.toUserId === userId);
  }, [payments]);
  const getTotalEarnings = useCallback((userId: string) => {
    return payments.filter(p => p.toUserId === userId && p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  }, [payments]);
  const getPendingPayments = useCallback((userId: string) => {
    return payments.filter(p => (p.fromUserId === userId || p.toUserId === userId) && (p.status === 'pending' || p.status === 'processing'));
  }, [payments]);
  const getEscrowPayments = useCallback((userId: string) => {
    return payments.filter(p => p.toUserId === userId && p.escrowStatus === 'held' && p.status === 'completed');
  }, [payments]);
  const processPayment = useCallback((paymentData: Omit<Payment, 'id' | 'createdAt' | 'status'>) => {
    const newPayment: Payment = {
      ...paymentData,
      id: `pay${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'processing'
    };
    setPayments(prev => [...prev, newPayment]);
    // Simulate payment processing
    setTimeout(() => {
      setPayments(prev => prev.map(p => p.id === newPayment.id ? {
        ...p,
        status: 'completed',
        completedAt: new Date().toISOString()
      } : p));
    }, 2000);
    return newPayment;
  }, []);
  const releaseEscrow = useCallback((paymentId: string) => {
    setPayments(prev => prev.map(p => p.id === paymentId ? {
      ...p,
      escrowStatus: 'released',
      completedAt: new Date().toISOString()
    } : p));
  }, []);
  const refundPayment = useCallback((paymentId: string, refundAmount: number, reason: string) => {
    setPayments(prev => prev.map(p => p.id === paymentId ? {
      ...p,
      status: 'refunded',
      refundAmount,
      refundReason: reason,
      refundedAt: new Date().toISOString()
    } : p));
  }, []);
  const addPaymentMethod = useCallback((method: Omit<PaymentMethod, 'id'>) => {
    const newMethod: PaymentMethod = {
      ...method,
      id: `pm${Date.now()}`
    };
    setPaymentMethods(prev => [...prev, newMethod]);
    return newMethod;
  }, []);
  const setDefaultPaymentMethod = useCallback((methodId: string) => {
    setPaymentMethods(prev => prev.map(m => ({
      ...m,
      isDefault: m.id === methodId
    })));
  }, []);
  const calculateCancellationRefund = useCallback((totalAmount: number, daysBeforeShow: number, isForceMajeure: boolean = false) => {
    return calculateRefund(totalAmount, daysBeforeShow, isForceMajeure);
  }, []);
  return {
    payments,
    paymentMethods,
    getPaymentsForShow,
    getPaymentsForUser,
    getTotalEarnings,
    getPendingPayments,
    getEscrowPayments,
    processPayment,
    releaseEscrow,
    refundPayment,
    addPaymentMethod,
    setDefaultPaymentMethod,
    calculateCancellationRefund
  };
}