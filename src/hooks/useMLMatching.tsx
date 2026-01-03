import React, { useEffect, useState } from 'react';
export interface UserPreferences {
  userId: string;
  genres: string[];
  locations: string[];
  compensationRange: {
    min: number;
    max: number;
  };
  experienceLevel: string;
  venueTypes: string[];
  blacklist: string[]; // Opening IDs to never show
  whitelist: string[]; // Preferred promoter IDs
  hiddenGenres: string[]; // Genres to hide
  preferredDays: string[]; // Preferred days of week
}
export interface MatchFeedback {
  id: string;
  userId: string;
  openingId: string;
  matchScore: number;
  userRating: 'thumbs_up' | 'thumbs_down' | 'applied' | 'ignored';
  timestamp: Date;
  features: {
    genreMatch: number;
    locationMatch: number;
    compensationMatch: number;
    experienceMatch: number;
  };
}
export interface CollaborativeRecommendation {
  openingId: string;
  score: number;
  reason: string;
  similarUsers: string[];
  confidence: number;
}
export interface ABTestVariant {
  id: string;
  name: string;
  algorithm: 'rule_based' | 'ml_v1' | 'ml_v2' | 'collaborative';
  weight: number; // Percentage of users
  active: boolean;
  metrics: {
    impressions: number;
    applications: number;
    conversionRate: number;
    avgMatchScore: number;
    userSatisfaction: number;
  };
}
export interface MLModel {
  version: string;
  accuracy: number;
  lastTrained: Date;
  features: string[];
  weights: Record<string, number>;
}
export function useMLMatching(userId: string) {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [feedbackHistory, setFeedbackHistory] = useState<MatchFeedback[]>([]);
  const [collaborativeRecs, setCollaborativeRecs] = useState<CollaborativeRecommendation[]>([]);
  const [activeVariant, setActiveVariant] = useState<ABTestVariant | null>(null);
  const [mlModel, setMLModel] = useState<MLModel | null>(null);
  // Load user preferences and model
  useEffect(() => {
    loadPreferences();
    loadFeedbackHistory();
    loadMLModel();
    assignABTestVariant();
  }, [userId]);
  // Load user preferences
  const loadPreferences = () => {
    const mockPreferences: UserPreferences = {
      userId,
      genres: ['Rock', 'Alternative', 'Indie'],
      locations: ['Los Angeles', 'San Francisco', 'San Diego'],
      compensationRange: {
        min: 300,
        max: 800
      },
      experienceLevel: 'intermediate',
      venueTypes: ['club', 'theater', 'bar'],
      blacklist: ['opening-999'],
      whitelist: ['promoter-123', 'promoter-456'],
      hiddenGenres: ['Country', 'Classical'],
      preferredDays: ['Friday', 'Saturday']
    };
    setPreferences(mockPreferences);
  };
  // Load feedback history
  const loadFeedbackHistory = () => {
    const mockFeedback: MatchFeedback[] = [{
      id: '1',
      userId,
      openingId: 'opening-123',
      matchScore: 92,
      userRating: 'applied',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
      features: {
        genreMatch: 95,
        locationMatch: 100,
        compensationMatch: 85,
        experienceMatch: 90
      }
    }, {
      id: '2',
      userId,
      openingId: 'opening-456',
      matchScore: 75,
      userRating: 'thumbs_down',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      features: {
        genreMatch: 60,
        locationMatch: 80,
        compensationMatch: 70,
        experienceMatch: 90
      }
    }];
    setFeedbackHistory(mockFeedback);
  };
  // Load ML model
  const loadMLModel = () => {
    const mockModel: MLModel = {
      version: 'v2.1.0',
      accuracy: 0.87,
      lastTrained: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
      features: ['genre_similarity', 'location_distance', 'compensation_match', 'experience_level', 'venue_type', 'day_of_week', 'historical_success', 'user_feedback'],
      weights: {
        genre_similarity: 0.25,
        location_distance: 0.2,
        compensation_match: 0.15,
        experience_level: 0.1,
        venue_type: 0.1,
        day_of_week: 0.05,
        historical_success: 0.1,
        user_feedback: 0.05
      }
    };
    setMLModel(mockModel);
  };
  // Assign A/B test variant
  const assignABTestVariant = () => {
    const variants: ABTestVariant[] = [{
      id: 'control',
      name: 'Rule-Based Matching',
      algorithm: 'rule_based',
      weight: 25,
      active: true,
      metrics: {
        impressions: 10000,
        applications: 1200,
        conversionRate: 12.0,
        avgMatchScore: 78,
        userSatisfaction: 3.8
      }
    }, {
      id: 'ml_v1',
      name: 'ML Model v1',
      algorithm: 'ml_v1',
      weight: 25,
      active: true,
      metrics: {
        impressions: 10000,
        applications: 1450,
        conversionRate: 14.5,
        avgMatchScore: 82,
        userSatisfaction: 4.1
      }
    }, {
      id: 'ml_v2',
      name: 'ML Model v2 (Current)',
      algorithm: 'ml_v2',
      weight: 30,
      active: true,
      metrics: {
        impressions: 12000,
        applications: 1920,
        conversionRate: 16.0,
        avgMatchScore: 85,
        userSatisfaction: 4.3
      }
    }, {
      id: 'collaborative',
      name: 'Collaborative Filtering',
      algorithm: 'collaborative',
      weight: 20,
      active: true,
      metrics: {
        impressions: 8000,
        applications: 1280,
        conversionRate: 16.0,
        avgMatchScore: 83,
        userSatisfaction: 4.2
      }
    }];
    // Randomly assign variant based on weights
    const random = Math.random() * 100;
    let cumulative = 0;
    for (const variant of variants) {
      cumulative += variant.weight;
      if (random <= cumulative) {
        setActiveVariant(variant);
        break;
      }
    }
  };
  // Calculate ML-based match score
  const calculateMLMatchScore = (opening: any): number => {
    if (!preferences || !mlModel) return 0;
    const features = {
      genre_similarity: calculateGenreSimilarity(opening.genre, preferences.genres),
      location_distance: calculateLocationScore(opening.location, preferences.locations),
      compensation_match: calculateCompensationMatch(opening.amount, preferences.compensationRange),
      experience_level: calculateExperienceMatch(opening.experienceRequired, preferences.experienceLevel),
      venue_type: preferences.venueTypes.includes(opening.venueType) ? 100 : 50,
      day_of_week: preferences.preferredDays.includes(new Date(opening.date).toLocaleDateString('en-US', {
        weekday: 'long'
      })) ? 100 : 70,
      historical_success: calculateHistoricalSuccess(opening.promoterId),
      user_feedback: calculateUserFeedbackScore(opening.id)
    };
    // Weighted sum
    let score = 0;
    for (const [feature, value] of Object.entries(features)) {
      score += value * (mlModel.weights[feature] || 0);
    }
    return Math.round(Math.min(100, Math.max(0, score)));
  };
  // Calculate genre similarity
  const calculateGenreSimilarity = (openingGenres: string[], userGenres: string[]): number => {
    const intersection = openingGenres.filter(g => userGenres.includes(g));
    if (intersection.length === 0) return 40; // Some base score
    return Math.min(100, intersection.length / userGenres.length * 100);
  };
  // Calculate location score
  const calculateLocationScore = (openingLocation: string, userLocations: string[]): number => {
    if (userLocations.includes(openingLocation)) return 100;
    // Could use distance calculation here
    return 60;
  };
  // Calculate compensation match
  const calculateCompensationMatch = (amount: number, range: {
    min: number;
    max: number;
  }): number => {
    if (amount >= range.min && amount <= range.max) return 100;
    if (amount < range.min) return Math.max(0, amount / range.min * 100);
    return Math.max(0, 100 - (amount - range.max) / range.max * 50);
  };
  // Calculate experience match
  const calculateExperienceMatch = (required: string, userLevel: string): number => {
    const levels = ['beginner', 'intermediate', 'advanced', 'professional'];
    const requiredIndex = levels.indexOf(required);
    const userIndex = levels.indexOf(userLevel);
    if (userIndex >= requiredIndex) return 100;
    return Math.max(0, 100 - (requiredIndex - userIndex) * 25);
  };
  // Calculate historical success
  const calculateHistoricalSuccess = (promoterId: string): number => {
    // Check if promoter is whitelisted
    if (preferences?.whitelist.includes(promoterId)) return 100;
    // Calculate based on past bookings with this promoter
    const pastBookings = feedbackHistory.filter(f => f.userRating === 'applied');
    if (pastBookings.length === 0) return 70;
    return 85; // Mock value
  };
  // Calculate user feedback score
  const calculateUserFeedbackScore = (openingId: string): number => {
    const feedback = feedbackHistory.find(f => f.openingId === openingId);
    if (!feedback) return 70; // Neutral
    switch (feedback.userRating) {
      case 'applied':
        return 100;
      case 'thumbs_up':
        return 90;
      case 'thumbs_down':
        return 30;
      case 'ignored':
        return 50;
      default:
        return 70;
    }
  };
  // Get collaborative filtering recommendations
  const getCollaborativeRecommendations = async (): Promise<CollaborativeRecommendation[]> => {
    // Simulate finding similar users
    const similarUsers = ['user-789', 'user-101', 'user-202'];
    // Mock recommendations based on what similar users liked
    const mockRecs: CollaborativeRecommendation[] = [{
      openingId: 'opening-789',
      score: 88,
      reason: 'Users similar to you applied to this opening',
      similarUsers: ['user-789', 'user-101'],
      confidence: 0.85
    }, {
      openingId: 'opening-890',
      score: 82,
      reason: 'Popular among artists in your genre',
      similarUsers: ['user-101', 'user-202'],
      confidence: 0.78
    }];
    setCollaborativeRecs(mockRecs);
    return mockRecs;
  };
  // Record user feedback
  const recordFeedback = async (openingId: string, matchScore: number, rating: MatchFeedback['userRating'], features: MatchFeedback['features']) => {
    const feedback: MatchFeedback = {
      id: Date.now().toString(),
      userId,
      openingId,
      matchScore,
      userRating: rating,
      timestamp: new Date(),
      features
    };
    setFeedbackHistory(prev => [feedback, ...prev]);
    // Send to backend for model retraining
    // await fetch('/api/ml/feedback', { method: 'POST', body: JSON.stringify(feedback) });
  };
  // Add to blacklist
  const addToBlacklist = (openingId: string) => {
    if (!preferences) return;
    setPreferences(prev => ({
      ...prev!,
      blacklist: [...prev!.blacklist, openingId]
    }));
  };
  // Add to whitelist
  const addToWhitelist = (promoterId: string) => {
    if (!preferences) return;
    setPreferences(prev => ({
      ...prev!,
      whitelist: [...prev!.whitelist, promoterId]
    }));
  };
  // Remove from blacklist
  const removeFromBlacklist = (openingId: string) => {
    if (!preferences) return;
    setPreferences(prev => ({
      ...prev!,
      blacklist: prev!.blacklist.filter(id => id !== openingId)
    }));
  };
  // Hide genre
  const hideGenre = (genre: string) => {
    if (!preferences) return;
    setPreferences(prev => ({
      ...prev!,
      hiddenGenres: [...prev!.hiddenGenres, genre]
    }));
  };
  // Unhide genre
  const unhideGenre = (genre: string) => {
    if (!preferences) return;
    setPreferences(prev => ({
      ...prev!,
      hiddenGenres: prev!.hiddenGenres.filter(g => g !== genre)
    }));
  };
  // Check if opening should be shown
  const shouldShowOpening = (opening: any): boolean => {
    if (!preferences) return true;
    // Check blacklist
    if (preferences.blacklist.includes(opening.id)) return false;
    // Check hidden genres
    if (opening.genre.some((g: string) => preferences.hiddenGenres.includes(g))) return false;
    return true;
  };
  // Get personalized feed
  const getPersonalizedFeed = async (openings: any[]): Promise<any[]> => {
    if (!preferences) return openings;
    // Filter out blacklisted and hidden
    let filtered = openings.filter(shouldShowOpening);
    // Calculate ML scores
    const scored = filtered.map(opening => ({
      ...opening,
      mlScore: calculateMLMatchScore(opening),
      isWhitelisted: preferences.whitelist.includes(opening.promoterId)
    }));
    // Sort by ML score (whitelist boost)
    scored.sort((a, b) => {
      if (a.isWhitelisted && !b.isWhitelisted) return -1;
      if (!a.isWhitelisted && b.isWhitelisted) return 1;
      return b.mlScore - a.mlScore;
    });
    return scored;
  };
  return {
    preferences,
    feedbackHistory,
    collaborativeRecs,
    activeVariant,
    mlModel,
    calculateMLMatchScore,
    getCollaborativeRecommendations,
    recordFeedback,
    addToBlacklist,
    addToWhitelist,
    removeFromBlacklist,
    hideGenre,
    unhideGenre,
    shouldShowOpening,
    getPersonalizedFeed
  };
}