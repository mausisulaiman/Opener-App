import React, { useCallback, useState } from 'react';
import { Tour, TourShow } from '../data/mockTours';
interface OptimizationResult {
  optimizedRoute: string[];
  totalDistance: number;
  totalDriveTime: number;
  savings: {
    distanceSaved: number;
    timeSaved: number;
    costSaved: number;
  };
}
export function useRouteOptimization() {
  const [isOptimizing, setIsOptimizing] = useState(false);
  // Calculate distance between two points using Haversine formula
  const calculateDistance = useCallback((lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 3959; // Earth's radius in miles
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }, []);
  // Estimate drive time (assuming average 60 mph with 20% buffer for stops)
  const estimateDriveTime = useCallback((distance: number): number => {
    return Math.round(distance / 60 * 60 * 1.2); // minutes
  }, []);
  // Nearest neighbor algorithm for route optimization
  const optimizeRoute = useCallback(async (tour: Tour): Promise<OptimizationResult> => {
    setIsOptimizing(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    const shows = [...tour.shows];
    if (shows.length <= 1) {
      setIsOptimizing(false);
      return {
        optimizedRoute: shows.map(s => s.id),
        totalDistance: 0,
        totalDriveTime: 0,
        savings: {
          distanceSaved: 0,
          timeSaved: 0,
          costSaved: 0
        }
      };
    }
    // Sort shows by date first
    shows.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    // Calculate original route distance
    let originalDistance = 0;
    for (let i = 0; i < shows.length - 1; i++) {
      const dist = calculateDistance(shows[i].latitude, shows[i].longitude, shows[i + 1].latitude, shows[i + 1].longitude);
      originalDistance += dist;
    }
    // Nearest neighbor optimization (respecting date constraints)
    const optimized: TourShow[] = [];
    const remaining = [...shows];
    // Start with first show (earliest date)
    optimized.push(remaining.shift()!);
    while (remaining.length > 0) {
      const current = optimized[optimized.length - 1];
      const currentDate = new Date(current.date);
      // Find shows within next 7 days
      const candidates = remaining.filter(show => {
        const showDate = new Date(show.date);
        const daysDiff = (showDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24);
        return daysDiff >= 0 && daysDiff <= 7;
      });
      if (candidates.length === 0) {
        // No nearby dates, take next chronological
        optimized.push(remaining.shift()!);
        continue;
      }
      // Find nearest candidate
      let nearest = candidates[0];
      let minDistance = calculateDistance(current.latitude, current.longitude, nearest.latitude, nearest.longitude);
      for (const candidate of candidates.slice(1)) {
        const dist = calculateDistance(current.latitude, current.longitude, candidate.latitude, candidate.longitude);
        if (dist < minDistance) {
          minDistance = dist;
          nearest = candidate;
        }
      }
      optimized.push(nearest);
      remaining.splice(remaining.indexOf(nearest), 1);
    }
    // Calculate optimized route distance
    let optimizedDistance = 0;
    let optimizedDriveTime = 0;
    for (let i = 0; i < optimized.length - 1; i++) {
      const dist = calculateDistance(optimized[i].latitude, optimized[i].longitude, optimized[i + 1].latitude, optimized[i + 1].longitude);
      optimizedDistance += dist;
      optimizedDriveTime += estimateDriveTime(dist);
    }
    const distanceSaved = originalDistance - optimizedDistance;
    const timeSaved = estimateDriveTime(originalDistance) - optimizedDriveTime;
    const costSaved = Math.round(distanceSaved * 0.3); // $0.30 per mile
    setIsOptimizing(false);
    return {
      optimizedRoute: optimized.map(s => s.id),
      totalDistance: Math.round(optimizedDistance),
      totalDriveTime: optimizedDriveTime,
      savings: {
        distanceSaved: Math.round(distanceSaved),
        timeSaved,
        costSaved
      }
    };
  }, [calculateDistance, estimateDriveTime]);
  // Find optimal gaps to add shows
  const findOptimalGaps = useCallback((tour: Tour, maxGapDays: number = 3): Array<{
    afterShowId: string;
    beforeShowId: string;
    gapDays: number;
    midpointLat: number;
    midpointLon: number;
    suggestedCity: string;
  }> => {
    const shows = [...tour.shows].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const gaps = [];
    for (let i = 0; i < shows.length - 1; i++) {
      const current = shows[i];
      const next = shows[i + 1];
      const gapDays = Math.floor((new Date(next.date).getTime() - new Date(current.date).getTime()) / (1000 * 60 * 60 * 24));
      if (gapDays >= 2 && gapDays <= maxGapDays) {
        const midpointLat = (current.latitude + next.latitude) / 2;
        const midpointLon = (current.longitude + next.longitude) / 2;
        gaps.push({
          afterShowId: current.id,
          beforeShowId: next.id,
          gapDays,
          midpointLat,
          midpointLon,
          suggestedCity: `Between ${current.city} and ${next.city}`
        });
      }
    }
    return gaps;
  }, []);
  return {
    isOptimizing,
    optimizeRoute,
    findOptimalGaps,
    calculateDistance,
    estimateDriveTime
  };
}
function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}