export interface RevenueForecast {
  artistId: string;

  // Forecast period
  forecastDate: string;
  confidence: 'low' | 'medium' | 'high';

  // Predicted amounts
  predictedIncome: number;
  predictedExpenses: number;
  predictedNet: number;

  // Range (min/max based on confidence)
  incomeRange: {
    low: number;
    high: number;
  };

  // Factors influencing forecast
  factors: {
    venueSize: number; // Impact weight
    dayOfWeek: number;
    season: number;
    genre: number;
    historicalPerformance: number;
  };

  // Breakdown
  breakdown: {
    guarantees: number;
    doorSplits: number;
    merch: number;
    other: number;
  };

  // Comparison
  vsLastYear: number; // percentage difference
  vsAverage: number;
}
export interface SeasonalTrend {
  month: string;
  averageIncome: number;
  averageExpenses: number;
  showCount: number;
  profitability: number;
}
export interface VenueTypePerformance {
  venueType: 'small' | 'medium' | 'large';
  capacityRange: string;
  averageGuarantee: number;
  averageMerch: number;
  averageTotal: number;
  showCount: number;
  profitMargin: number;
}
export interface DayOfWeekPerformance {
  day: string;
  averageIncome: number;
  showCount: number;
  averageAttendance: number;
  profitability: number;
}
export const mockRevenueForecast: RevenueForecast = {
  artistId: 'u1',
  forecastDate: '2024-01-01',
  confidence: 'high',
  predictedIncome: 2100,
  predictedExpenses: 680,
  predictedNet: 1420,
  incomeRange: {
    low: 1800,
    high: 2400
  },
  factors: {
    venueSize: 0.35,
    dayOfWeek: 0.2,
    season: 0.15,
    genre: 0.15,
    historicalPerformance: 0.15
  },
  breakdown: {
    guarantees: 1400,
    doorSplits: 0,
    merch: 600,
    other: 100
  },
  vsLastYear: 28,
  vsAverage: 15
};
export const mockSeasonalTrends: SeasonalTrend[] = [{
  month: 'January',
  averageIncome: 1200,
  averageExpenses: 450,
  showCount: 2,
  profitability: 62.5
}, {
  month: 'February',
  averageIncome: 1400,
  averageExpenses: 520,
  showCount: 3,
  profitability: 62.9
}, {
  month: 'March',
  averageIncome: 1800,
  averageExpenses: 620,
  showCount: 4,
  profitability: 65.6
}, {
  month: 'April',
  averageIncome: 2100,
  averageExpenses: 680,
  showCount: 4,
  profitability: 67.6
}, {
  month: 'May',
  averageIncome: 1900,
  averageExpenses: 640,
  showCount: 4,
  profitability: 66.3
}, {
  month: 'June',
  averageIncome: 2200,
  averageExpenses: 750,
  showCount: 5,
  profitability: 65.9
}, {
  month: 'July',
  averageIncome: 1600,
  averageExpenses: 580,
  showCount: 3,
  profitability: 63.8
}, {
  month: 'August',
  averageIncome: 1500,
  averageExpenses: 550,
  showCount: 3,
  profitability: 63.3
}, {
  month: 'September',
  averageIncome: 2000,
  averageExpenses: 670,
  showCount: 4,
  profitability: 66.5
}, {
  month: 'October',
  averageIncome: 2300,
  averageExpenses: 720,
  showCount: 5,
  profitability: 68.7
}, {
  month: 'November',
  averageIncome: 2100,
  averageExpenses: 690,
  showCount: 4,
  profitability: 67.1
}, {
  month: 'December',
  averageIncome: 1800,
  averageExpenses: 620,
  showCount: 3,
  profitability: 65.6
}];
export const mockVenueTypePerformance: VenueTypePerformance[] = [{
  venueType: 'small',
  capacityRange: '100-250',
  averageGuarantee: 350,
  averageMerch: 180,
  averageTotal: 530,
  showCount: 12,
  profitMargin: 68
}, {
  venueType: 'medium',
  capacityRange: '250-500',
  averageGuarantee: 550,
  averageMerch: 380,
  averageTotal: 930,
  showCount: 24,
  profitMargin: 66
}, {
  venueType: 'large',
  capacityRange: '500+',
  averageGuarantee: 850,
  averageMerch: 620,
  averageTotal: 1470,
  showCount: 6,
  profitMargin: 62
}];
export const mockDayOfWeekPerformance: DayOfWeekPerformance[] = [{
  day: 'Monday',
  averageIncome: 420,
  showCount: 2,
  averageAttendance: 120,
  profitability: 58
}, {
  day: 'Tuesday',
  averageIncome: 480,
  showCount: 3,
  averageAttendance: 140,
  profitability: 60
}, {
  day: 'Wednesday',
  averageIncome: 520,
  showCount: 4,
  averageAttendance: 160,
  profitability: 62
}, {
  day: 'Thursday',
  averageIncome: 680,
  showCount: 8,
  averageAttendance: 210,
  profitability: 65
}, {
  day: 'Friday',
  averageIncome: 920,
  showCount: 12,
  averageAttendance: 280,
  profitability: 68
}, {
  day: 'Saturday',
  averageIncome: 980,
  showCount: 14,
  averageAttendance: 300,
  profitability: 69
}, {
  day: 'Sunday',
  averageIncome: 580,
  showCount: 5,
  averageAttendance: 180,
  profitability: 63
}];
export function generateForecast(artistId: string, showDetails: {
  venueCapacity: number;
  date: string;
  city: string;
  genre: string;
}): RevenueForecast {
  // In real app, this would use ML model
  // For now, use simple heuristics

  const dayOfWeek = new Date(showDetails.date).getDay();
  const month = new Date(showDetails.date).getMonth();

  // Base prediction on venue size
  let baseIncome = 0;
  if (showDetails.venueCapacity < 250) {
    baseIncome = 530;
  } else if (showDetails.venueCapacity < 500) {
    baseIncome = 930;
  } else {
    baseIncome = 1470;
  }

  // Adjust for day of week (weekends +20%, weekdays -10%)
  const dayMultiplier = dayOfWeek === 5 || dayOfWeek === 6 ? 1.2 : 0.9;

  // Adjust for season (spring/fall +10%, summer/winter -5%)
  const seasonMultiplier = month >= 2 && month <= 4 || month >= 8 && month <= 10 ? 1.1 : 0.95;
  const predictedIncome = Math.round(baseIncome * dayMultiplier * seasonMultiplier);
  const predictedExpenses = Math.round(predictedIncome * 0.32);
  return {
    artistId,
    forecastDate: showDetails.date,
    confidence: 'medium',
    predictedIncome,
    predictedExpenses,
    predictedNet: predictedIncome - predictedExpenses,
    incomeRange: {
      low: Math.round(predictedIncome * 0.85),
      high: Math.round(predictedIncome * 1.15)
    },
    factors: {
      venueSize: 0.35,
      dayOfWeek: 0.2,
      season: 0.15,
      genre: 0.15,
      historicalPerformance: 0.15
    },
    breakdown: {
      guarantees: Math.round(predictedIncome * 0.65),
      doorSplits: 0,
      merch: Math.round(predictedIncome * 0.3),
      other: Math.round(predictedIncome * 0.05)
    },
    vsLastYear: 0,
    vsAverage: 0
  };
}
export function getBestPerformingMonths(limit: number = 3): SeasonalTrend[] {
  return [...mockSeasonalTrends].sort((a, b) => b.profitability - a.profitability).slice(0, limit);
}
export function getBestPerformingDays(limit: number = 3): DayOfWeekPerformance[] {
  return [...mockDayOfWeekPerformance].sort((a, b) => b.profitability - a.profitability).slice(0, limit);
}