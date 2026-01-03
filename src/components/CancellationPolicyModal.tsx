import React, { useState } from 'react';
import { X, AlertTriangle, CheckCircle, XCircle, DollarSign } from 'lucide-react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
interface CancellationPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  showDate: string;
  totalAmount: number;
  onConfirmCancellation?: (isForceMajeure: boolean) => void;
}
export function CancellationPolicyModal({
  isOpen,
  onClose,
  showDate,
  totalAmount,
  onConfirmCancellation
}: CancellationPolicyModalProps) {
  const [isForceMajeure, setIsForceMajeure] = useState(false);
  if (!isOpen) return null;
  const showDateObj = new Date(showDate);
  const today = new Date();
  const daysUntilShow = Math.ceil((showDateObj.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const getRefundInfo = () => {
    if (isForceMajeure) {
      return {
        percentage: 100,
        amount: totalAmount,
        fee: 0,
        color: 'green'
      };
    }
    if (daysUntilShow >= 30) {
      return {
        percentage: 100,
        amount: totalAmount,
        fee: 0,
        color: 'green'
      };
    }
    if (daysUntilShow >= 15) {
      return {
        percentage: 50,
        amount: totalAmount * 0.5,
        fee: totalAmount * 0.5,
        color: 'yellow'
      };
    }
    return {
      percentage: 0,
      amount: 0,
      fee: totalAmount,
      color: 'red'
    };
  };
  const refundInfo = getRefundInfo();
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Cancellation Policy
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Show date: {showDateObj.toLocaleDateString()} ({daysUntilShow}{' '}
              days away)
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Current Refund Amount */}
          <div className={`p-6 rounded-xl border-2 ${refundInfo.color === 'green' ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/50' : refundInfo.color === 'yellow' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-900/50' : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/50'}`}>
            <div className="flex items-start gap-3 mb-4">
              {refundInfo.percentage === 100 ? <CheckCircle className={`w-6 h-6 ${refundInfo.color === 'green' ? 'text-green-600 dark:text-green-400' : ''}`} /> : refundInfo.percentage === 50 ? <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" /> : <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />}
              <div className="flex-1">
                <h3 className={`text-lg font-bold mb-1 ${refundInfo.color === 'green' ? 'text-green-900 dark:text-green-100' : refundInfo.color === 'yellow' ? 'text-yellow-900 dark:text-yellow-100' : 'text-red-900 dark:text-red-100'}`}>
                  {isForceMajeure ? 'Force Majeure Cancellation' : `${refundInfo.percentage}% Refund`}
                </h3>
                <p className={`text-sm ${refundInfo.color === 'green' ? 'text-green-800 dark:text-green-200' : refundInfo.color === 'yellow' ? 'text-yellow-800 dark:text-yellow-200' : 'text-red-800 dark:text-red-200'}`}>
                  {isForceMajeure ? 'Full refund with documentation of emergency or weather event' : daysUntilShow >= 30 ? 'Cancelling more than 30 days before the show' : daysUntilShow >= 15 ? 'Cancelling 15-29 days before the show' : 'Cancelling less than 14 days before the show'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Refund Amount
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${refundInfo.amount.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Cancellation Fee
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${refundInfo.fee.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Policy Breakdown */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
              Cancellation Policy Breakdown
            </h3>
            <div className="space-y-3">
              <PolicyTier days="30+ days before show" refund="100%" fee="$0" isActive={daysUntilShow >= 30 && !isForceMajeure} />
              <PolicyTier days="15-29 days before show" refund="50%" fee={`$${(totalAmount * 0.5).toFixed(2)}`} isActive={daysUntilShow >= 15 && daysUntilShow < 30 && !isForceMajeure} />
              <PolicyTier days="Less than 14 days" refund="0%" fee={`$${totalAmount.toFixed(2)}`} isActive={daysUntilShow < 15 && !isForceMajeure} />
              <PolicyTier days="Force Majeure (Emergency/Weather)" refund="100%" fee="$0" isActive={isForceMajeure} highlight />
            </div>
          </div>

          {/* Force Majeure Option */}
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={isForceMajeure} onChange={e => setIsForceMajeure(e.target.checked)} className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-1">
                  This is a Force Majeure cancellation
                </p>
                <p className="text-xs text-blue-800 dark:text-blue-200">
                  Check this if cancelling due to emergency, severe weather,
                  natural disaster, or other unforeseeable circumstances.
                  Documentation may be required for full refund.
                </p>
              </div>
            </label>
          </div>

          {/* Important Notes */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Important Notes
            </h4>
            <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Refunds are processed within 5-7 business days</li>
              <li>
                • Cancellation fees help compensate the other party for lost
                opportunity
              </li>
              <li>
                • Force majeure claims require documentation (weather reports,
                medical records, etc.)
              </li>
              <li>
                • Both parties will be notified immediately upon cancellation
              </li>
              <li>
                • Disputes can be filed if you disagree with cancellation terms
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        {onConfirmCancellation && <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex gap-3">
            <Button variant="ghost" onClick={onClose} fullWidth>
              Go Back
            </Button>
            <Button onClick={() => {
          onConfirmCancellation(isForceMajeure);
          onClose();
        }} fullWidth className="bg-red-600 hover:bg-red-700 text-white border-none">
              Confirm Cancellation
            </Button>
          </div>}
      </div>
    </div>;
}
function PolicyTier({
  days,
  refund,
  fee,
  isActive,
  highlight = false
}: {
  days: string;
  refund: string;
  fee: string;
  isActive: boolean;
  highlight?: boolean;
}) {
  return <div className={`p-3 rounded-lg border ${isActive ? highlight ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/50' : 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-900/50' : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className={`text-sm font-medium ${isActive ? highlight ? 'text-blue-900 dark:text-blue-100' : 'text-indigo-900 dark:text-indigo-100' : 'text-gray-700 dark:text-gray-300'}`}>
            {days}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-gray-500 dark:text-gray-400">Refund</p>
            <p className={`text-sm font-bold ${isActive ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
              {refund}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 dark:text-gray-400">Fee</p>
            <p className={`text-sm font-bold ${isActive ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-white'}`}>
              {fee}
            </p>
          </div>
        </div>
      </div>
    </div>;
}