import React, { useCallback, useState } from 'react';
import { mockDeliveries, TechRiderDelivery, ReadReceipt } from '../data/mockTechRiderDelivery';
export function useTechRiderDelivery() {
  const [deliveries, setDeliveries] = useState<TechRiderDelivery[]>(mockDeliveries);
  const getDelivery = useCallback((showId: string) => {
    return deliveries.find(d => d.showId === showId);
  }, [deliveries]);
  const sendTechRider = useCallback((showId: string, techRiderId: string, recipients: {
    userId: string;
    name: string;
    role: string;
    email: string;
  }[]) => {
    const newDelivery: TechRiderDelivery = {
      id: `del${Date.now()}`,
      techRiderId,
      showId,
      sentTo: recipients,
      sentAt: new Date().toISOString(),
      readReceipts: [],
      status: 'pending'
    };
    setDeliveries(prev => [...prev, newDelivery]);
    return newDelivery;
  }, []);
  const markAsRead = useCallback((deliveryId: string, userId: string, userName: string, role: string) => {
    setDeliveries(prev => prev.map(d => {
      if (d.id !== deliveryId) return d;
      // Check if already read by this user
      if (d.readReceipts.some(r => r.userId === userId)) return d;
      const newReceipt: ReadReceipt = {
        userId,
        userName,
        role,
        readAt: new Date().toISOString()
      };
      const updatedReceipts = [...d.readReceipts, newReceipt];
      const allRead = d.sentTo.every(recipient => updatedReceipts.some(r => r.userId === recipient.userId));
      return {
        ...d,
        readReceipts: updatedReceipts,
        status: allRead ? 'read_by_all' : 'delivered'
      };
    }));
  }, []);
  return {
    getDelivery,
    sendTechRider,
    markAsRead
  };
}