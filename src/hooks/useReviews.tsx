import React, { useCallback, useState } from 'react';
import { mockReviews, Review, calculateReviewStats } from '../data/mockReviews';
export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const getReviewsForUser = useCallback((userId: string, userType: 'artist' | 'promoter') => {
    return reviews.filter(r => r.revieweeId === userId && r.revieweeType === userType);
  }, [reviews]);
  const getReviewForShow = useCallback((showId: string, reviewerId: string) => {
    return reviews.find(r => r.showId === showId && r.reviewerId === reviewerId);
  }, [reviews]);
  const getUserStats = useCallback((userId: string, userType: 'artist' | 'promoter') => {
    return calculateReviewStats(userId, userType);
  }, [reviews]);
  const submitReview = useCallback((reviewData: Omit<Review, 'id' | 'createdAt' | 'helpful' | 'notHelpful'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `r${Date.now()}`,
      createdAt: new Date().toISOString(),
      helpful: 0,
      notHelpful: 0
    };
    setReviews(prev => [...prev, newReview]);
    return newReview;
  }, []);
  const addResponse = useCallback((reviewId: string, responseText: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? {
      ...r,
      response: {
        text: responseText,
        createdAt: new Date().toISOString()
      }
    } : r));
  }, []);
  const markHelpful = useCallback((reviewId: string, isHelpful: boolean) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? {
      ...r,
      helpful: isHelpful ? r.helpful + 1 : r.helpful,
      notHelpful: !isHelpful ? r.notHelpful + 1 : r.notHelpful
    } : r));
  }, []);
  const canReview = useCallback((showId: string, reviewerId: string) => {
    // Check if user has already reviewed this show
    const existingReview = reviews.find(r => r.showId === showId && r.reviewerId === reviewerId);
    return !existingReview;
  }, [reviews]);
  return {
    reviews,
    getReviewsForUser,
    getReviewForShow,
    getUserStats,
    submitReview,
    addResponse,
    markHelpful,
    canReview
  };
}