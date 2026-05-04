export interface TaxCategory {
  id: string;
  name: string;
  description: string;
  irsCategoryCode?: string;
  deductible: boolean;
  deductionRate: number; // 0-100 percentage
  requiresReceipt: boolean;
  examples: string[];
}
export interface TaxReport {
  artistId: string;
  year: number;

  // Income
  totalIncome: number;
  incomeBreakdown: {
    performanceIncome: number;
    merchandiseSales: number;
    streamingRoyalties: number;
    other: number;
  };

  // Expenses
  totalExpenses: number;
  deductibleExpenses: number;
  expenseBreakdown: Record<string, number>;

  // Tax calculations
  netIncome: number;
  selfEmploymentTax: number;
  incomeTax: number;
  totalTaxLiability: number;

  // Quarterly estimates
  quarterlyPayments: {
    q1: number;
    q2: number;
    q3: number;
    q4: number;
  };

  // 1099 info
  form1099Income: number;
  reportableVenues: Array<{
    venueName: string;
    ein?: string;
    amount: number;
  }>;

  // Deductions
  standardDeduction: number;
  itemizedDeductions: number;
  recommendedDeduction: 'standard' | 'itemized';

  // Generated
  generatedAt: string;
}
export const mockTaxCategories: TaxCategory[] = [{
  id: 'tc1',
  name: 'Vehicle Expenses - Mileage',
  description: 'Business mileage for travel to shows, rehearsals, and meetings',
  irsCategoryCode: 'CAR',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: false,
  examples: ['Driving to venue for show', 'Travel to band practice', 'Meeting with promoters', 'Equipment pickup/delivery']
}, {
  id: 'tc2',
  name: 'Vehicle Expenses - Gas & Maintenance',
  description: 'Actual vehicle expenses (alternative to mileage)',
  irsCategoryCode: 'CAR',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Gas for tour', 'Oil changes', 'Tire replacement', 'Vehicle repairs']
}, {
  id: 'tc3',
  name: 'Travel - Lodging',
  description: 'Hotel and accommodation expenses for out-of-town shows',
  irsCategoryCode: 'TRV',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Hotel for overnight show', 'Airbnb during tour', 'Camping fees']
}, {
  id: 'tc4',
  name: 'Meals & Entertainment',
  description: 'Business meals (50% deductible)',
  irsCategoryCode: 'MEL',
  deductible: true,
  deductionRate: 50,
  requiresReceipt: true,
  examples: ['Dinner with promoter', 'Meals during travel', 'Band meeting meals']
}, {
  id: 'tc5',
  name: 'Equipment & Instruments',
  description: 'Musical instruments and performance equipment',
  irsCategoryCode: 'EQP',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Guitar purchase', 'Amplifier', 'Microphones', 'Cables and accessories', 'Instrument cases']
}, {
  id: 'tc6',
  name: 'Equipment Maintenance & Repairs',
  description: 'Repairs and maintenance of equipment',
  irsCategoryCode: 'REP',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Guitar setup and repairs', 'Amp servicing', 'Drum head replacement', 'Equipment cleaning']
}, {
  id: 'tc7',
  name: 'Supplies',
  description: 'Consumable supplies for performances',
  irsCategoryCode: 'SUP',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Guitar strings', 'Drum sticks', 'Picks', 'Cables', 'Batteries']
}, {
  id: 'tc8',
  name: 'Advertising & Promotion',
  description: 'Marketing and promotional expenses',
  irsCategoryCode: 'ADV',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Social media ads', 'Poster printing', 'Website hosting', 'Press kit materials', 'Photography']
}, {
  id: 'tc9',
  name: 'Professional Services',
  description: 'Fees for professional services',
  irsCategoryCode: 'LEG',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Accountant fees', 'Lawyer fees', 'Booking agent commission', 'Manager fees']
}, {
  id: 'tc10',
  name: 'Insurance',
  description: 'Business insurance premiums',
  irsCategoryCode: 'INS',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Equipment insurance', 'Liability insurance', 'Vehicle insurance (business portion)']
}, {
  id: 'tc11',
  name: 'Education & Training',
  description: 'Professional development and education',
  irsCategoryCode: 'EDU',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Music lessons', 'Workshops and masterclasses', 'Industry conferences', 'Online courses']
}, {
  id: 'tc12',
  name: 'Home Office',
  description: 'Home office expenses (if applicable)',
  irsCategoryCode: 'OFF',
  deductible: true,
  deductionRate: 100,
  requiresReceipt: true,
  examples: ['Portion of rent/mortgage', 'Utilities (business portion)', 'Internet', 'Office supplies']
}];
export const mockTaxReport: TaxReport = {
  artistId: 'u1',
  year: 2023,
  totalIncome: 18500,
  incomeBreakdown: {
    performanceIncome: 14900,
    merchandiseSales: 3200,
    streamingRoyalties: 280,
    other: 120
  },
  totalExpenses: 6240,
  deductibleExpenses: 5920,
  expenseBreakdown: {
    'Vehicle Expenses': 1630,
    'Travel - Lodging': 1680,
    'Meals & Entertainment': 460,
    'Equipment & Supplies': 1000,
    'Advertising & Promotion': 520,
    Insurance: 150,
    'Professional Services': 480
  },
  netIncome: 12580,
  selfEmploymentTax: 1925,
  incomeTax: 2468,
  totalTaxLiability: 4393,
  quarterlyPayments: {
    q1: 1098,
    q2: 1098,
    q3: 1098,
    q4: 1099
  },
  form1099Income: 14900,
  reportableVenues: [{
    venueName: 'The Velvet Lounge',
    ein: '12-3456789',
    amount: 4500
  }, {
    venueName: 'Mohawk Austin',
    amount: 3600
  }, {
    venueName: 'Deep Ellum Art Company',
    amount: 2800
  }],
  standardDeduction: 13850,
  itemizedDeductions: 5920,
  recommendedDeduction: 'standard',
  generatedAt: '2024-01-15T10:00:00Z'
};
export function getTaxCategories(): TaxCategory[] {
  return mockTaxCategories;
}
export function getTaxCategory(categoryId: string): TaxCategory | undefined {
  return mockTaxCategories.find(tc => tc.id === categoryId);
}
export function generateTaxReport(artistId: string, year: number): TaxReport {
  // In real app, this would calculate from actual transactions
  return mockTaxReport;
}
export function calculateQuarterlyEstimates(totalTaxLiability: number): {
  q1: number;
  q2: number;
  q3: number;
  q4: number;
} {
  const quarterlyAmount = Math.ceil(totalTaxLiability / 4);
  return {
    q1: quarterlyAmount,
    q2: quarterlyAmount,
    q3: quarterlyAmount,
    q4: totalTaxLiability - quarterlyAmount * 3 // Remainder in Q4
  };
}
export function shouldItemize(itemizedDeductions: number, standardDeduction: number): boolean {
  return itemizedDeductions > standardDeduction;
}
export function getMileageRate(year: number): number {
  // IRS standard mileage rates
  const rates: Record<number, number> = {
    2023: 0.655,
    2024: 0.67
  };
  return rates[year] || 0.655;
}