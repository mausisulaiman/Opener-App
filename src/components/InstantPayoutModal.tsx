import React, { useState } from 'react';
import { X, Zap, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { PaymentMethodSelector } from './PaymentMethodSelector';
import { useFlexiblePayments } from '../hooks/useFlexiblePayments';
interface InstantPayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableBalance: number;
  userId: string;
}
export function InstantPayoutModal({
  isOpen,
  onClose,
  availableBalance,
  userId
}: InstantPayoutModalProps) {
  const {
    paymentMethods,
    requestInstantPayout,
    calculateInstantPayoutDetails
  } = useFlexiblePayments();
  const [selectedMethodId, setSelectedMethodId] = useState<string>();
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const payoutDetails = calculateInstantPayoutDetails(availableBalance);
  const handleRequestPayout = async () => {
    if (!selectedMethodId) return;
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    await requestInstantPayout(userId, availableBalance, selectedMethodId);
    setIsProcessing(false);
    setSuccess(true);
  };
  if (!isOpen) return null;
  if (success) {
    return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Payout Requested!
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            ${payoutDetails.netAmount.toFixed(2)} is on its way
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Estimated arrival: {payoutDetails.instantArrival}
          </p>
          <Button onClick={onClose} fullWidth>
            Done
          </Button>
        </Card>
      </div>;
  }
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <Card className="w-full max-w-2xl my-8">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 z-10">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                <Zap className="w-6 h-6 text-yellow-500" />
                Instant Payout
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get your money in 30 minutes
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Comparison */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-gray-400" />
                <p className="font-bold text-gray-900 dark:text-white">
                  Standard
                </p>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                ${availableBalance.toFixed(2)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Arrives {payoutDetails.standardPayoutDate.toLocaleDateString()}
              </p>
              <Badge className="mt-2 bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                No Fee
              </Badge>
            </div>

            <div className="p-4 border-2 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                <p className="font-bold text-gray-900 dark:text-white">
                  Instant
                </p>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                ${payoutDetails.netAmount.toFixed(2)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Arrives in {payoutDetails.instantArrival}
              </p>
              <Badge className="mt-2 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                {payoutDetails.feePercentage}% Fee
              </Badge>
            </div>
          </div>

          {/* Fee Breakdown */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <h4 className="font-bold text-gray-900 dark:text-white mb-3">
              Fee Breakdown
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">
                  Available Balance
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  ${availableBalance.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">
                  Instant Payout Fee ({payoutDetails.feePercentage}%)
                </span>
                <span className="font-medium text-red-600 dark:text-red-400">
                  -${payoutDetails.fee.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700 font-bold">
                <span className="text-gray-900 dark:text-white">
                  You Receive
                </span>
                <span className="text-green-600 dark:text-green-400 text-lg">
                  ${payoutDetails.netAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <PaymentMethodSelector paymentMethods={paymentMethods} selectedMethodId={selectedMethodId} onSelect={setSelectedMethodId} onAddNew={() => {}} />

          {/* Warning */}
          <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-xl">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800 dark:text-blue-200">
                <p className="font-medium mb-1">Instant payout details:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Funds typically arrive within 30 minutes</li>
                  <li>
                    • {payoutDetails.feePercentage}% fee applies to instant
                    payouts
                  </li>
                  <li>• Standard payouts (7 days) have no fees</li>
                  <li>• Available 24/7, including weekends</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} fullWidth>
              Cancel
            </Button>
            <Button onClick={handleRequestPayout} disabled={!selectedMethodId || isProcessing} fullWidth className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-none">
              {isProcessing ? 'Processing...' : <>
                  <Zap className="w-4 h-4 mr-2" />
                  Request Instant Payout
                </>}
            </Button>
          </div>
        </div>
      </Card>
    </div>;
}