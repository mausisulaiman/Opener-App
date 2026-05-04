import React, { useCallback, useState } from 'react';
import { mockVerifications, VerificationRequest, VerificationStatus } from '../data/mockVerifications';
export function useVerification() {
  const [verifications, setVerifications] = useState<VerificationRequest[]>(mockVerifications);
  const getVerificationForUser = useCallback((userId: string) => {
    return verifications.find(v => v.userId === userId);
  }, [verifications]);
  const getUserVerificationStatus = useCallback((userId: string): VerificationStatus | null => {
    const verification = getVerificationForUser(userId);
    return verification ? verification.status : null;
  }, [getVerificationForUser]);
  const submitVerificationRequest = useCallback((requestData: Omit<VerificationRequest, 'id' | 'submittedAt' | 'status'>) => {
    const newRequest: VerificationRequest = {
      ...requestData,
      id: `v${Date.now()}`,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    };
    setVerifications(prev => [...prev, newRequest]);
    return newRequest;
  }, []);
  const updateVerificationStatus = useCallback((verificationId: string, status: VerificationStatus, adminNotes?: string, rejectionReason?: string) => {
    setVerifications(prev => prev.map(v => v.id === verificationId ? {
      ...v,
      status,
      reviewedAt: new Date().toISOString(),
      adminNotes,
      rejectionReason
    } : v));
  }, []);
  const getPendingVerifications = useCallback(() => {
    return verifications.filter(v => v.status === 'pending');
  }, [verifications]);
  return {
    verifications,
    getVerificationForUser,
    getUserVerificationStatus,
    submitVerificationRequest,
    updateVerificationStatus,
    getPendingVerifications
  };
}