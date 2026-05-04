export type TransactionType = 'income' | 'expense';
export type IncomeCategory = 'guarantee' | 'door-split' | 'merch' | 'tips' | 'streaming' | 'other';
export type ExpenseCategory = 'travel-gas' | 'travel-tolls' | 'lodging' | 'meals' | 'equipment' | 'maintenance' | 'marketing' | 'supplies' | 'insurance' | 'fees' | 'other';
export interface Transaction {
  id: string;
  artistId: string;

  // Transaction details
  type: TransactionType;
  category: IncomeCategory | ExpenseCategory;
  amount: number;
  date: string;

  // Description
  description: string;
  notes?: string;

  // Related entities
  showId?: string;
  venueName?: string;

  // Tax info
  taxDeductible: boolean;
  taxCategory?: string;

  // Receipt
  receiptUrl?: string;

  // Metadata
  createdAt: string;
}
export interface FinancialSummary {
  artistId: string;
  period: 'month' | 'quarter' | 'year' | 'all-time';

  // Income
  totalIncome: number;
  incomeByCategory: Record<IncomeCategory, number>;

  // Expenses
  totalExpenses: number;
  expensesByCategory: Record<ExpenseCategory, number>;

  // Net
  netIncome: number;
  profitMargin: number;

  // Tax estimates
  estimatedTaxLiability: number;
  deductibleExpenses: number;

  // Trends
  incomeGrowth: number; // percentage
  expenseGrowth: number;

  // Period
  startDate: string;
  endDate: string;
}
export const mockTransactions: Transaction[] = [
// Income transactions
{
  id: 'tx1',
  artistId: 'u1',
  type: 'income',
  category: 'guarantee',
  amount: 500,
  date: '2023-11-15',
  description: 'Show guarantee - The Velvet Lounge',
  showId: 's1',
  venueName: 'The Velvet Lounge',
  taxDeductible: false,
  taxCategory: 'Performance Income',
  createdAt: '2023-11-16T02:00:00Z'
}, {
  id: 'tx2',
  artistId: 'u1',
  type: 'income',
  category: 'merch',
  amount: 450,
  date: '2023-11-15',
  description: 'Merch sales - The Velvet Lounge',
  showId: 's1',
  venueName: 'The Velvet Lounge',
  taxDeductible: false,
  taxCategory: 'Merchandise Sales',
  createdAt: '2023-11-16T02:00:00Z'
}, {
  id: 'tx3',
  artistId: 'u1',
  type: 'income',
  category: 'guarantee',
  amount: 600,
  date: '2023-10-20',
  description: 'Show guarantee - Mohawk Austin',
  showId: 's4',
  venueName: 'Mohawk Austin',
  taxDeductible: false,
  taxCategory: 'Performance Income',
  createdAt: '2023-10-21T01:30:00Z'
}, {
  id: 'tx4',
  artistId: 'u1',
  type: 'income',
  category: 'merch',
  amount: 380,
  date: '2023-10-20',
  description: 'Merch sales - Mohawk Austin',
  showId: 's4',
  venueName: 'Mohawk Austin',
  taxDeductible: false,
  taxCategory: 'Merchandise Sales',
  createdAt: '2023-10-21T01:30:00Z'
},
// Expense transactions
{
  id: 'tx5',
  artistId: 'u1',
  type: 'expense',
  category: 'travel-gas',
  amount: 85,
  date: '2023-11-14',
  description: 'Gas for Austin show',
  notes: 'Round trip to venue',
  taxDeductible: true,
  taxCategory: 'Vehicle Expenses',
  receiptUrl: 'https://example.com/receipt1.pdf',
  createdAt: '2023-11-14T18:00:00Z'
}, {
  id: 'tx6',
  artistId: 'u1',
  type: 'expense',
  category: 'meals',
  amount: 45,
  date: '2023-11-15',
  description: 'Dinner before show',
  taxDeductible: true,
  taxCategory: 'Meals & Entertainment',
  createdAt: '2023-11-15T19:00:00Z'
}, {
  id: 'tx7',
  artistId: 'u1',
  type: 'expense',
  category: 'equipment',
  amount: 120,
  date: '2023-11-10',
  description: 'Guitar strings and cables',
  taxDeductible: true,
  taxCategory: 'Equipment & Supplies',
  receiptUrl: 'https://example.com/receipt2.pdf',
  createdAt: '2023-11-10T14:00:00Z'
}, {
  id: 'tx8',
  artistId: 'u1',
  type: 'expense',
  category: 'marketing',
  amount: 200,
  date: '2023-11-01',
  description: 'Facebook ads for upcoming shows',
  taxDeductible: true,
  taxCategory: 'Advertising & Promotion',
  createdAt: '2023-11-01T10:00:00Z'
}, {
  id: 'tx9',
  artistId: 'u1',
  type: 'expense',
  category: 'lodging',
  amount: 110,
  date: '2023-10-19',
  description: 'Hotel - Dallas show',
  taxDeductible: true,
  taxCategory: 'Travel - Lodging',
  receiptUrl: 'https://example.com/receipt3.pdf',
  createdAt: '2023-10-19T22:00:00Z'
}];
export const mockFinancialSummary: FinancialSummary = {
  artistId: 'u1',
  period: 'year',
  totalIncome: 18500,
  incomeByCategory: {
    guarantee: 12800,
    'door-split': 2100,
    merch: 3200,
    tips: 280,
    streaming: 120,
    other: 0
  },
  totalExpenses: 6240,
  expensesByCategory: {
    'travel-gas': 1450,
    'travel-tolls': 180,
    lodging: 1680,
    meals: 920,
    equipment: 780,
    maintenance: 340,
    marketing: 520,
    supplies: 220,
    insurance: 150,
    fees: 0,
    other: 0
  },
  netIncome: 12260,
  profitMargin: 66.3,
  estimatedTaxLiability: 3065,
  deductibleExpenses: 6240,
  incomeGrowth: 45,
  expenseGrowth: 32,
  startDate: '2023-01-01',
  endDate: '2023-12-31'
};
export function getTransactions(artistId: string, filters?: {
  type?: TransactionType;
  startDate?: string;
  endDate?: string;
  category?: string;
}): Transaction[] {
  let transactions = mockTransactions.filter(t => t.artistId === artistId);
  if (filters?.type) {
    transactions = transactions.filter(t => t.type === filters.type);
  }
  if (filters?.startDate) {
    transactions = transactions.filter(t => t.date >= filters.startDate!);
  }
  if (filters?.endDate) {
    transactions = transactions.filter(t => t.date <= filters.endDate!);
  }
  if (filters?.category) {
    transactions = transactions.filter(t => t.category === filters.category);
  }
  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
export function getFinancialSummary(artistId: string, period: 'month' | 'quarter' | 'year' | 'all-time'): FinancialSummary {
  // In real app, this would calculate based on period
  return mockFinancialSummary;
}
export function calculateTaxLiability(totalIncome: number, deductibleExpenses: number, selfEmploymentTaxRate: number = 0.153, incomeTaxRate: number = 0.22): number {
  const netIncome = totalIncome - deductibleExpenses;
  const selfEmploymentTax = netIncome * selfEmploymentTaxRate;
  const incomeTax = (netIncome - selfEmploymentTax * 0.5) * incomeTaxRate;
  return Math.round(selfEmploymentTax + incomeTax);
}