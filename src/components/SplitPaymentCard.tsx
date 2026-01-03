import React from 'react';
import { Calendar, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { SplitPayment } from '../hooks/useFlexiblePayments';
interface SplitPaymentCardProps {
  splitPayment: SplitPayment;
  onPayDeposit?: () => void;
  onPayBalance?: () => void;
}
export function SplitPaymentCard({
  splitPayment,
  onPayDeposit,
  onPayBalance
}: SplitPaymentCardProps) {
  const isDepositOverdue = !splitPayment.depositPaid && new Date() > splitPayment.depositDueDate;
  const isBalanceOverdue = splitPayment.depositPaid && !splitPayment.balancePaid && new Date() > splitPayment.balanceDueDate;
  return <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-1">
            Split Payment Plan
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Pay in two installments
          </p>
        </div>
        <Badge className={splitPayment.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : splitPayment.status === 'deposit_paid' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : isDepositOverdue || isBalanceOverdue ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}>
          {splitPayment.status === 'completed' ? 'Completed' : splitPayment.status === 'deposit_paid' ? 'Deposit Paid' : isDepositOverdue || isBalanceOverdue ? 'Overdue' : 'Pending'}
        </Badge>
      </div>

      {/* Total Amount */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
          Total Amount
        </p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">
          ${splitPayment.totalAmount.toFixed(2)}
        </p>
      </div>

      {/* Payment Schedule */}
      <div className="space-y-4">
        {/* Deposit */}
        <div className={`p-4 border-2 rounded-xl ${splitPayment.depositPaid ? 'border-green-200 bg-green-50 dark:border-green-900/50 dark:bg-green-950/20' : isDepositOverdue ? 'border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-950/20' : 'border-gray-200 dark:border-gray-700'}`}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              {splitPayment.depositPaid ? <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" /> : isDepositOverdue ? <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" /> : <Clock className="w-5 h-5 text-gray-400" />}
              <div>
                <p className="font-bold text-gray-900 dark:text-white">
                  Deposit ({splitPayment.depositPercentage}%)
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  ${splitPayment.depositAmount.toFixed(2)}
                </p>
              </div>
            </div>
            {splitPayment.depositPaid && <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                Paid
              </Badge>}
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-3">
            <Calendar className="w-4 h-4" />
            <span>
              Due: {splitPayment.depositDueDate.toLocaleDateString()}
              {splitPayment.depositPaidAt && ` • Paid: ${splitPayment.depositPaidAt.toLocaleDateString()}`}
            </span>
          </div>

          {!splitPayment.depositPaid && onPayDeposit && <Button onClick={onPayDeposit} fullWidth className={isDepositOverdue ? 'bg-red-600 hover:bg-red-700 text-white border-none' : ''}>
              {isDepositOverdue ? 'Pay Overdue Deposit' : 'Pay Deposit Now'}
            </Button>}
        </div>

        {/* Balance */}
        <div className={`p-4 border-2 rounded-xl ${splitPayment.balancePaid ? 'border-green-200 bg-green-50 dark:border-green-900/50 dark:bg-green-950/20' : isBalanceOverdue ? 'border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-950/20' : splitPayment.depositPaid ? 'border-gray-200 dark:border-gray-700' : 'border-gray-200 dark:border-gray-700 opacity-50'}`}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              {splitPayment.balancePaid ? <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" /> : isBalanceOverdue ? <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" /> : <Clock className="w-5 h-5 text-gray-400" />}
              <div>
                <p className="font-bold text-gray-900 dark:text-white">
                  Balance ({100 - splitPayment.depositPercentage}%)
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  ${splitPayment.balanceAmount.toFixed(2)}
                </p>
              </div>
            </div>
            {splitPayment.balancePaid && <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                Paid
              </Badge>}
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-3">
            <Calendar className="w-4 h-4" />
            <span>
              Due: {splitPayment.balanceDueDate.toLocaleDateString()}
              {splitPayment.balancePaidAt && ` • Paid: ${splitPayment.balancePaidAt.toLocaleDateString()}`}
            </span>
          </div>

          {splitPayment.depositPaid && !splitPayment.balancePaid && onPayBalance && <Button onClick={onPayBalance} fullWidth className={isBalanceOverdue ? 'bg-red-600 hover:bg-red-700 text-white border-none' : ''}>
                {isBalanceOverdue ? 'Pay Overdue Balance' : 'Pay Balance Now'}
              </Button>}

          {!splitPayment.depositPaid && <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              Pay deposit first to unlock balance payment
            </p>}
        </div>
      </div>
    </Card>;
}