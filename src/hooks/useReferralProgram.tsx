import React, { useState, useRef } from 'react';
export interface Referral {
  id: string;
  referrerId: string;
  referredUserId?: string;
  referredEmail: string;
  status: 'pending' | 'signed_up' | 'converted' | 'expired';
  rewardAmount: number;
  rewardType: 'credit' | 'cash' | 'revenue_share';
  createdAt: Date;
  convertedAt?: Date;
  expiresAt: Date;
}
export interface ReferralReward {
  id: string;
  userId: string;
  referralId: string;
  amount: number;
  type: 'credit' | 'cash';
  status: 'pending' | 'paid' | 'cancelled';
  paidAt?: Date;
}
export interface AffiliatePartner {
  id: string;
  name: string;
  type: 'venue' | 'music_school' | 'influencer' | 'other';
  email: string;
  commissionRate: number; // percentage
  revenueShare?: number; // percentage for venue partnerships
  totalReferrals: number;
  totalRevenue: number;
  status: 'active' | 'pending' | 'paused';
  joinedAt: Date;
}
export const REFERRAL_TIERS = {
  artist_free_to_paid: 20,
  artist_direct_paid: 50,
  promoter_paid: 30 // $30 credit for promoter paid signup
};
export const VENUE_PARTNERSHIP = {
  revenueShareRate: 0.15,
  minimumPayout: 100 // Minimum $100 before payout
};
export const MUSIC_SCHOOL_LICENSING = {
  studentTiers: [{
    min: 1,
    max: 50,
    pricePerStudent: 15
  }, {
    min: 51,
    max: 200,
    pricePerStudent: 12
  }, {
    min: 201,
    max: 500,
    pricePerStudent: 10
  }, {
    min: 501,
    max: Infinity,
    pricePerStudent: 8
  }],
  features: ['Full platform access for all students', 'Dedicated school portal', 'Progress tracking & analytics', 'Instructor dashboard', 'Bulk user management', 'Custom branding options', 'Priority support']
};
export function useReferralProgram() {
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [rewards, setRewards] = useState<ReferralReward[]>([]);
  const [affiliates, setAffiliates] = useState<AffiliatePartner[]>([]);
  const generateReferralCode = (userId: string): string => {
    return `REF${userId.substring(0, 6).toUpperCase()}${Date.now().toString(36).toUpperCase()}`;
  };
  const createReferral = (referrerId: string, referredEmail: string, rewardAmount: number = REFERRAL_TIERS.artist_free_to_paid): Referral => {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30); // 30 days to convert
    const referral: Referral = {
      id: Date.now().toString(),
      referrerId,
      referredEmail,
      status: 'pending',
      rewardAmount,
      rewardType: 'credit',
      createdAt: new Date(),
      expiresAt
    };
    setReferrals(prev => [...prev, referral]);
    return referral;
  };
  const convertReferral = (referralId: string, referredUserId: string, isPaidSignup: boolean = false) => {
    setReferrals(prev => prev.map(ref => {
      if (ref.id === referralId) {
        const rewardAmount = isPaidSignup ? REFERRAL_TIERS.artist_direct_paid : REFERRAL_TIERS.artist_free_to_paid;
        // Create reward
        const reward: ReferralReward = {
          id: Date.now().toString(),
          userId: ref.referrerId,
          referralId: ref.id,
          amount: rewardAmount,
          type: 'credit',
          status: 'pending'
        };
        setRewards(prev => [...prev, reward]);
        return {
          ...ref,
          referredUserId,
          status: 'converted' as const,
          convertedAt: new Date(),
          rewardAmount
        };
      }
      return ref;
    }));
  };
  const getUserReferrals = (userId: string): Referral[] => {
    return referrals.filter(r => r.referrerId === userId);
  };
  const getUserRewards = (userId: string): ReferralReward[] => {
    return rewards.filter(r => r.userId === userId);
  };
  const getTotalEarnings = (userId: string): number => {
    return rewards.filter(r => r.userId === userId && r.status === 'paid').reduce((sum, r) => sum + r.amount, 0);
  };
  const getPendingEarnings = (userId: string): number => {
    return rewards.filter(r => r.userId === userId && r.status === 'pending').reduce((sum, r) => sum + r.amount, 0);
  };
  // Affiliate Partner Management
  const createAffiliatePartner = (name: string, type: AffiliatePartner['type'], email: string, commissionRate: number, revenueShare?: number): AffiliatePartner => {
    const partner: AffiliatePartner = {
      id: Date.now().toString(),
      name,
      type,
      email,
      commissionRate,
      revenueShare,
      totalReferrals: 0,
      totalRevenue: 0,
      status: 'pending',
      joinedAt: new Date()
    };
    setAffiliates(prev => [...prev, partner]);
    return partner;
  };
  const calculateMusicSchoolPrice = (studentCount: number): number => {
    const tier = MUSIC_SCHOOL_LICENSING.studentTiers.find(t => studentCount >= t.min && studentCount <= t.max);
    return tier ? studentCount * tier.pricePerStudent : 0;
  };
  return {
    referrals,
    rewards,
    affiliates,
    generateReferralCode,
    createReferral,
    convertReferral,
    getUserReferrals,
    getUserRewards,
    getTotalEarnings,
    getPendingEarnings,
    createAffiliatePartner,
    calculateMusicSchoolPrice,
    REFERRAL_TIERS,
    VENUE_PARTNERSHIP,
    MUSIC_SCHOOL_LICENSING
  };
}