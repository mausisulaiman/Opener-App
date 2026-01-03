import React, { useMemo } from 'react';
import { useAuth } from './useAuth';
import { useGeolocation } from './useGeolocation';
import { mockOpenings, Opening } from '../data/mockOpenings';
import { mockApplications } from '../data/mockApplications';
export function useRecommendations() {
  const {
    user
  } = useAuth();
  const {
    coordinates,
    calculateDistance
  } = useGeolocation();
  const recommendations = useMemo(() => {
    if (!user || user.type !== 'artist') {
      return {
        forYou: [],
        trending: []
      };
    }
    // Add distance to all openings if location available
    const openingsWithDistance = mockOpenings.map(opening => {
      if (coordinates) {
        const distance = calculateDistance(coordinates.latitude, coordinates.longitude, opening.latitude, opening.longitude);
        return {
          ...opening,
          distance
        };
      }
      return opening;
    });
    // Get user's genres and location
    const userGenres = user.genres || [];
    const userLocation = user.location || '';
    // Recommended for you: Match genre and/or location
    const forYou = openingsWithDistance.filter(opening => {
      // Match by genre
      const genreMatch = userGenres.length > 0 && opening.genre.some(g => userGenres.some(ug => g.toLowerCase().includes(ug.toLowerCase())));
      // Match by location (same city/state)
      const locationMatch = userLocation && opening.location.toLowerCase().includes(userLocation.toLowerCase());
      // Match by distance (within 100 miles if location enabled)
      const distanceMatch = opening.distance !== undefined && opening.distance <= 100;
      return genreMatch || locationMatch || distanceMatch;
    }).sort((a, b) => {
      // Prioritize by relevance score
      let scoreA = 0;
      let scoreB = 0;
      // Genre match = 3 points
      if (a.genre.some(g => userGenres.some(ug => g.toLowerCase().includes(ug.toLowerCase())))) scoreA += 3;
      if (b.genre.some(g => userGenres.some(ug => g.toLowerCase().includes(ug.toLowerCase())))) scoreB += 3;
      // Location match = 2 points
      if (userLocation && a.location.toLowerCase().includes(userLocation.toLowerCase())) scoreA += 2;
      if (userLocation && b.location.toLowerCase().includes(userLocation.toLowerCase())) scoreB += 2;
      // Distance bonus (closer = better)
      if (a.distance !== undefined) scoreA += (100 - a.distance) / 50;
      if (b.distance !== undefined) scoreB += (100 - b.distance) / 50;
      return scoreB - scoreA;
    }).slice(0, 4); // Top 4 recommendations
    // Artists like you applied to: Find openings that similar artists applied to
    const userApplications = mockApplications.filter(app => app.artistId === user.id);
    const userAppliedGenres = new Set<string>();
    userApplications.forEach(app => {
      const opening = mockOpenings.find(o => o.id === app.openingId);
      if (opening) {
        opening.genre.forEach(g => userAppliedGenres.add(g));
      }
    });
    // Find other applications from artists with similar genres
    const similarArtistApplications = mockApplications.filter(app => {
      if (app.artistId === user.id) return false; // Exclude user's own applications
      const opening = mockOpenings.find(o => o.id === app.openingId);
      if (!opening) return false;
      // Check if this opening's genres match what the user typically applies to
      return opening.genre.some(g => userAppliedGenres.has(g));
    });
    // Get unique openings that similar artists applied to
    const trendingOpeningIds = new Set(similarArtistApplications.map(app => app.openingId));
    const trending = openingsWithDistance.filter(opening => trendingOpeningIds.has(opening.id)).filter(opening => !userApplications.some(app => app.openingId === opening.id)) // Exclude already applied
    .slice(0, 4);
    return {
      forYou,
      trending
    };
  }, [user, coordinates, calculateDistance]);
  return recommendations;
}