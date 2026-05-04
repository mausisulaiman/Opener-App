import React from 'react';
import { Shield, Check } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { INSURANCE_PRODUCTS } from '../hooks/useInsuranceAndLegal';
interface InsuranceCardProps {
  type: keyof typeof INSURANCE_PRODUCTS;
  bookingAmount: number;
  onPurchase: () => void;
  isPurchased?: boolean;
}
export function InsuranceCard({
  type,
  bookingAmount,
  onPurchase,
  isPurchased = false
}: InsuranceCardProps) {
  const product = INSURANCE_PRODUCTS[type];
  const premium = Math.min(product.basePremium + bookingAmount * product.premiumPercentage, product.maxPremium);
  const coverage = product.coverage(bookingAmount);
  return <Card className={`p-6 transition-all ${isPurchased ? 'border-2 border-green-500 bg-green-50 dark:bg-green-950/20' : 'hover:shadow-lg'}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-2xl">
            {product.icon}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">
              {product.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {product.description}
            </p>
          </div>
        </div>
        {isPurchased && <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
            <Check className="w-3 h-3 mr-1" />
            Active
          </Badge>}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            Premium
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            ${premium.toFixed(2)}
          </p>
        </div>
        <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            Coverage
          </p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            ${coverage.toLocaleString()}
          </p>
        </div>
      </div>

      {!isPurchased && <Button onClick={onPurchase} fullWidth>
          <Shield className="w-4 h-4 mr-2" />
          Purchase Insurance
        </Button>}
    </Card>;
}