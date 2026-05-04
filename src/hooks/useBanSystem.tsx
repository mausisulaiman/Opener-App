import React, { useEffect, useState } from 'react';
export interface BanRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userType: 'artist' | 'promoter';
  // Ban details
  status: 'active' | 'appealed' | 'lifted' | 'expired';
  banType: 'temporary' | 'permanent';
  reason: BanReason;
  description: string;
  // Violations
  violations: Violation[];
  totalViolations: number;
  // Dates
  bannedAt: Date;
  expiresAt?: Date;
  liftedAt?: Date;
  // Admin info
  bannedBy: string;
  bannedByName: string;
  liftedBy?: string;
  liftedReason?: string;
  // Appeal
  appealStatus?: 'pending' | 'approved' | 'rejected';
  appealSubmittedAt?: Date;
  appealReason?: string;
  appealResponse?: string;
  appealReviewedAt?: Date;
  appealReviewedBy?: string;
}
export type BanReason = 'spam' | 'harassment' | 'fraud' | 'fake_profile' | 'no_show_pattern' | 'payment_fraud' | 'terms_violation' | 'inappropriate_content' | 'bot_activity' | 'multiple_accounts' | 'other';
export interface Violation {
  id: string;
  type: BanReason;
  description: string;
  reportedBy?: string;
  reportedAt: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
  evidence?: string[];
}
export interface UnbanRequest {
  id: string;
  banId: string;
  userId: string;
  userName: string;
  reason: string;
  additionalInfo?: string;
  submittedAt: Date;
  status: 'pending' | 'approved' | 'rejected';
  reviewedAt?: Date;
  reviewedBy?: string;
  reviewNotes?: string;
}
export interface BanWarning {
  id: string;
  userId: string;
  reason: string;
  description: string;
  issuedAt: Date;
  issuedBy: string;
  acknowledged: boolean;
  acknowledgedAt?: Date;
}
// Ban thresholds
export const BAN_THRESHOLDS = {
  spam_reports: 3,
  harassment_reports: 2,
  no_shows: 5,
  fraud_reports: 1,
  warnings: 3 // 3 warnings = temporary ban
};
// Ban durations (in days)
export const BAN_DURATIONS = {
  first_offense: 7,
  second_offense: 30,
  third_offense: 90,
  severe_offense: 365,
  permanent: -1
};
export function useBanSystem() {
  const [bans, setBans] = useState<BanRecord[]>([]);
  const [unbanRequests, setUnbanRequests] = useState<UnbanRequest[]>([]);
  const [warnings, setWarnings] = useState<BanWarning[]>([]);
  useEffect(() => {
    loadMockData();
  }, []);
  const loadMockData = () => {
    // Mock ban records
    const mockBans: BanRecord[] = [{
      id: 'ban-1',
      userId: 'u999',
      userName: 'Suspicious User',
      userEmail: 'suspicious@example.com',
      userType: 'artist',
      status: 'active',
      banType: 'permanent',
      reason: 'spam',
      description: 'Sent mass spam messages to 50+ promoters',
      violations: [{
        id: 'v1',
        type: 'spam',
        description: 'Sent identical messages to 50 promoters',
        reportedAt: new Date('2024-03-01'),
        severity: 'critical'
      }, {
        id: 'v2',
        type: 'spam',
        description: 'Created multiple fake applications',
        reportedAt: new Date('2024-03-02'),
        severity: 'high'
      }],
      totalViolations: 2,
      bannedAt: new Date('2024-03-02'),
      bannedBy: 'admin-1',
      bannedByName: 'Admin Team'
    }, {
      id: 'ban-2',
      userId: 'u888',
      userName: 'John Smith',
      userEmail: 'john@example.com',
      userType: 'promoter',
      status: 'appealed',
      banType: 'temporary',
      reason: 'payment_fraud',
      description: 'Multiple failed payment attempts with different cards',
      violations: [{
        id: 'v3',
        type: 'payment_fraud',
        description: '5 failed payments in 1 hour with different cards',
        reportedAt: new Date('2024-03-05'),
        severity: 'critical'
      }],
      totalViolations: 1,
      bannedAt: new Date('2024-03-05'),
      expiresAt: new Date('2024-04-05'),
      bannedBy: 'admin-1',
      bannedByName: 'Admin Team',
      appealStatus: 'pending',
      appealSubmittedAt: new Date('2024-03-10'),
      appealReason: 'My card was stolen and I reported it to my bank. I have since updated my payment method.'
    }];
    setBans(mockBans);
    // Mock unban requests
    const mockUnbanRequests: UnbanRequest[] = [{
      id: 'unban-1',
      banId: 'ban-2',
      userId: 'u888',
      userName: 'John Smith',
      reason: 'Payment issue resolved',
      additionalInfo: 'I have contacted my bank and verified my new payment method. The previous issues were due to a stolen card.',
      submittedAt: new Date('2024-03-10'),
      status: 'pending'
    }];
    setUnbanRequests(mockUnbanRequests);
    // Mock warnings
    const mockWarnings: BanWarning[] = [{
      id: 'warn-1',
      userId: 'u777',
      reason: 'Late cancellation',
      description: 'Cancelled show within 24 hours of performance',
      issuedAt: new Date('2024-03-01'),
      issuedBy: 'admin-1',
      acknowledged: true,
      acknowledgedAt: new Date('2024-03-02')
    }];
    setWarnings(mockWarnings);
  };
  // Check if user is banned
  const isUserBanned = (userId: string): boolean => {
    return bans.some(ban => ban.userId === userId && ban.status === 'active' && (ban.banType === 'permanent' || ban.expiresAt && ban.expiresAt > new Date()));
  };
  // Get ban record for user
  const getUserBan = (userId: string): BanRecord | null => {
    return bans.find(ban => ban.userId === userId && ban.status === 'active' && (ban.banType === 'permanent' || ban.expiresAt && ban.expiresAt > new Date())) || null;
  };
  // Create ban
  const banUser = async (userId: string, userName: string, userEmail: string, userType: 'artist' | 'promoter', reason: BanReason, description: string, violations: Violation[], banType: 'temporary' | 'permanent', duration?: number,
  // days
  bannedBy: string = 'admin-1', bannedByName: string = 'Admin Team'): Promise<BanRecord> => {
    const expiresAt = banType === 'temporary' && duration ? new Date(Date.now() + duration * 24 * 60 * 60 * 1000) : undefined;
    const newBan: BanRecord = {
      id: `ban-${Date.now()}`,
      userId,
      userName,
      userEmail,
      userType,
      status: 'active',
      banType,
      reason,
      description,
      violations,
      totalViolations: violations.length,
      bannedAt: new Date(),
      expiresAt,
      bannedBy,
      bannedByName
    };
    setBans(prev => [...prev, newBan]);
    return newBan;
  };
  // Lift ban
  const liftBan = async (banId: string, liftedBy: string, liftedReason: string) => {
    setBans(prev => prev.map(ban => ban.id === banId ? {
      ...ban,
      status: 'lifted' as const,
      liftedAt: new Date(),
      liftedBy,
      liftedReason
    } : ban));
  };
  // Submit unban request
  const submitUnbanRequest = async (banId: string, userId: string, userName: string, reason: string, additionalInfo?: string): Promise<UnbanRequest> => {
    const request: UnbanRequest = {
      id: `unban-${Date.now()}`,
      banId,
      userId,
      userName,
      reason,
      additionalInfo,
      submittedAt: new Date(),
      status: 'pending'
    };
    setUnbanRequests(prev => [...prev, request]);
    // Update ban record to show appeal
    setBans(prev => prev.map(ban => ban.id === banId ? {
      ...ban,
      status: 'appealed' as const,
      appealStatus: 'pending' as const,
      appealSubmittedAt: new Date(),
      appealReason: reason
    } : ban));
    return request;
  };
  // Review unban request
  const reviewUnbanRequest = async (requestId: string, approved: boolean, reviewedBy: string, reviewNotes: string) => {
    const request = unbanRequests.find(r => r.id === requestId);
    if (!request) return;
    setUnbanRequests(prev => prev.map(r => r.id === requestId ? {
      ...r,
      status: approved ? 'approved' as const : 'rejected' as const,
      reviewedAt: new Date(),
      reviewedBy,
      reviewNotes
    } : r));
    // Update ban record
    setBans(prev => prev.map(ban => ban.id === request.banId ? {
      ...ban,
      status: approved ? 'lifted' as const : 'active' as const,
      appealStatus: approved ? 'approved' as const : 'rejected' as const,
      appealResponse: reviewNotes,
      appealReviewedAt: new Date(),
      appealReviewedBy: reviewedBy,
      liftedAt: approved ? new Date() : undefined,
      liftedBy: approved ? reviewedBy : undefined,
      liftedReason: approved ? 'Appeal approved' : undefined
    } : ban));
  };
  // Issue warning
  const issueWarning = async (userId: string, reason: string, description: string, issuedBy: string = 'admin-1'): Promise<BanWarning> => {
    const warning: BanWarning = {
      id: `warn-${Date.now()}`,
      userId,
      reason,
      description,
      issuedAt: new Date(),
      issuedBy,
      acknowledged: false
    };
    setWarnings(prev => [...prev, warning]);
    // Check if user has reached warning threshold
    const userWarnings = warnings.filter(w => w.userId === userId);
    if (userWarnings.length + 1 >= BAN_THRESHOLDS.warnings) {
      // Auto-ban after 3 warnings
      await banUser(userId, 'User Name',
      // Would be fetched from user data
      'user@example.com', 'artist', 'terms_violation', `Exceeded warning threshold (${BAN_THRESHOLDS.warnings} warnings)`, userWarnings.map(w => ({
        id: w.id,
        type: 'terms_violation' as BanReason,
        description: w.description,
        reportedAt: w.issuedAt,
        severity: 'medium' as const
      })), 'temporary', BAN_DURATIONS.first_offense);
    }
    return warning;
  };
  // Acknowledge warning
  const acknowledgeWarning = async (warningId: string) => {
    setWarnings(prev => prev.map(w => w.id === warningId ? {
      ...w,
      acknowledged: true,
      acknowledgedAt: new Date()
    } : w));
  };
  // Get user warnings
  const getUserWarnings = (userId: string): BanWarning[] => {
    return warnings.filter(w => w.userId === userId);
  };
  // Get user violations
  const getUserViolations = (userId: string): Violation[] => {
    const userBans = bans.filter(b => b.userId === userId);
    return userBans.flatMap(b => b.violations);
  };
  // Check if user should be auto-banned
  const checkAutoBan = async (userId: string, violationType: BanReason): Promise<boolean> => {
    const violations = getUserViolations(userId);
    const typeViolations = violations.filter(v => v.type === violationType);
    let threshold = 0;
    switch (violationType) {
      case 'spam':
        threshold = BAN_THRESHOLDS.spam_reports;
        break;
      case 'harassment':
        threshold = BAN_THRESHOLDS.harassment_reports;
        break;
      case 'fraud':
      case 'payment_fraud':
        threshold = BAN_THRESHOLDS.fraud_reports;
        break;
      default:
        return false;
    }
    if (typeViolations.length >= threshold) {
      await banUser(userId, 'User Name', 'user@example.com', 'artist', violationType, `Exceeded ${violationType} threshold (${threshold} reports)`, typeViolations, violationType === 'fraud' || violationType === 'payment_fraud' ? 'permanent' : 'temporary', BAN_DURATIONS.first_offense);
      return true;
    }
    return false;
  };
  // Get pending unban requests
  const getPendingUnbanRequests = (): UnbanRequest[] => {
    return unbanRequests.filter(r => r.status === 'pending');
  };
  // Get active bans
  const getActiveBans = (): BanRecord[] => {
    return bans.filter(ban => ban.status === 'active' && (ban.banType === 'permanent' || ban.expiresAt && ban.expiresAt > new Date()));
  };
  return {
    bans,
    unbanRequests,
    warnings,
    isUserBanned,
    getUserBan,
    banUser,
    liftBan,
    submitUnbanRequest,
    reviewUnbanRequest,
    issueWarning,
    acknowledgeWarning,
    getUserWarnings,
    getUserViolations,
    checkAutoBan,
    getPendingUnbanRequests,
    getActiveBans,
    BAN_THRESHOLDS,
    BAN_DURATIONS
  };
}