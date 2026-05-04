export interface PricingRecommendation {
  artistId: string;

  // Current pricing
  currentAverageGuarantee: number;

  // Recommended pricing
  recommendedGuarantee: number;
  confidenceLevel: 'low' | 'medium' | 'high';

  // Range
  priceRange: {
    minimum: number;
    target: number;
    stretch: number;
  };

  // Factors
  factors: {
    venueCapacity: number;
    location: string;
    dayOfWeek: string;
    seasonality: string;
    yourDrawPower: number;
    marketRate: number;
  };

  // Justification
  reasoning: string[];

  // Negotiation tips
  negotiationTips: string[];

  // Comparison
  vsMarketAverage: number; // percentage
  vsYourHistory: number;
}
export interface BreakEvenAnalysis {
  artistId: string;
  showId?: string;

  // Costs
  fixedCosts: number;
  variableCosts: number;
  totalCosts: number;

  // Cost breakdown
  costBreakdown: {
    travel: number;
    lodging: number;
    meals: number;
    equipment: number;
    marketing: number;
    other: number;
  };

  // Revenue scenarios
  scenarios: {
    pessimistic: {
      guarantee: number;
      merch: number;
      total: number;
      profit: number;
      profitMargin: number;
    };
    realistic: {
      guarantee: number;
      merch: number;
      total: number;
      profit: number;
      profitMargin: number;
    };
    optimistic: {
      guarantee: number;
      merch: number;
      total: number;
      profit: number;
      profitMargin: number;
    };
  };

  // Break-even points
  breakEven: {
    minimumGuarantee: number;
    minimumAttendance: number;
    minimumTicketPrice: number;
  };

  // Recommendations
  recommendations: string[];
}
export interface MarketRate {
  genre: string;
  venueCapacity: number;
  location: string;

  // Rate data
  averageGuarantee: number;
  medianGuarantee: number;
  range: {
    low: number;
    high: number;
  };

  // Additional income
  averageMerch: number;
  averageTips: number;

  // Sample size
  dataPoints: number;
  lastUpdated: string;
}
export const mockPricingRecommendation: PricingRecommendation = {
  artistId: 'u1',
  currentAverageGuarantee: 550,
  recommendedGuarantee: 650,
  confidenceLevel: 'high',
  priceRange: {
    minimum: 550,
    target: 650,
    stretch: 750
  },
  factors: {
    venueCapacity: 350,
    location: 'Austin, TX',
    dayOfWeek: 'Friday',
    seasonality: 'Peak (Spring/Fall)',
    yourDrawPower: 280,
    marketRate: 600
  },
  reasoning: ['Your recent shows consistently sell 280+ tickets', 'Market rate for 350-cap venues in Austin is $600', "You're drawing 80%+ capacity - above average", 'Strong merch sales ($400+ per show) indicate engaged fanbase', 'Promoters are rebooking you - sign of value', 'Your social media growth (74% YoY) supports higher rates'],
  negotiationTips: ['Lead with your recent sell-out at The Velvet Lounge', 'Mention your 95% completion rate and reliability', 'Offer to promote heavily on social media', 'Be willing to accept $600 for first show, $650 for return booking', 'Ask about door split as alternative if they resist guarantee'],
  vsMarketAverage: 8.3,
  vsYourHistory: 18.2
};
export const mockBreakEvenAnalysis: BreakEvenAnalysis = {
  artistId: 'u1',
  fixedCosts: 280,
  variableCosts: 120,
  totalCosts: 400,
  costBreakdown: {
    travel: 85,
    lodging: 0,
    meals: 45,
    equipment: 30,
    marketing: 40,
    other: 200
  },
  scenarios: {
    pessimistic: {
      guarantee: 400,
      merch: 200,
      total: 600,
      profit: 200,
      profitMargin: 33.3
    },
    realistic: {
      guarantee: 550,
      merch: 350,
      total: 900,
      profit: 500,
      profitMargin: 55.6
    },
    optimistic: {
      guarantee: 650,
      merch: 500,
      total: 1150,
      profit: 750,
      profitMargin: 65.2
    }
  },
  breakEven: {
    minimumGuarantee: 400,
    minimumAttendance: 160,
    minimumTicketPrice: 15
  },
  recommendations: ["Your break-even is $400 - don't accept less", 'Target $550+ guarantees for healthy profit margin', 'Merch is 40% of revenue - invest in quality products', 'Consider door split if venue offers 70%+ and expects 250+ attendance', 'Local shows are most profitable (no lodging costs)']
};
export const mockMarketRates: MarketRate[] = [{
  genre: 'rock',
  venueCapacity: 300,
  location: 'Austin, TX',
  averageGuarantee: 550,
  medianGuarantee: 500,
  range: {
    low: 350,
    high: 750
  },
  averageMerch: 320,
  averageTips: 50,
  dataPoints: 142,
  lastUpdated: '2024-01-15'
}, {
  genre: 'indie',
  venueCapacity: 300,
  location: 'Austin, TX',
  averageGuarantee: 480,
  medianGuarantee: 450,
  range: {
    low: 300,
    high: 650
  },
  averageMerch: 380,
  averageTips: 45,
  dataPoints: 98,
  lastUpdated: '2024-01-15'
}];
export function getPricingRecommendation(artistId: string, showDetails?: {
  venueCapacity: number;
  location: string;
  date: string;
}): PricingRecommendation {
  // In real app, this would use ML model
  return mockPricingRecommendation;
}
export function calculateBreakEven(artistId: string, costs: {
  travel: number;
  lodging: number;
  meals: number;
  equipment: number;
  marketing: number;
  other: number;
}): BreakEvenAnalysis {
  const totalCosts = Object.values(costs).reduce((sum, cost) => sum + cost, 0);

  // Calculate scenarios
  const pessimisticGuarantee = totalCosts * 1.5;
  const realisticGuarantee = totalCosts * 2.25;
  const optimisticGuarantee = totalCosts * 2.75;
  return {
    artistId,
    fixedCosts: costs.equipment + costs.marketing + costs.other,
    variableCosts: costs.travel + costs.lodging + costs.meals,
    totalCosts,
    costBreakdown: costs,
    scenarios: {
      pessimistic: {
        guarantee: Math.round(pessimisticGuarantee),
        merch: Math.round(pessimisticGuarantee * 0.5),
        total: Math.round(pessimisticGuarantee * 1.5),
        profit: Math.round(pessimisticGuarantee * 0.5),
        profitMargin: 33.3
      },
      realistic: {
        guarantee: Math.round(realisticGuarantee),
        merch: Math.round(realisticGuarantee * 0.64),
        total: Math.round(realisticGuarantee * 1.64),
        profit: Math.round(realisticGuarantee * 1.25),
        profitMargin: 55.6
      },
      optimistic: {
        guarantee: Math.round(optimisticGuarantee),
        merch: Math.round(optimisticGuarantee * 0.77),
        total: Math.round(optimisticGuarantee * 1.77),
        profit: Math.round(optimisticGuarantee * 1.88),
        profitMargin: 65.2
      }
    },
    breakEven: {
      minimumGuarantee: Math.round(totalCosts),
      minimumAttendance: Math.round(totalCosts / 15),
      minimumTicketPrice: 15
    },
    recommendations: []
  };
}
export function getMarketRate(genre: string, venueCapacity: number, location: string): MarketRate | null {
  return mockMarketRates.find(mr => mr.genre === genre && Math.abs(mr.venueCapacity - venueCapacity) < 100 && mr.location === location) || null;
}
export function shouldNegotiateHigher(currentOffer: number, recommendedPrice: number, yourDrawPower: number, venueCapacity: number): {
  shouldNegotiate: boolean;
  counterOffer: number;
  reasoning: string;
} {
  const drawRate = yourDrawPower / venueCapacity;
  if (currentOffer >= recommendedPrice) {
    return {
      shouldNegotiate: false,
      counterOffer: currentOffer,
      reasoning: 'Offer meets or exceeds recommended rate'
    };
  }
  if (drawRate >= 0.8) {
    return {
      shouldNegotiate: true,
      counterOffer: recommendedPrice,
      reasoning: 'You consistently draw 80%+ capacity - you have leverage'
    };
  }
  if (drawRate >= 0.65) {
    return {
      shouldNegotiate: true,
      counterOffer: Math.round((currentOffer + recommendedPrice) / 2),
      reasoning: 'Your draw power supports a higher rate'
    };
  }
  return {
    shouldNegotiate: false,
    counterOffer: currentOffer,
    reasoning: 'Build your draw power before negotiating higher rates'
  };
}