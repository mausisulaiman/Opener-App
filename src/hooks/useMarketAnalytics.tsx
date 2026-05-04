import React, { useMemo, useState } from 'react';
export interface MarketRate {
  city: string;
  state: string;
  genre: string;
  averageRate: number;
  minRate: number;
  maxRate: number;
  sampleSize: number;
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
}
export interface BookingTrend {
  period: string; // 'YYYY-MM'
  totalBookings: number;
  averageRate: number;
  topGenres: {
    genre: string;
    count: number;
  }[];
  topCities: {
    city: string;
    count: number;
  }[];
  growthRate: number;
}
export interface CompetitorAnalysis {
  venueName: string;
  city: string;
  capacity: number;
  averageRate: number;
  bookingFrequency: number; // bookings per month
  topGenres: string[];
  competitiveness: 'low' | 'medium' | 'high';
}
export interface DemandForecast {
  date: string;
  demandScore: number; // 0-100
  predictedBookings: number;
  recommendedRate: number;
  confidence: number;
  factors: {
    seasonality: number;
    dayOfWeek: number;
    localEvents: number;
    historicalTrend: number;
  };
}
export interface GenrePopularity {
  genre: string;
  popularity: number; // 0-100
  trend: 'rising' | 'falling' | 'stable';
  averageRate: number;
  bookingsLastMonth: number;
  growthRate: number;
  topCities: string[];
}
export interface CapacityOptimization {
  currentCapacity: number;
  optimalCapacity: number;
  utilizationRate: number;
  recommendedPricing: {
    lowDemand: number;
    mediumDemand: number;
    highDemand: number;
  };
  revenueProjection: {
    current: number;
    optimized: number;
    increase: number;
  };
}
// Subscription tier access levels
export const ANALYTICS_ACCESS = {
  free: {
    marketRates: false,
    bookingTrends: 'last_month',
    competitorAnalysis: false,
    demandForecasting: false,
    genrePopularity: 'basic',
    capacityOptimization: false
  },
  basic: {
    marketRates: 'own_city',
    bookingTrends: 'last_3_months',
    competitorAnalysis: false,
    demandForecasting: 'basic',
    genrePopularity: 'full',
    capacityOptimization: false
  },
  pro: {
    marketRates: 'full',
    bookingTrends: 'last_12_months',
    competitorAnalysis: 'own_city',
    demandForecasting: 'advanced',
    genrePopularity: 'full',
    capacityOptimization: 'basic'
  },
  enterprise: {
    marketRates: 'full',
    bookingTrends: 'unlimited',
    competitorAnalysis: 'full',
    demandForecasting: 'advanced',
    genrePopularity: 'full',
    capacityOptimization: 'advanced'
  }
};
export function useMarketAnalytics(userTier: keyof typeof ANALYTICS_ACCESS = 'free') {
  // Mock market rate data
  const marketRates: MarketRate[] = [{
    city: 'Los Angeles',
    state: 'CA',
    genre: 'Rock',
    averageRate: 450,
    minRate: 200,
    maxRate: 800,
    sampleSize: 156,
    trend: 'up',
    trendPercentage: 12
  }, {
    city: 'Los Angeles',
    state: 'CA',
    genre: 'Hip Hop',
    averageRate: 550,
    minRate: 300,
    maxRate: 1000,
    sampleSize: 203,
    trend: 'up',
    trendPercentage: 18
  }, {
    city: 'New York',
    state: 'NY',
    genre: 'Jazz',
    averageRate: 400,
    minRate: 250,
    maxRate: 700,
    sampleSize: 124,
    trend: 'stable',
    trendPercentage: 2
  }, {
    city: 'Austin',
    state: 'TX',
    genre: 'Country',
    averageRate: 350,
    minRate: 150,
    maxRate: 600,
    sampleSize: 98,
    trend: 'up',
    trendPercentage: 8
  }, {
    city: 'Nashville',
    state: 'TN',
    genre: 'Country',
    averageRate: 500,
    minRate: 250,
    maxRate: 900,
    sampleSize: 187,
    trend: 'up',
    trendPercentage: 15
  }];
  // Mock booking trends
  const bookingTrends: BookingTrend[] = [{
    period: '2024-01',
    totalBookings: 1250,
    averageRate: 425,
    topGenres: [{
      genre: 'Rock',
      count: 350
    }, {
      genre: 'Hip Hop',
      count: 280
    }, {
      genre: 'Indie',
      count: 220
    }],
    topCities: [{
      city: 'Los Angeles',
      count: 180
    }, {
      city: 'New York',
      count: 165
    }, {
      city: 'Austin',
      count: 142
    }],
    growthRate: 8.5
  }, {
    period: '2024-02',
    totalBookings: 1380,
    averageRate: 440,
    topGenres: [{
      genre: 'Rock',
      count: 385
    }, {
      genre: 'Hip Hop',
      count: 310
    }, {
      genre: 'Electronic',
      count: 245
    }],
    topCities: [{
      city: 'Los Angeles',
      count: 195
    }, {
      city: 'New York',
      count: 178
    }, {
      city: 'Chicago',
      count: 156
    }],
    growthRate: 10.4
  }];
  // Mock competitor analysis
  const competitors: CompetitorAnalysis[] = [{
    venueName: 'The Roxy Theatre',
    city: 'Los Angeles',
    capacity: 500,
    averageRate: 600,
    bookingFrequency: 24,
    topGenres: ['Rock', 'Alternative', 'Indie'],
    competitiveness: 'high'
  }, {
    venueName: 'Troubadour',
    city: 'Los Angeles',
    capacity: 400,
    averageRate: 500,
    bookingFrequency: 20,
    topGenres: ['Rock', 'Folk', 'Indie'],
    competitiveness: 'high'
  }, {
    venueName: 'The Echo',
    city: 'Los Angeles',
    capacity: 300,
    averageRate: 350,
    bookingFrequency: 18,
    topGenres: ['Indie', 'Electronic', 'Alternative'],
    competitiveness: 'medium'
  }];
  // Mock demand forecast
  const generateDemandForecast = (daysAhead: number = 30): DemandForecast[] => {
    const forecasts: DemandForecast[] = [];
    const today = new Date();
    for (let i = 0; i < daysAhead; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const dayOfWeek = date.getDay();
      const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;
      // Higher demand on weekends
      const baseDemand = isWeekend ? 75 : 50;
      const seasonality = Math.sin(date.getMonth() / 12 * Math.PI * 2) * 15 + 50;
      const demandScore = Math.min(100, Math.max(0, baseDemand + (Math.random() * 20 - 10)));
      forecasts.push({
        date: date.toISOString().split('T')[0],
        demandScore,
        predictedBookings: Math.round(demandScore / 100 * 50),
        recommendedRate: Math.round(300 + demandScore / 100 * 300),
        confidence: 75 + Math.random() * 20,
        factors: {
          seasonality: seasonality,
          dayOfWeek: isWeekend ? 80 : 40,
          localEvents: Math.random() * 100,
          historicalTrend: 65
        }
      });
    }
    return forecasts;
  };
  // Mock genre popularity
  const genrePopularity: GenrePopularity[] = [{
    genre: 'Hip Hop',
    popularity: 92,
    trend: 'rising',
    averageRate: 550,
    bookingsLastMonth: 310,
    growthRate: 18,
    topCities: ['Los Angeles', 'Atlanta', 'New York']
  }, {
    genre: 'Rock',
    popularity: 85,
    trend: 'stable',
    averageRate: 450,
    bookingsLastMonth: 385,
    growthRate: 3,
    topCities: ['Los Angeles', 'Austin', 'Seattle']
  }, {
    genre: 'Electronic',
    popularity: 78,
    trend: 'rising',
    averageRate: 480,
    bookingsLastMonth: 245,
    growthRate: 22,
    topCities: ['Los Angeles', 'Miami', 'Las Vegas']
  }, {
    genre: 'Indie',
    popularity: 72,
    trend: 'stable',
    averageRate: 380,
    bookingsLastMonth: 220,
    growthRate: 5,
    topCities: ['Brooklyn', 'Portland', 'Austin']
  }, {
    genre: 'Country',
    popularity: 68,
    trend: 'rising',
    averageRate: 420,
    bookingsLastMonth: 198,
    growthRate: 12,
    topCities: ['Nashville', 'Austin', 'Dallas']
  }];
  // Calculate capacity optimization
  const calculateCapacityOptimization = (currentCapacity: number, averageAttendance: number, averageRate: number): CapacityOptimization => {
    const utilizationRate = averageAttendance / currentCapacity * 100;
    const optimalCapacity = Math.round(averageAttendance * 1.2); // 20% buffer
    return {
      currentCapacity,
      optimalCapacity,
      utilizationRate,
      recommendedPricing: {
        lowDemand: Math.round(averageRate * 0.8),
        mediumDemand: averageRate,
        highDemand: Math.round(averageRate * 1.3)
      },
      revenueProjection: {
        current: averageAttendance * averageRate * 12,
        optimized: optimalCapacity * averageRate * 1.1 * 12,
        increase: optimalCapacity * averageRate * 1.1 * 12 - averageAttendance * averageRate * 12
      }
    };
  };
  // Check access based on subscription tier
  const hasAccess = (feature: keyof typeof ANALYTICS_ACCESS.free) => {
    const access = ANALYTICS_ACCESS[userTier][feature];
    return access !== false && access !== undefined;
  };
  // Get filtered data based on subscription tier
  const getMarketRates = (city?: string, genre?: string) => {
    if (!hasAccess('marketRates')) return [];
    let filtered = marketRates;
    if (userTier === 'basic' && city) {
      filtered = filtered.filter(r => r.city === city);
    }
    if (genre) {
      filtered = filtered.filter(r => r.genre === genre);
    }
    return filtered;
  };
  const getBookingTrends = (months?: number) => {
    if (!hasAccess('bookingTrends')) return [];
    const access = ANALYTICS_ACCESS[userTier].bookingTrends;
    let limit = 1;
    if (access === 'last_3_months') limit = 3;else if (access === 'last_12_months') limit = 12;else if (access === 'unlimited') limit = bookingTrends.length;
    return bookingTrends.slice(0, months || limit);
  };
  const getCompetitorAnalysis = (city?: string) => {
    if (!hasAccess('competitorAnalysis')) return [];
    const access = ANALYTICS_ACCESS[userTier].competitorAnalysis;
    if (access === 'own_city' && city) {
      return competitors.filter(c => c.city === city);
    }
    return competitors;
  };
  const getDemandForecast = () => {
    if (!hasAccess('demandForecasting')) return [];
    const access = ANALYTICS_ACCESS[userTier].demandForecasting;
    const days = access === 'basic' ? 7 : 30;
    return generateDemandForecast(days);
  };
  const getGenrePopularity = () => {
    if (!hasAccess('genrePopularity')) return [];
    const access = ANALYTICS_ACCESS[userTier].genrePopularity;
    if (access === 'basic') {
      return genrePopularity.slice(0, 5);
    }
    return genrePopularity;
  };
  return {
    marketRates,
    bookingTrends,
    competitors,
    genrePopularity,
    getMarketRates,
    getBookingTrends,
    getCompetitorAnalysis,
    getDemandForecast,
    getGenrePopularity,
    calculateCapacityOptimization,
    hasAccess,
    userTier,
    ANALYTICS_ACCESS
  };
}