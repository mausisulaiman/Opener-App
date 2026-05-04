import React, { useState } from 'react';
import { Info, Shield, CreditCard, Scale, FileText, Umbrella, Heart } from 'lucide-react';
interface TransactionFeeTooltipProps {
  feePercentage: number;
  isWaived?: boolean;
  waivedReason?: string;
}
export function TransactionFeeTooltip({
  feePercentage,
  isWaived = false,
  waivedReason
}: TransactionFeeTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  return <div className="relative inline-block">
      <button onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)} onClick={() => setIsOpen(!isOpen)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors" aria-label="Transaction fee information">
        <Info className="w-4 h-4 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" />
      </button>

      {isOpen && <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-80">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-5 animate-in fade-in slide-in-from-bottom-2 duration-200">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
              <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                  Platform Service Fee
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {isWaived ? 'Waived Today!' : `${feePercentage}% of transaction`}
                </p>
              </div>
            </div>

            {/* Waived Notice */}
            {isWaived && waivedReason && <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Heart className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <p className="font-medium text-green-900 dark:text-green-100 text-sm">
                    Fee Waived
                  </p>
                </div>
                <p className="text-xs text-green-700 dark:text-green-300">
                  {waivedReason}
                </p>
              </div>}

            {/* Benefits */}
            <div className="space-y-3">
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                What's included:
              </p>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-indigo-50 dark:bg-indigo-900/20 rounded flex items-center justify-center flex-shrink-0">
                  <Shield className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-900 dark:text-white">
                    Escrow Protection
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Funds held securely until show completion
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-purple-50 dark:bg-purple-900/20 rounded flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-900 dark:text-white">
                    Payment Processing
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Secure transactions & fraud prevention
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-blue-50 dark:bg-blue-900/20 rounded flex items-center justify-center flex-shrink-0">
                  <Scale className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-900 dark:text-white">
                    Dispute Resolution
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Professional mediation & support
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-green-50 dark:bg-green-900/20 rounded flex items-center justify-center flex-shrink-0">
                  <FileText className="w-3 h-3 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-900 dark:text-white">
                    Contract Enforcement
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Legal backing for all agreements
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-orange-50 dark:bg-orange-900/20 rounded flex items-center justify-center flex-shrink-0">
                  <Umbrella className="w-3 h-3 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-900 dark:text-white">
                    Insurance Coverage
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Liability protection for both parties
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  Holiday Policy:
                </span>{' '}
                All transaction fees are waived on US federal holidays,
                including Juneteenth, to celebrate community and support
                artists.
              </p>
            </div>

            {/* Arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
              <div className="w-3 h-3 bg-white dark:bg-gray-800 border-r border-b border-gray-200 dark:border-gray-700 transform rotate-45" />
            </div>
          </div>
        </div>}
    </div>;
}