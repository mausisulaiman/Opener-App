import React, { useState } from 'react';
export interface PublicProfile {
  userId: string;
  username: string;
  displayName: string;
  profileImage?: string;
  bio: string;
  genres: string[];
  location: string;
  verified: boolean;
  joinedDate: Date;
  stats: {
    totalShows: number;
    completedShows: number;
    cancelledShows: number;
    responseRate: number;
    averageRating: number;
    totalReviews: number;
  };
  badges: TrustBadge[];
  socialLinks?: {
    spotify?: string;
    instagram?: string;
    youtube?: string;
    website?: string;
  };
}
export interface TrustBadge {
  id: string;
  type: 'verified_booking' | 'response_rate' | 'attendance' | 'verified_artist' | 'top_rated';
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
  criteria: string;
}
export interface VenueReview {
  id: string;
  venueId: string;
  venueName: string;
  reviewerId: string;
  reviewerName: string;
  reviewerType: 'artist' | 'promoter';
  rating: number; // 1-5
  showDate: Date;
  verifiedAttendance: boolean;
  categories: {
    communication: number;
    payment: number;
    professionalism: number;
    venueQuality: number;
  };
  review: string;
  photos?: string[];
  helpful: number;
  createdAt: Date;
  response?: {
    text: string;
    respondedAt: Date;
  };
}
export interface AttendanceVerification {
  id: string;
  showId: string;
  userId: string;
  verificationType: 'qr_code' | 'geolocation' | 'manual' | 'ticket_stub';
  verifiedAt: Date;
  verifiedBy?: string;
  location?: {
    lat: number;
    lng: number;
  };
  metadata?: Record<string, any>;
}
export const TRUST_BADGES: Record<string, Omit<TrustBadge, 'id' | 'earnedAt'>> = {
  verified_booking: {
    type: 'verified_booking',
    name: 'Verified Booking',
    description: 'Completed and verified show attendance',
    icon: '✓',
    criteria: 'Complete a show with verified attendance'
  },
  response_rate_90: {
    type: 'response_rate',
    name: 'Quick Responder',
    description: '90%+ response rate within 24 hours',
    icon: '⚡',
    criteria: 'Maintain 90%+ response rate'
  },
  perfect_attendance: {
    type: 'attendance',
    name: 'Perfect Attendance',
    description: '10 shows without cancellation',
    icon: '🎯',
    criteria: 'Complete 10 shows without cancelling'
  },
  top_rated: {
    type: 'top_rated',
    name: 'Top Rated',
    description: '4.8+ average rating with 10+ reviews',
    icon: '⭐',
    criteria: 'Maintain 4.8+ rating with 10+ reviews'
  }
};
export function useTrustSystem() {
  const [profiles, setProfiles] = useState<PublicProfile[]>([]);
  const [reviews, setReviews] = useState<VenueReview[]>([]);
  const [verifications, setVerifications] = useState<AttendanceVerification[]>([]);
  // Public Profile Management
  const getPublicProfile = (userId: string): PublicProfile | undefined => {
    return profiles.find(p => p.userId === userId);
  };
  const updatePublicProfile = (userId: string, updates: Partial<PublicProfile>) => {
    setProfiles(prev => prev.map(p => p.userId === userId ? {
      ...p,
      ...updates
    } : p));
  };
  // Review Management
  const submitReview = async (review: Omit<VenueReview, 'id' | 'createdAt' | 'helpful'>): Promise<VenueReview> => {
    const newReview: VenueReview = {
      ...review,
      id: Date.now().toString(),
      createdAt: new Date(),
      helpful: 0
    };
    setReviews(prev => [...prev, newReview]);
    return newReview;
  };
  const getVenueReviews = (venueId: string): VenueReview[] => {
    return reviews.filter(r => r.venueId === venueId).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  };
  const getAverageVenueRating = (venueId: string): number => {
    const venueReviews = getVenueReviews(venueId);
    if (venueReviews.length === 0) return 0;
    const sum = venueReviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / venueReviews.length;
  };
  const markReviewHelpful = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? {
      ...r,
      helpful: r.helpful + 1
    } : r));
  };
  // Attendance Verification
  const verifyAttendance = async (showId: string, userId: string, verificationType: AttendanceVerification['verificationType'], metadata?: Record<string, any>): Promise<AttendanceVerification> => {
    const verification: AttendanceVerification = {
      id: Date.now().toString(),
      showId,
      userId,
      verificationType,
      verifiedAt: new Date(),
      metadata
    };
    setVerifications(prev => [...prev, verification]);
    // Award verified booking badge if first verification
    const userVerifications = verifications.filter(v => v.userId === userId);
    if (userVerifications.length === 0) {
      awardBadge(userId, 'verified_booking');
    }
    return verification;
  };
  const isAttendanceVerified = (showId: string, userId: string): boolean => {
    return verifications.some(v => v.showId === showId && v.userId === userId);
  };
  // Badge Management
  const awardBadge = (userId: string, badgeType: keyof typeof TRUST_BADGES) => {
    const badgeTemplate = TRUST_BADGES[badgeType];
    const newBadge: TrustBadge = {
      ...badgeTemplate,
      id: Date.now().toString(),
      earnedAt: new Date()
    };
    setProfiles(prev => prev.map(p => p.userId === userId ? {
      ...p,
      badges: [...p.badges, newBadge]
    } : p));
  };
  const checkAndAwardBadges = (userId: string) => {
    const profile = getPublicProfile(userId);
    if (!profile) return;
    // Check response rate badge
    if (profile.stats.responseRate >= 90) {
      const hasBadge = profile.badges.some(b => b.type === 'response_rate');
      if (!hasBadge) {
        awardBadge(userId, 'response_rate_90');
      }
    }
    // Check perfect attendance badge
    if (profile.stats.completedShows >= 10 && profile.stats.cancelledShows === 0) {
      const hasBadge = profile.badges.some(b => b.type === 'attendance');
      if (!hasBadge) {
        awardBadge(userId, 'perfect_attendance');
      }
    }
    // Check top rated badge
    if (profile.stats.averageRating >= 4.8 && profile.stats.totalReviews >= 10) {
      const hasBadge = profile.badges.some(b => b.type === 'top_rated');
      if (!hasBadge) {
        awardBadge(userId, 'top_rated');
      }
    }
  };
  // Calculate trust score (0-100)
  const calculateTrustScore = (userId: string): number => {
    const profile = getPublicProfile(userId);
    if (!profile) return 0;
    let score = 0;
    // Verified status (20 points)
    if (profile.verified) score += 20;
    // Response rate (20 points)
    score += profile.stats.responseRate / 100 * 20;
    // Completion rate (20 points)
    const completionRate = profile.stats.totalShows > 0 ? profile.stats.completedShows / profile.stats.totalShows : 0;
    score += completionRate * 20;
    // Average rating (20 points)
    score += profile.stats.averageRating / 5 * 20;
    // Badges (20 points)
    score += Math.min(profile.badges.length * 5, 20);
    return Math.round(score);
  };
  return {
    profiles,
    reviews,
    verifications,
    getPublicProfile,
    updatePublicProfile,
    submitReview,
    getVenueReviews,
    getAverageVenueRating,
    markReviewHelpful,
    verifyAttendance,
    isAttendanceVerified,
    awardBadge,
    checkAndAwardBadges,
    calculateTrustScore,
    TRUST_BADGES
  };
}