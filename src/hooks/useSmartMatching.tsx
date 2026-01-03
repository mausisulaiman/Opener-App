import React, { useEffect, useState } from 'react';
export interface MatchScore {
  openingId: string;
  artistId: string;
  overallScore: number; // 0-100
  breakdown: {
    genreCompatibility: number;
    locationProximity: number;
    experienceLevel: number;
    priceAlignment: number;
    availabilityMatch: number;
    audienceMatch: number;
  };
  confidence: 'low' | 'medium' | 'high';
  reasons: string[];
  isPerfectMatch: boolean;
}
export interface PricingSuggestion {
  suggestedMin: number;
  suggestedMax: number;
  marketAverage: number;
  confidence: number;
  factors: {
    experience: number;
    genre: number;
    location: number;
    venueCapacity: number;
    dayOfWeek: number;
  };
  reasoning: string;
}
export interface SimilarOpening {
  openingId: string;
  similarity: number;
  reason: string;
}
export function useSmartMatching() {
  const [matchScores, setMatchScores] = useState<MatchScore[]>([]);
  const [pricingSuggestions, setPricingSuggestions] = useState<Map<string, PricingSuggestion>>(new Map());
  // Calculate match score between artist and opening
  const calculateMatchScore = (artist: any, opening: any): MatchScore => {
    // Genre compatibility (0-100)
    const genreCompatibility = calculateGenreCompatibility(artist.genres || [], opening.genre || []);
    // Location proximity (0-100)
    const locationProximity = calculateLocationProximity(artist.location, opening.location);
    // Experience level match (0-100)
    const experienceLevel = calculateExperienceMatch(artist.totalShows || 0, opening.experienceRequired || 'any');
    // Price alignment (0-100)
    const priceAlignment = calculatePriceAlignment(artist.typicalRate || 0, opening.amount || '0');
    // Availability match (0-100)
    const availabilityMatch = calculateAvailabilityMatch(artist.availability || [], opening.date);
    // Audience match (0-100)
    const audienceMatch = calculateAudienceMatch(artist.fanBase || {}, opening.expectedAudience || {});
    // Weighted overall score
    const weights = {
      genre: 0.3,
      location: 0.2,
      experience: 0.15,
      price: 0.15,
      availability: 0.1,
      audience: 0.1
    };
    const overallScore = Math.round(genreCompatibility * weights.genre + locationProximity * weights.location + experienceLevel * weights.experience + priceAlignment * weights.price + availabilityMatch * weights.availability + audienceMatch * weights.audience);
    // Determine confidence level
    const confidence = overallScore >= 85 ? 'high' : overallScore >= 70 ? 'medium' : 'low';
    // Perfect match criteria
    const isPerfectMatch = overallScore >= 90 && genreCompatibility >= 85 && locationProximity >= 75;
    // Generate reasons
    const reasons = generateMatchReasons({
      genreCompatibility,
      locationProximity,
      experienceLevel,
      priceAlignment,
      availabilityMatch,
      audienceMatch
    });
    return {
      openingId: opening.id,
      artistId: artist.id,
      overallScore,
      breakdown: {
        genreCompatibility,
        locationProximity,
        experienceLevel,
        priceAlignment,
        availabilityMatch,
        audienceMatch
      },
      confidence,
      reasons,
      isPerfectMatch
    };
  };
  // Calculate genre compatibility using Jaccard similarity
  const calculateGenreCompatibility = (artistGenres: string[], openingGenres: string[]): number => {
    if (artistGenres.length === 0 || openingGenres.length === 0) return 50;
    const artistSet = new Set(artistGenres.map(g => g.toLowerCase()));
    const openingSet = new Set(openingGenres.map(g => g.toLowerCase()));
    const intersection = new Set([...artistSet].filter(g => openingSet.has(g)));
    const union = new Set([...artistSet, ...openingSet]);
    const jaccardSimilarity = intersection.size / union.size;
    // Bonus for exact matches
    const exactMatches = intersection.size;
    const bonus = exactMatches * 10;
    return Math.min(100, Math.round(jaccardSimilarity * 100 + bonus));
  };
  // Calculate location proximity
  const calculateLocationProximity = (artistLocation: string, openingLocation: string): number => {
    if (!artistLocation || !openingLocation) return 50;
    // Extract city and state
    const artistParts = artistLocation.split(',').map(s => s.trim());
    const openingParts = openingLocation.split(',').map(s => s.trim());
    // Same city = 100
    if (artistParts[0]?.toLowerCase() === openingParts[0]?.toLowerCase()) {
      return 100;
    }
    // Same state = 70
    if (artistParts[1]?.toLowerCase() === openingParts[1]?.toLowerCase()) {
      return 70;
    }
    // Different state = distance-based (simplified)
    return 40;
  };
  // Calculate experience level match
  const calculateExperienceMatch = (artistShows: number, requiredExperience: string): number => {
    const experienceLevels = {
      beginner: {
        min: 0,
        max: 10
      },
      intermediate: {
        min: 10,
        max: 50
      },
      experienced: {
        min: 50,
        max: Infinity
      },
      any: {
        min: 0,
        max: Infinity
      }
    };
    const required = experienceLevels[requiredExperience as keyof typeof experienceLevels] || experienceLevels.any;
    if (artistShows >= required.min && artistShows <= required.max) {
      return 100;
    }
    if (artistShows > required.max) {
      return 85; // Overqualified but still good
    }
    // Underqualified
    const gap = required.min - artistShows;
    return Math.max(30, 100 - gap * 5);
  };
  // Calculate price alignment
  const calculatePriceAlignment = (artistRate: number, openingAmount: string): number => {
    const openingRate = parseFloat(openingAmount.replace(/[^0-9.]/g, '')) || 0;
    if (openingRate === 0) return 50; // No price info
    const difference = Math.abs(artistRate - openingRate);
    const percentDiff = difference / Math.max(artistRate, openingRate) * 100;
    if (percentDiff <= 10) return 100;
    if (percentDiff <= 25) return 85;
    if (percentDiff <= 50) return 70;
    return Math.max(30, 100 - percentDiff);
  };
  // Calculate availability match
  const calculateAvailabilityMatch = (artistAvailability: string[], openingDate: string): number => {
    if (artistAvailability.length === 0) return 80; // Assume available
    const openingDay = new Date(openingDate).toISOString().split('T')[0];
    return artistAvailability.includes(openingDay) ? 100 : 40;
  };
  // Calculate audience match
  const calculateAudienceMatch = (artistFanBase: any, expectedAudience: any): number => {
    // Simplified audience matching
    const artistAge = artistFanBase.primaryAge || 'all';
    const venueAge = expectedAudience.primaryAge || 'all';
    if (artistAge === venueAge || artistAge === 'all' || venueAge === 'all') {
      return 90;
    }
    return 60;
  };
  // Generate human-readable match reasons
  const generateMatchReasons = (breakdown: MatchScore['breakdown']): string[] => {
    const reasons: string[] = [];
    if (breakdown.genreCompatibility >= 80) {
      reasons.push('Perfect genre match');
    } else if (breakdown.genreCompatibility >= 60) {
      reasons.push('Compatible genres');
    }
    if (breakdown.locationProximity >= 90) {
      reasons.push('Same city');
    } else if (breakdown.locationProximity >= 70) {
      reasons.push('Same state');
    }
    if (breakdown.experienceLevel >= 90) {
      reasons.push('Experience level matches perfectly');
    }
    if (breakdown.priceAlignment >= 85) {
      reasons.push('Rate aligns with your typical fee');
    }
    if (breakdown.availabilityMatch >= 90) {
      reasons.push("You're available on this date");
    }
    if (breakdown.audienceMatch >= 80) {
      reasons.push('Audience demographics match your fanbase');
    }
    return reasons;
  };
  // Suggest pricing based on artist profile and opening details
  const suggestPricing = (artist: any, opening: any): PricingSuggestion => {
    // Base factors
    const experienceFactor = Math.min(artist.totalShows || 0, 100) / 100;
    const genreFactor = getGenreMultiplier(opening.genre?.[0] || 'Rock');
    const locationFactor = getLocationMultiplier(opening.location);
    const capacityFactor = getCapacityMultiplier(opening.venueCapacity || 200);
    const dayFactor = getDayOfWeekMultiplier(opening.date);
    // Market base rate
    const baseRate = 300;
    // Calculate suggested range
    const multiplier = experienceFactor * 0.3 + genreFactor * 0.2 + locationFactor * 0.2 + capacityFactor * 0.2 + dayFactor * 0.1;
    const suggestedMin = Math.round(baseRate * (1 + multiplier - 0.2));
    const suggestedMax = Math.round(baseRate * (1 + multiplier + 0.2));
    const marketAverage = Math.round(baseRate * (1 + multiplier));
    // Confidence based on data availability
    const confidence = Math.min(100, (artist.totalShows || 0) * 2 + 50);
    const reasoning = `Based on your ${artist.totalShows || 0} shows, ${opening.genre?.[0] || 'genre'} market rates in ${opening.location}, and ${opening.venueCapacity || 200}-capacity venue.`;
    return {
      suggestedMin,
      suggestedMax,
      marketAverage,
      confidence,
      factors: {
        experience: experienceFactor * 100,
        genre: genreFactor * 100,
        location: locationFactor * 100,
        venueCapacity: capacityFactor * 100,
        dayOfWeek: dayFactor * 100
      },
      reasoning
    };
  };
  // Helper: Genre multiplier
  const getGenreMultiplier = (genre: string): number => {
    const multipliers: Record<string, number> = {
      Rock: 0.1,
      Pop: 0.15,
      'Hip Hop': 0.2,
      Electronic: 0.15,
      Jazz: 0.05,
      Country: 0.1,
      Indie: 0.0,
      Metal: 0.05
    };
    return multipliers[genre] || 0.1;
  };
  // Helper: Location multiplier
  const getLocationMultiplier = (location: string): number => {
    const majorCities = ['New York', 'Los Angeles', 'Chicago', 'San Francisco', 'Austin'];
    const isMajorCity = majorCities.some(city => location.includes(city));
    return isMajorCity ? 0.3 : 0.1;
  };
  // Helper: Capacity multiplier
  const getCapacityMultiplier = (capacity: number): number => {
    if (capacity >= 1000) return 0.5;
    if (capacity >= 500) return 0.3;
    if (capacity >= 200) return 0.1;
    return 0;
  };
  // Helper: Day of week multiplier
  const getDayOfWeekMultiplier = (dateString: string): number => {
    const day = new Date(dateString).getDay();
    // Friday/Saturday = higher rates
    if (day === 5 || day === 6) return 0.2;
    // Thursday = medium
    if (day === 4) return 0.1;
    // Other days = lower
    return 0;
  };
  // Find similar openings (collaborative filtering)
  const findSimilarOpenings = (openingId: string, allOpenings: any[]): SimilarOpening[] => {
    const targetOpening = allOpenings.find(o => o.id === openingId);
    if (!targetOpening) return [];
    const similarities = allOpenings.filter(o => o.id !== openingId).map(opening => {
      const genreSimilarity = calculateGenreCompatibility(targetOpening.genre || [], opening.genre || []);
      const locationSimilarity = calculateLocationProximity(targetOpening.location, opening.location);
      const priceSimilarity = calculatePriceAlignment(parseFloat(targetOpening.amount?.replace(/[^0-9.]/g, '') || '0'), opening.amount || '0');
      const overallSimilarity = Math.round(genreSimilarity * 0.5 + locationSimilarity * 0.3 + priceSimilarity * 0.2);
      let reason = '';
      if (genreSimilarity >= 80) reason = 'Similar genre';else if (locationSimilarity >= 90) reason = 'Same city';else reason = 'Similar vibe';
      return {
        openingId: opening.id,
        similarity: overallSimilarity,
        reason
      };
    }).filter(s => s.similarity >= 60).sort((a, b) => b.similarity - a.similarity).slice(0, 5);
    return similarities;
  };
  return {
    calculateMatchScore,
    suggestPricing,
    findSimilarOpenings,
    matchScores,
    pricingSuggestions
  };
}