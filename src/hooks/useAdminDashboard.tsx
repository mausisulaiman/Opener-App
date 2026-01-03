import React, { useEffect, useState } from 'react';
export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'moderator' | 'support';
  permissions: string[];
  createdAt: Date;
  lastLogin?: Date;
}
export interface PlatformUser {
  id: string;
  email: string;
  name: string;
  type: 'artist' | 'promoter';
  status: 'active' | 'suspended' | 'banned';
  verified: boolean;
  createdAt: Date;
  lastActive?: Date;
  totalBookings: number;
  totalRevenue: number;
  flagCount: number;
  riskScore: number;
}
export interface ContentFlag {
  id: string;
  contentType: 'opening' | 'profile' | 'review' | 'message';
  contentId: string;
  reportedBy: string;
  reason: 'spam' | 'inappropriate' | 'fraud' | 'harassment' | 'other';
  description: string;
  status: 'pending' | 'reviewing' | 'resolved' | 'dismissed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: Date;
  reviewedBy?: string;
  reviewedAt?: Date;
  action?: 'none' | 'warning' | 'content_removed' | 'user_suspended' | 'user_banned';
}
export interface PlatformMetrics {
  users: {
    total: number;
    active: number;
    new: number;
    churn: number;
    artists: number;
    promoters: number;
  };
  bookings: {
    total: number;
    completed: number;
    cancelled: number;
    pending: number;
    averageValue: number;
  };
  revenue: {
    mrr: number;
    arr: number;
    totalRevenue: number;
    transactionFees: number;
    subscriptions: number;
    addOns: number;
  };
  engagement: {
    dau: number;
    mau: number;
    avgSessionDuration: number;
    avgApplicationsPerUser: number;
  };
}
export interface RevenueMetrics {
  mrr: number;
  mrrGrowth: number;
  arr: number;
  churnRate: number;
  ltv: number;
  cac: number;
  ltvCacRatio: number;
  byTier: {
    free: number;
    basic: number;
    pro: number;
    enterprise: number;
  };
  bySource: {
    subscriptions: number;
    transactionFees: number;
    insurance: number;
    legal: number;
    credits: number;
    featured: number;
  };
}
export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  message: string;
  category: 'technical' | 'billing' | 'account' | 'booking' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'waiting' | 'resolved' | 'closed';
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
  responses: {
    id: string;
    from: 'user' | 'admin';
    message: string;
    createdAt: Date;
  }[];
}
export interface FraudAlert {
  id: string;
  userId: string;
  userName: string;
  type: 'payment_fraud' | 'fake_profile' | 'bot_activity' | 'multiple_accounts' | 'suspicious_pattern';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  indicators: string[];
  riskScore: number;
  status: 'new' | 'investigating' | 'confirmed' | 'false_positive';
  createdAt: Date;
  investigatedBy?: string;
  investigatedAt?: Date;
  action?: 'none' | 'flag' | 'suspend' | 'ban';
}
export function useAdminDashboard() {
  const [metrics, setMetrics] = useState<PlatformMetrics | null>(null);
  const [revenueMetrics, setRevenueMetrics] = useState<RevenueMetrics | null>(null);
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [contentFlags, setContentFlags] = useState<ContentFlag[]>([]);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([]);
  const [fraudAlerts, setFraudAlerts] = useState<FraudAlert[]>([]);
  // Load data
  useEffect(() => {
    loadMetrics();
    loadRevenueMetrics();
    loadUsers();
    loadContentFlags();
    loadSupportTickets();
    loadFraudAlerts();
  }, []);
  // Load platform metrics
  const loadMetrics = () => {
    const mockMetrics: PlatformMetrics = {
      users: {
        total: 15420,
        active: 8750,
        new: 342,
        churn: 125,
        artists: 9250,
        promoters: 6170
      },
      bookings: {
        total: 4580,
        completed: 3920,
        cancelled: 340,
        pending: 320,
        averageValue: 485
      },
      revenue: {
        mrr: 187500,
        arr: 2250000,
        totalRevenue: 2850000,
        transactionFees: 458000,
        subscriptions: 1350000,
        addOns: 602000
      },
      engagement: {
        dau: 3200,
        mau: 8750,
        avgSessionDuration: 18.5,
        avgApplicationsPerUser: 12.3
      }
    };
    setMetrics(mockMetrics);
  };
  // Load revenue metrics
  const loadRevenueMetrics = () => {
    const mockRevenue: RevenueMetrics = {
      mrr: 187500,
      mrrGrowth: 12.5,
      arr: 2250000,
      churnRate: 4.2,
      ltv: 1850,
      cac: 125,
      ltvCacRatio: 14.8,
      byTier: {
        free: 0,
        basic: 45000,
        pro: 98000,
        enterprise: 44500
      },
      bySource: {
        subscriptions: 187500,
        transactionFees: 38000,
        insurance: 6000,
        legal: 15650,
        credits: 6000,
        featured: 12500
      }
    };
    setRevenueMetrics(mockRevenue);
  };
  // Load users
  const loadUsers = () => {
    const mockUsers: PlatformUser[] = [{
      id: '1',
      email: 'sarah.chen@example.com',
      name: 'Sarah Chen',
      type: 'artist',
      status: 'active',
      verified: true,
      createdAt: new Date('2024-01-15'),
      lastActive: new Date(),
      totalBookings: 24,
      totalRevenue: 12500,
      flagCount: 0,
      riskScore: 5
    }, {
      id: '2',
      email: 'suspicious@example.com',
      name: 'John Doe',
      type: 'artist',
      status: 'active',
      verified: false,
      createdAt: new Date(),
      lastActive: new Date(),
      totalBookings: 0,
      totalRevenue: 0,
      flagCount: 3,
      riskScore: 85
    }];
    setUsers(mockUsers);
  };
  // Load content flags
  const loadContentFlags = () => {
    const mockFlags: ContentFlag[] = [{
      id: '1',
      contentType: 'opening',
      contentId: 'opening-123',
      reportedBy: 'user-456',
      reason: 'spam',
      description: 'This opening looks like spam, asking for money upfront',
      status: 'pending',
      priority: 'high',
      createdAt: new Date(Date.now() - 1000 * 60 * 30)
    }, {
      id: '2',
      contentType: 'review',
      contentId: 'review-789',
      reportedBy: 'user-101',
      reason: 'harassment',
      description: 'Contains personal attacks and offensive language',
      status: 'reviewing',
      priority: 'critical',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2)
    }];
    setContentFlags(mockFlags);
  };
  // Load support tickets
  const loadSupportTickets = () => {
    const mockTickets: SupportTicket[] = [{
      id: '1',
      userId: 'user-123',
      userName: 'Sarah Chen',
      subject: 'Payment not received',
      message: "I completed a show 3 days ago but haven't received payment yet",
      category: 'billing',
      priority: 'high',
      status: 'in_progress',
      assignedTo: 'admin-1',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4),
      updatedAt: new Date(Date.now() - 1000 * 60 * 30),
      responses: [{
        id: 'r1',
        from: 'admin',
        message: "I'm looking into this for you. Can you provide the booking ID?",
        createdAt: new Date(Date.now() - 1000 * 60 * 60)
      }]
    }];
    setSupportTickets(mockTickets);
  };
  // Load fraud alerts
  const loadFraudAlerts = () => {
    const mockAlerts: FraudAlert[] = [{
      id: '1',
      userId: 'user-999',
      userName: 'Suspicious User',
      type: 'bot_activity',
      severity: 'high',
      description: 'User created 50 applications in 10 minutes',
      indicators: ['Rapid application creation', 'Identical messages', 'No profile information', 'New account'],
      riskScore: 92,
      status: 'new',
      createdAt: new Date(Date.now() - 1000 * 60 * 15)
    }, {
      id: '2',
      userId: 'user-888',
      userName: 'John Smith',
      type: 'payment_fraud',
      severity: 'critical',
      description: 'Multiple failed payment attempts with different cards',
      indicators: ['5 failed payments in 1 hour', 'Different card numbers', 'VPN detected', 'Mismatched billing address'],
      riskScore: 98,
      status: 'investigating',
      createdAt: new Date(Date.now() - 1000 * 60 * 60),
      investigatedBy: 'admin-1'
    }];
    setFraudAlerts(mockAlerts);
  };
  // User management actions
  const suspendUser = async (userId: string, reason: string, duration?: number) => {
    setUsers(prev => prev.map(u => u.id === userId ? {
      ...u,
      status: 'suspended' as const
    } : u));
  };
  const banUser = async (userId: string, reason: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? {
      ...u,
      status: 'banned' as const
    } : u));
  };
  const verifyUser = async (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? {
      ...u,
      verified: true
    } : u));
  };
  const reinstateUser = async (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? {
      ...u,
      status: 'active' as const
    } : u));
  };
  // Content moderation actions
  const reviewFlag = async (flagId: string, action: ContentFlag['action'], notes: string) => {
    setContentFlags(prev => prev.map(f => f.id === flagId ? {
      ...f,
      status: 'resolved' as const,
      action,
      reviewedBy: 'admin-1',
      reviewedAt: new Date()
    } : f));
  };
  const dismissFlag = async (flagId: string, reason: string) => {
    setContentFlags(prev => prev.map(f => f.id === flagId ? {
      ...f,
      status: 'dismissed' as const,
      reviewedBy: 'admin-1',
      reviewedAt: new Date()
    } : f));
  };
  // Support ticket actions
  const assignTicket = async (ticketId: string, adminId: string) => {
    setSupportTickets(prev => prev.map(t => t.id === ticketId ? {
      ...t,
      assignedTo: adminId,
      status: 'in_progress' as const
    } : t));
  };
  const respondToTicket = async (ticketId: string, message: string) => {
    setSupportTickets(prev => prev.map(t => t.id === ticketId ? {
      ...t,
      responses: [...t.responses, {
        id: Date.now().toString(),
        from: 'admin' as const,
        message,
        createdAt: new Date()
      }],
      updatedAt: new Date()
    } : t));
  };
  const closeTicket = async (ticketId: string) => {
    setSupportTickets(prev => prev.map(t => t.id === ticketId ? {
      ...t,
      status: 'closed' as const,
      updatedAt: new Date()
    } : t));
  };
  // Fraud detection actions
  const investigateFraud = async (alertId: string, adminId: string) => {
    setFraudAlerts(prev => prev.map(a => a.id === alertId ? {
      ...a,
      status: 'investigating' as const,
      investigatedBy: adminId,
      investigatedAt: new Date()
    } : a));
  };
  const confirmFraud = async (alertId: string, action: FraudAlert['action']) => {
    setFraudAlerts(prev => prev.map(a => a.id === alertId ? {
      ...a,
      status: 'confirmed' as const,
      action
    } : a));
  };
  const markFalsePositive = async (alertId: string) => {
    setFraudAlerts(prev => prev.map(a => a.id === alertId ? {
      ...a,
      status: 'false_positive' as const
    } : a));
  };
  return {
    metrics,
    revenueMetrics,
    users,
    contentFlags,
    supportTickets,
    fraudAlerts,
    // User management
    suspendUser,
    banUser,
    verifyUser,
    reinstateUser,
    // Content moderation
    reviewFlag,
    dismissFlag,
    // Support tickets
    assignTicket,
    respondToTicket,
    closeTicket,
    // Fraud detection
    investigateFraud,
    confirmFraud,
    markFalsePositive
  };
}