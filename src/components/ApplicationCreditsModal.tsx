import React, { useState } from 'react';
import { X, Zap, Clock, Gift, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { useApplicationCredits, CreditPackage } from '../hooks/useApplicationCredits';
interface ApplicationCreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  onSuccess?: () => void;
}
export function ApplicationCreditsModal({
  isOpen,
  onClose,
  userId,
  onSuccess
}: ApplicationCreditsModalProps) {
  const {
    purchaseCredits,
    CREDIT_PACKAGES,
    getTotalAvailableCredits
  } = useApplicationCredits();
  const [selectedPackage, setSelectedPackage] = useState<CreditPackage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const availableCredits = getTotalAvailableCredits(userId);
  const handlePurchase = async () => {
    if (!selectedPackage) return;
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    await purchaseCredits(userId, selectedPackage.id);
    setIsProcessing(false);
    if (onSuccess) onSuccess();
    onClose();
  };
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-3xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-t-2xl z-10">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors text-white">
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">
                Application Credits
              </h2>
              <p className="text-green-100">
                Never miss an opportunity - buy credits that never expire
              </p>
            </div>
          </div>
        </div>

        {/* Current Balance */}
        <div className="p-6 bg-green-50 dark:bg-green-950/20 border-b border-green-200 dark:border-green-900/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Your Current Balance
              </p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                {availableCredits} Credits
              </p>
            </div>
            <Zap className="w-12 h-12 text-green-600 dark:text-green-400 opacity-20" />
          </div>
        </div>

        {/* Credit Packages */}
        <div className="p-6">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Package
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {CREDIT_PACKAGES.map(pkg => <Card key={pkg.id} className={`p-5 cursor-pointer transition-all relative ${selectedPackage?.id === pkg.id ? 'ring-2 ring-green-600 shadow-lg scale-105' : 'hover:shadow-md'} ${pkg.popular ? 'border-green-500 dark:border-green-600' : ''}`} onClick={() => setSelectedPackage(pkg)}>
                {pkg.popular && <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-600 to-emerald-600 text-white border-none">
                    Best Value
                  </Badge>}

                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                    {pkg.name}
                  </p>
                  <div className="flex items-baseline justify-center gap-1 mb-2">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      {pkg.credits}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      credits
                    </span>
                  </div>
                  {pkg.bonus && <div className="flex items-center justify-center gap-1 text-green-600 dark:text-green-400 mb-2">
                      <Gift className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        +{pkg.bonus} bonus
                      </span>
                    </div>}
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">
                    ${pkg.price}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    ${(pkg.price / (pkg.credits + (pkg.bonus || 0))).toFixed(2)}{' '}
                    per credit
                  </p>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    <span>Valid for {pkg.validityDays} days</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    <span>Use on any opening</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    <span>No subscription required</span>
                  </div>
                </div>

                {selectedPackage?.id === pkg.id && <div className="mt-4 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                    <p className="text-xs font-medium text-green-700 dark:text-green-300">
                      Selected
                    </p>
                  </div>}
              </Card>)}
          </div>

          {/* Benefits */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center">
              <Clock className="w-4 h-4 mr-2 text-green-600 dark:text-green-400" />
              Why Buy Credits?
            </h4>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Never expire</strong> within validity period - use
                  them when you need them
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>No subscription</strong> - perfect for occasional
                  applicants
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Stack with your plan</strong> - credits work alongside
                  your monthly limit
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Bonus credits</strong> on larger packages
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              💳 Secure payment • Instant delivery
            </p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handlePurchase} disabled={!selectedPackage || isProcessing} className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-none min-w-[140px]">
                {isProcessing ? 'Processing...' : selectedPackage ? `Purchase $${selectedPackage.price}` : 'Select Package'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>;
}