import React, { useState } from 'react';
export interface ApplicationCredit {
  id: string;
  userId: string;
  amount: number;
  purchaseDate: Date;
  expirationDate: Date;
  source: 'purchase' | 'bonus' | 'promotion' | 'referral';
  used: number;
  status: 'active' | 'expired' | 'depleted';
}
export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  validityDays: number;
  popular?: boolean;
  bonus?: number;
}
export const CREDIT_PACKAGES: CreditPackage[] = [{
  id: 'credits_5',
  name: '5 Application Credits',
  credits: 5,
  price: 15,
  validityDays: 30
}, {
  id: 'credits_15',
  name: '15 Application Credits',
  credits: 15,
  price: 39,
  validityDays: 60,
  bonus: 3,
  popular: true
}, {
  id: 'credits_30',
  name: '30 Application Credits',
  credits: 30,
  price: 69,
  validityDays: 90,
  bonus: 10
}];
export function useApplicationCredits() {
  const [credits, setCredits] = useState<ApplicationCredit[]>([]);
  const purchaseCredits = async (userId: string, packageId: string): Promise<ApplicationCredit> => {
    const pkg = CREDIT_PACKAGES.find(p => p.id === packageId);
    if (!pkg) throw new Error('Package not found');
    const totalCredits = pkg.credits + (pkg.bonus || 0);
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + pkg.validityDays);
    const newCredit: ApplicationCredit = {
      id: Date.now().toString(),
      userId,
      amount: totalCredits,
      purchaseDate: new Date(),
      expirationDate,
      source: 'purchase',
      used: 0,
      status: 'active'
    };
    setCredits(prev => [...prev, newCredit]);
    return newCredit;
  };
  const getUserCredits = (userId: string): ApplicationCredit[] => {
    return credits.filter(c => c.userId === userId && c.status === 'active').sort((a, b) => a.expirationDate.getTime() - b.expirationDate.getTime());
  };
  const getTotalAvailableCredits = (userId: string): number => {
    const userCredits = getUserCredits(userId);
    return userCredits.reduce((sum, c) => sum + (c.amount - c.used), 0);
  };
  const useCredit = (userId: string): boolean => {
    const userCredits = getUserCredits(userId);
    // Use credits from oldest (closest to expiration) first
    for (const credit of userCredits) {
      if (credit.used < credit.amount) {
        setCredits(prev => prev.map(c => c.id === credit.id ? {
          ...c,
          used: c.used + 1,
          status: c.used + 1 >= c.amount ? 'depleted' : 'active'
        } : c));
        return true;
      }
    }
    return false;
  };
  const addBonusCredits = (userId: string, amount: number, validityDays: number, source: 'bonus' | 'promotion' | 'referral' = 'bonus') => {
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + validityDays);
    const bonusCredit: ApplicationCredit = {
      id: Date.now().toString(),
      userId,
      amount,
      purchaseDate: new Date(),
      expirationDate,
      source,
      used: 0,
      status: 'active'
    };
    setCredits(prev => [...prev, bonusCredit]);
  };
  const checkExpiredCredits = () => {
    const now = new Date();
    setCredits(prev => prev.map(c => c.expirationDate < now && c.status === 'active' ? {
      ...c,
      status: 'expired'
    } : c));
  };
  return {
    credits,
    purchaseCredits,
    getUserCredits,
    getTotalAvailableCredits,
    useCredit,
    addBonusCredits,
    checkExpiredCredits,
    CREDIT_PACKAGES
  };
}