export interface IndustryBenchmark {
  genre: string;
  venueSize: 'small' | 'medium' | 'large';

  // Averages
  avgAttendanceRate: number;
  avgPayout: number;
  avgMerchSales: number;
  avgCrowdEngagement: number;
  avgSocialMentions: number;

  // Ranges (25th, 50th, 75th percentile)
  payoutRange: {
    low: number;
    median: number;
    high: number;
  };
  merchRange: {
    low: number;
    median: number;
    high: number;
  };

  // Growth expectations
  expectedMonthlyGrowth: {
    followers: number; // percentage
    payout: number;
    venueSize: number;
  };
}
export interface ComparativeAnalysis {
  artistId: string;
  genre: string;

  // Artist's current metrics
  currentMetrics: {
    avgAttendanceRate: number;
    avgPayout: number;
    avgMerchSales: number;
    avgCrowdEngagement: number;
    avgVenueCapacity: number;
  };

  // Comparison to benchmarks
  vsIndustry: {
    attendanceRate: number; // percentage difference
    payout: number;
    merchSales: number;
    engagement: number;
  };

  // Percentile ranking
  percentileRanking: {
    overall: number; // 0-100
    payout: number;
    engagement: number;
    growth: number;
  };

  // Insights
  strengths: string[];
  opportunities: string[];
  recommendations: string[];
}
export const mockIndustryBenchmarks: IndustryBenchmark[] = [{
  genre: 'rock',
  venueSize: 'small',
  avgAttendanceRate: 68,
  avgPayout: 350,
  avgMerchSales: 180,
  avgCrowdEngagement: 6.5,
  avgSocialMentions: 8,
  payoutRange: {
    low: 200,
    median: 350,
    high: 500
  },
  merchRange: {
    low: 100,
    median: 180,
    high: 300
  },
  expectedMonthlyGrowth: {
    followers: 8,
    payout: 5,
    venueSize: 3
  }
}, {
  genre: 'rock',
  venueSize: 'medium',
  avgAttendanceRate: 75,
  avgPayout: 600,
  avgMerchSales: 350,
  avgCrowdEngagement: 7.2,
  avgSocialMentions: 15,
  payoutRange: {
    low: 400,
    median: 600,
    high: 850
  },
  merchRange: {
    low: 200,
    median: 350,
    high: 550
  },
  expectedMonthlyGrowth: {
    followers: 6,
    payout: 4,
    venueSize: 2
  }
}, {
  genre: 'indie',
  venueSize: 'small',
  avgAttendanceRate: 72,
  avgPayout: 320,
  avgMerchSales: 220,
  avgCrowdEngagement: 7.0,
  avgSocialMentions: 12,
  payoutRange: {
    low: 180,
    median: 320,
    high: 480
  },
  merchRange: {
    low: 120,
    median: 220,
    high: 350
  },
  expectedMonthlyGrowth: {
    followers: 10,
    payout: 6,
    venueSize: 4
  }
}];
export const mockComparativeAnalysis: ComparativeAnalysis = {
  artistId: 'u1',
  genre: 'rock',
  currentMetrics: {
    avgAttendanceRate: 82,
    avgPayout: 550,
    avgMerchSales: 415,
    avgCrowdEngagement: 8.25,
    avgVenueCapacity: 312
  },
  vsIndustry: {
    attendanceRate: 9.3,
    // 9.3% above industry average
    payout: 22.2,
    // 22.2% above
    merchSales: 48.6,
    // 48.6% above
    engagement: 14.6 // 14.6% above
  },
  percentileRanking: {
    overall: 78,
    payout: 72,
    engagement: 85,
    growth: 82
  },
  strengths: ['Crowd engagement significantly above average', 'Merch sales outperforming peers by 48%', 'Consistent attendance rates above 80%', 'Strong social media presence and growth'],
  opportunities: ['Venue capacity could increase to 400-500 range', 'Negotiate higher guarantees based on proven attendance', 'Expand merch offerings - current sales suggest strong demand', 'Consider touring to new markets with similar demographics'],
  recommendations: ['Target venues in the 400-500 capacity range for next quarter', 'Request $700-800 guarantees based on track record', 'Add premium merch items (signed vinyl, limited editions)', 'Book shows in Dallas and Houston to expand Texas presence']
};
export function getIndustryBenchmark(genre: string, venueCapacity: number): IndustryBenchmark | null {
  const venueSize = venueCapacity < 300 ? 'small' : venueCapacity < 600 ? 'medium' : 'large';
  return mockIndustryBenchmarks.find(b => b.genre.toLowerCase() === genre.toLowerCase() && b.venueSize === venueSize) || null;
}
export function getComparativeAnalysis(artistId: string): ComparativeAnalysis | null {
  if (artistId === 'u1') return mockComparativeAnalysis;
  return null;
}
export function calculatePercentileDifference(artistValue: number, benchmarkValue: number): number {
  if (benchmarkValue === 0) return 0;
  return (artistValue - benchmarkValue) / benchmarkValue * 100;
}
export function getPerformanceLevel(percentile: number): {
  level: string;
  color: string;
  description: string;
} {
  if (percentile >= 90) {
    return {
      level: 'Elite',
      color: 'text-purple-600 dark:text-purple-400',
      description: 'Top 10% of artists in your category'
    };
  }
  if (percentile >= 75) {
    return {
      level: 'Excellent',
      color: 'text-green-600 dark:text-green-400',
      description: 'Top 25% of artists in your category'
    };
  }
  if (percentile >= 50) {
    return {
      level: 'Above Average',
      color: 'text-blue-600 dark:text-blue-400',
      description: 'Performing better than average'
    };
  }
  if (percentile >= 25) {
    return {
      level: 'Average',
      color: 'text-yellow-600 dark:text-yellow-400',
      description: 'Meeting industry standards'
    };
  }
  return {
    level: 'Developing',
    color: 'text-orange-600 dark:text-orange-400',
    description: 'Building your career foundation'
  };
}