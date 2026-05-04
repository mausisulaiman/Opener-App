import React, { useCallback, useState } from 'react';
import { mockTours, Tour, TourShow, getTourById, getToursForArtist } from '../data/mockTours';
export function useTourPlanner() {
  const [tours, setTours] = useState<Tour[]>(mockTours);
  const getTours = useCallback((artistId: string) => {
    return tours.filter(t => t.artistId === artistId);
  }, [tours]);
  const getTour = useCallback((tourId: string) => {
    return tours.find(t => t.id === tourId);
  }, [tours]);
  const createTour = useCallback((artistId: string, name: string, startDate: string, endDate: string, description?: string) => {
    const newTour: Tour = {
      id: `tour${Date.now()}`,
      artistId,
      name,
      description,
      startDate,
      endDate,
      shows: [],
      status: 'planning',
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    };
    setTours(prev => [...prev, newTour]);
    return newTour;
  }, []);
  const updateTour = useCallback((tourId: string, updates: Partial<Tour>) => {
    setTours(prev => prev.map(t => t.id === tourId ? {
      ...t,
      ...updates,
      lastModified: new Date().toISOString()
    } : t));
  }, []);
  const deleteTour = useCallback((tourId: string) => {
    setTours(prev => prev.filter(t => t.id !== tourId));
  }, []);
  const addShowToTour = useCallback((tourId: string, show: Omit<TourShow, 'id' | 'tourId'>) => {
    const newShow: TourShow = {
      ...show,
      id: `ts${Date.now()}`,
      tourId
    };
    setTours(prev => prev.map(t => t.id === tourId ? {
      ...t,
      shows: [...t.shows, newShow],
      lastModified: new Date().toISOString()
    } : t));
    return newShow;
  }, []);
  const updateShow = useCallback((tourId: string, showId: string, updates: Partial<TourShow>) => {
    setTours(prev => prev.map(t => t.id === tourId ? {
      ...t,
      shows: t.shows.map(s => s.id === showId ? {
        ...s,
        ...updates
      } : s),
      lastModified: new Date().toISOString()
    } : t));
  }, []);
  const removeShowFromTour = useCallback((tourId: string, showId: string) => {
    setTours(prev => prev.map(t => t.id === tourId ? {
      ...t,
      shows: t.shows.filter(s => s.id !== showId),
      lastModified: new Date().toISOString()
    } : t));
  }, []);
  const reorderShows = useCallback((tourId: string, showIds: string[]) => {
    setTours(prev => prev.map(t => {
      if (t.id !== tourId) return t;
      const reordered = showIds.map(id => t.shows.find(s => s.id === id)).filter(Boolean) as TourShow[];
      return {
        ...t,
        shows: reordered,
        optimizedRoute: showIds,
        lastModified: new Date().toISOString()
      };
    }));
  }, []);
  const calculateTourStats = useCallback((tour: Tour) => {
    const totalRevenue = tour.shows.reduce((sum, show) => sum + (show.expectedPayout || 0), 0);
    const totalCosts = tour.estimatedCosts?.total || 0;
    const profit = totalRevenue - totalCosts;
    return {
      totalRevenue,
      totalCosts,
      profit,
      profitMargin: totalRevenue > 0 ? profit / totalRevenue * 100 : 0,
      showCount: tour.shows.length,
      confirmedShows: tour.shows.filter(s => s.status === 'confirmed').length,
      totalDistance: tour.totalDistance || 0,
      totalDriveTime: tour.totalDriveTime || 0
    };
  }, []);
  return {
    tours,
    getTours,
    getTour,
    createTour,
    updateTour,
    deleteTour,
    addShowToTour,
    updateShow,
    removeShowFromTour,
    reorderShows,
    calculateTourStats
  };
}