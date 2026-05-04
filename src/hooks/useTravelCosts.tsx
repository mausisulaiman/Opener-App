import React, { useCallback, useState } from 'react';
import { Tour } from '../data/mockTours';
import { calculateTravelCosts, calculateDistanceCost, getGasPrice, getHotelRate, TravelCostEstimate } from '../data/mockTravelCosts';
export function useTravelCosts() {
  const [costEstimates, setCostEstimates] = useState<Record<string, TravelCostEstimate>>({});
  const calculateTourCosts = useCallback((tour: Tour, options: {
    fuelEfficiency?: number;
    hotelTier?: 'budget' | 'mid' | 'luxury';
    mealsPerDay?: number;
    mealRate?: number;
    includeTolls?: boolean;
  } = {}): TravelCostEstimate => {
    const totalDistance = tour.totalDistance || 0;
    const states = [...new Set(tour.shows.map(s => s.state))];
    const cities = tour.shows.map(s => s.city);
    const startDate = new Date(tour.startDate);
    const endDate = new Date(tour.endDate);
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const estimate = calculateTravelCosts(totalDistance, states, cities, days, options);
    setCostEstimates(prev => ({
      ...prev,
      [tour.id]: estimate
    }));
    return estimate;
  }, []);
  const getCostEstimate = useCallback((tourId: string) => {
    return costEstimates[tourId];
  }, [costEstimates]);
  const calculateBreakEven = useCallback((tour: Tour, costs: TravelCostEstimate) => {
    const totalRevenue = tour.shows.reduce((sum, show) => sum + (show.expectedPayout || 0), 0);
    const profit = totalRevenue - costs.totalCost;
    const profitPerShow = tour.shows.length > 0 ? profit / tour.shows.length : 0;
    return {
      totalRevenue,
      totalCosts: costs.totalCost,
      profit,
      profitMargin: totalRevenue > 0 ? profit / totalRevenue * 100 : 0,
      profitPerShow,
      breakEvenShows: costs.totalCost > 0 ? Math.ceil(costs.totalCost / (totalRevenue / tour.shows.length)) : 0
    };
  }, []);
  const compareCostScenarios = useCallback((tour: Tour) => {
    const budget = calculateTourCosts(tour, {
      hotelTier: 'budget',
      mealsPerDay: 2,
      mealRate: 12
    });
    const mid = calculateTourCosts(tour, {
      hotelTier: 'mid',
      mealsPerDay: 3,
      mealRate: 15
    });
    const luxury = calculateTourCosts(tour, {
      hotelTier: 'luxury',
      mealsPerDay: 3,
      mealRate: 25
    });
    return {
      budget,
      mid,
      luxury
    };
  }, [calculateTourCosts]);
  const getCostBreakdown = useCallback((estimate: TravelCostEstimate) => {
    const total = estimate.totalCost;
    return {
      gas: {
        amount: estimate.gasCost,
        percentage: estimate.gasCost / total * 100
      },
      hotels: {
        amount: estimate.hotelCost,
        percentage: estimate.hotelCost / total * 100
      },
      meals: {
        amount: estimate.mealsCost,
        percentage: estimate.mealsCost / total * 100
      },
      other: {
        amount: estimate.tollsCost + estimate.parkingCost + estimate.miscCost,
        percentage: (estimate.tollsCost + estimate.parkingCost + estimate.miscCost) / total * 100
      }
    };
  }, []);
  return {
    calculateTourCosts,
    getCostEstimate,
    calculateBreakEven,
    compareCostScenarios,
    getCostBreakdown,
    getGasPrice,
    getHotelRate
  };
}