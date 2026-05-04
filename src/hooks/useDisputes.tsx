import React, { useCallback, useState } from 'react';
import { mockDisputes, Dispute, DisputeStatus, DisputeMessage } from '../data/mockDisputes';
export function useDisputes() {
  const [disputes, setDisputes] = useState<Dispute[]>(mockDisputes);
  const getDisputesForUser = useCallback((userId: string) => {
    return disputes.filter(d => d.filedBy === userId || d.againstUserId === userId);
  }, [disputes]);
  const getDisputeById = useCallback((disputeId: string) => {
    return disputes.find(d => d.id === disputeId);
  }, [disputes]);
  const getOpenDisputesCount = useCallback((userId: string) => {
    return disputes.filter(d => (d.filedBy === userId || d.againstUserId === userId) && (d.status === 'open' || d.status === 'under_review')).length;
  }, [disputes]);
  const fileDispute = useCallback((disputeData: Omit<Dispute, 'id' | 'filedAt' | 'lastUpdated' | 'status' | 'messages'>) => {
    const newDispute: Dispute = {
      ...disputeData,
      id: `disp${Date.now()}`,
      status: 'open',
      filedAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      messages: []
    };
    setDisputes(prev => [...prev, newDispute]);
    return newDispute;
  }, []);
  const addDisputeMessage = useCallback((disputeId: string, message: Omit<DisputeMessage, 'id' | 'timestamp'>) => {
    setDisputes(prev => prev.map(d => d.id === disputeId ? {
      ...d,
      messages: [...d.messages, {
        ...message,
        id: `msg${Date.now()}`,
        timestamp: new Date().toISOString()
      }],
      lastUpdated: new Date().toISOString()
    } : d));
  }, []);
  const updateDisputeStatus = useCallback((disputeId: string, status: DisputeStatus, resolution?: string, resolutionNotes?: string) => {
    setDisputes(prev => prev.map(d => d.id === disputeId ? {
      ...d,
      status,
      resolution: resolution as any,
      resolutionNotes,
      lastUpdated: new Date().toISOString(),
      resolvedAt: status === 'resolved' || status === 'closed' ? new Date().toISOString() : d.resolvedAt
    } : d));
  }, []);
  const getAllDisputes = useCallback(() => {
    return disputes;
  }, [disputes]);
  const getPendingDisputes = useCallback(() => {
    return disputes.filter(d => d.status === 'open' || d.status === 'under_review');
  }, [disputes]);
  return {
    disputes,
    getDisputesForUser,
    getDisputeById,
    getOpenDisputesCount,
    fileDispute,
    addDisputeMessage,
    updateDisputeStatus,
    getAllDisputes,
    getPendingDisputes
  };
}