import React, { useCallback, useState } from 'react';
import { mockCareerTrajectory, CareerTrajectory, CareerMilestone, getCareerTrajectory, getRecentMilestones, calculateGrowthRate, getCareerHighlights } from '../data/mockCareerTrajectory';
import { mockComparativeAnalysis, getComparativeAnalysis, getIndustryBenchmark, calculatePercentileDifference, getPerformanceLevel } from '../data/mockComparativeData';
export function useCareerAnalytics() {
  const [trajectory, setTrajectory] = useState<CareerTrajectory | null>(mockCareerTrajectory);
  const getTrajectory = useCallback((artistId: string) => {
    return getCareerTrajectory(artistId);
  }, []);
  const getMilestones = useCallback((artistId: string, limit?: number) => {
    return getRecentMilestones(artistId, limit);
  }, []);
  const addMilestone = useCallback((milestone: Omit<CareerMilestone, 'id'>) => {
    if (!trajectory) return;
    const newMilestone: CareerMilestone = {
      ...milestone,
      id: `ms${Date.now()}`
    };
    setTrajectory(prev => prev ? {
      ...prev,
      milestones: [...prev.milestones, newMilestone]
    } : null);
  }, [trajectory]);
  const getGrowthRates = useCallback((artistId: string) => {
    const traj = getTrajectory(artistId);
    if (!traj) return null;
    return {
      venueSize: calculateGrowthRate(traj.dataPoints, 'venueCapacity'),
      payout: calculateGrowthRate(traj.dataPoints, 'averagePayout'),
      followers: calculateGrowthRate(traj.dataPoints, 'totalFollowers'),
      engagement: calculateGrowthRate(traj.dataPoints, 'crowdEngagement'),
      revenue: calculateGrowthRate(traj.dataPoints, 'totalRevenue')
    };
  }, [getTrajectory]);
  const getHighlights = useCallback((artistId: string) => {
    return getCareerHighlights(artistId);
  }, []);
  const getComparison = useCallback((artistId: string) => {
    return getComparativeAnalysis(artistId);
  }, []);
  const getBenchmark = useCallback((genre: string, venueCapacity: number) => {
    return getIndustryBenchmark(genre, venueCapacity);
  }, []);
  const compareToIndustry = useCallback((artistValue: number, benchmarkValue: number) => {
    return calculatePercentileDifference(artistValue, benchmarkValue);
  }, []);
  const getPerformanceRating = useCallback((percentile: number) => {
    return getPerformanceLevel(percentile);
  }, []);
  const getCareerInsights = useCallback((artistId: string) => {
    const traj = getTrajectory(artistId);
    const comparison = getComparison(artistId);
    const highlights = getHighlights(artistId);
    if (!traj || !comparison || !highlights) return null;
    const insights = {
      trajectory: traj,
      comparison,
      highlights,
      recommendations: comparison.recommendations,
      strengths: comparison.strengths,
      opportunities: comparison.opportunities
    };
    return insights;
  }, [getTrajectory, getComparison, getHighlights]);
  const predictNextMilestone = useCallback((artistId: string) => {
    const traj = getTrajectory(artistId);
    if (!traj) return null;
    const recent = traj.dataPoints[traj.dataPoints.length - 1];
    const growthRates = getGrowthRates(artistId);
    if (!growthRates) return null;
    const predictions = [];
    // Predict follower milestone
    if (recent.totalFollowers < 2000) {
      const monthsTo2k = Math.ceil((2000 - recent.totalFollowers) / (recent.totalFollowers * (growthRates.followers / 100)));
      predictions.push({
        type: 'follower',
        milestone: '2,000 Followers',
        estimatedMonths: monthsTo2k,
        confidence: 'high'
      });
    }
    // Predict venue size milestone
    if (recent.venueCapacity < 500) {
      predictions.push({
        type: 'venue',
        milestone: '500+ Capacity Venue',
        estimatedMonths: 3,
        confidence: 'medium'
      });
    }
    // Predict payout milestone
    if (recent.averagePayout < 1000) {
      predictions.push({
        type: 'payout',
        milestone: '$1,000 Guarantee',
        estimatedMonths: 4,
        confidence: 'medium'
      });
    }
    return predictions;
  }, [getTrajectory, getGrowthRates]);
  return {
    trajectory,
    getTrajectory,
    getMilestones,
    addMilestone,
    getGrowthRates,
    getHighlights,
    getComparison,
    getBenchmark,
    compareToIndustry,
    getPerformanceRating,
    getCareerInsights,
    predictNextMilestone
  };
}