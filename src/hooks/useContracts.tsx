import React, { useCallback, useState } from 'react';
import { mockContracts, Contract, ContractSignature, isContractFullySigned, needsUserSignature } from '../data/mockContracts';
export function useContracts() {
  const [contracts, setContracts] = useState<Contract[]>(mockContracts);
  const getContractForShow = useCallback((showId: string) => {
    return contracts.find(c => c.showId === showId);
  }, [contracts]);
  const getContractsForUser = useCallback((userId: string) => {
    return contracts.filter(c => c.terms.artistId === userId || c.terms.promoterId === userId);
  }, [contracts]);
  const getPendingContracts = useCallback((userId: string) => {
    return contracts.filter(c => c.status === 'pending_signatures' && needsUserSignature(c, userId));
  }, [contracts]);
  const signContract = useCallback((contractId: string, userId: string, userName: string) => {
    const signature: ContractSignature = {
      userId,
      userName,
      signedAt: new Date().toISOString(),
      ipAddress: '192.168.1.1' // Mock IP
    };
    setContracts(prev => prev.map(c => {
      if (c.id !== contractId) return c;
      const isArtist = c.terms.artistId === userId;
      const updatedContract = {
        ...c,
        ...(isArtist ? {
          artistSignature: signature
        } : {
          promoterSignature: signature
        }),
        lastModified: new Date().toISOString()
      };
      // If both parties have signed, activate the contract
      if (isContractFullySigned(updatedContract)) {
        updatedContract.status = 'active';
        updatedContract.activatedAt = new Date().toISOString();
      }
      return updatedContract;
    }));
  }, []);
  const createContract = useCallback((contractData: Omit<Contract, 'id' | 'createdAt' | 'lastModified' | 'version'>) => {
    const newContract: Contract = {
      ...contractData,
      id: `contract${Date.now()}`,
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      version: 1
    };
    setContracts(prev => [...prev, newContract]);
    return newContract;
  }, []);
  const cancelContract = useCallback((contractId: string, reason: string) => {
    setContracts(prev => prev.map(c => c.id === contractId ? {
      ...c,
      status: 'cancelled',
      cancelledAt: new Date().toISOString(),
      cancellationReason: reason,
      lastModified: new Date().toISOString()
    } : c));
  }, []);
  const completeContract = useCallback((contractId: string) => {
    setContracts(prev => prev.map(c => c.id === contractId ? {
      ...c,
      status: 'completed',
      completedAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    } : c));
  }, []);
  const needsSignature = useCallback((contract: Contract, userId: string) => {
    return needsUserSignature(contract, userId);
  }, []);
  const isFullySigned = useCallback((contract: Contract) => {
    return isContractFullySigned(contract);
  }, []);
  return {
    contracts,
    getContractForShow,
    getContractsForUser,
    getPendingContracts,
    signContract,
    createContract,
    cancelContract,
    completeContract,
    needsSignature,
    isFullySigned
  };
}