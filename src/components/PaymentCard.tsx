import React from 'react';
import { DollarSign, Clock, CheckCircle, AlertCircle, Shield } from 'lucide-react';
import { Payment } from '../data/mockPayments';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { TransactionFeeTooltip } from './TransactionFeeTooltip';
import { calculateArtistTransactionFee } from '../utils/transactionFees';
interface PaymentCardProps {
  payment: Payment;
  currentUserId: string;
}
export function PaymentCard({
  payment,
  currentUserId
}: PaymentCardProps) {
  const isReceiving = payment.toUserId === currentUserId;
  const otherParty = isReceiving ? payment.fromUserName : payment.toUserName;
  // Calculate transaction fee if this is a paid gig
  const showTransactionFee = payment.type === 'final_payment' && payment.amount > 0;
  const feeInfo = showTransactionFee ? calculateArtistTransactionFee(payment.amount, new Date(payment.createdAt)) : null;
  const getStatusBadge = () => {
    switch (payment.status) {
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'processing':
        return <Badge variant="default" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            Processing
          </Badge>;
      case 'pending':
        return <Badge variant="default" className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
            Pending
          </Badge>;
      case 'failed':
        return <Badge variant="default" className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
            Failed
          </Badge>;
      case 'refunded':
        return <Badge variant="outline">Refunded</Badge>;
      case 'cancelled':
        return <Badge variant="outline">Cancelled</Badge>;
    }
  };
  const getEscrowBadge = () => {
    if (!payment.escrowStatus) return null;
    switch (payment.escrowStatus) {
      case 'held':
        return <Badge variant="default" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
            <Shield className="w-3 h-3 mr-1" />
            In Escrow
          </Badge>;
      case 'released':
        return <Badge variant="success">
            <CheckCircle className="w-3 h-3 mr-1" />
            Released
          </Badge>;
      case 'disputed':
        return <Badge variant="default" className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
            <AlertCircle className="w-3 h-3 mr-1" />
            Disputed
          </Badge>;
      case 'refunded':
        return <Badge variant="outline">Refunded</Badge>;
    }
  };
  const getTypeLabel = () => {
    const types: Record<string, string> = {
      deposit: 'Deposit',
      final_payment: 'Final Payment',
      refund: 'Refund',
      cancellation_fee: 'Cancellation Fee',
      platform_fee: 'Platform Fee'
    };
    return types[payment.type] || payment.type;
  };
  return <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isReceiving ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'}`}>
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">
              {isReceiving ? 'Received from' : 'Sent to'} {otherParty}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {getTypeLabel()}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold ${isReceiving ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
            {isReceiving ? '+' : '-'}${payment.amount.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {payment.currency}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        {getStatusBadge()}
        {getEscrowBadge()}
        {feeInfo?.isWaived && <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
            Fee Waived 🎉
          </Badge>}
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Description</span>
          <span className="text-gray-900 dark:text-white font-medium">
            {payment.description}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Date</span>
          <span className="text-gray-900 dark:text-white">
            {new Date(payment.createdAt).toLocaleDateString()}
          </span>
        </div>

        {/* Transaction Fee Breakdown */}
        {showTransactionFee && feeInfo && <>
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700" />

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <span className="text-gray-600 dark:text-gray-400">
                  Base Amount
                </span>
              </div>
              <span className="text-gray-900 dark:text-white">
                ${feeInfo.baseAmount.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <span className={feeInfo.isWaived ? 'text-green-600 dark:text-green-400 line-through' : 'text-gray-600 dark:text-gray-400'}>
                  Platform Fee ({feeInfo.percentage}%)
                </span>
                <TransactionFeeTooltip feePercentage={feeInfo.percentage} isWaived={feeInfo.isWaived} waivedReason={feeInfo.waivedReason} />
              </div>
              <span className={feeInfo.isWaived ? 'text-green-600 dark:text-green-400 line-through' : 'text-gray-900 dark:text-white'}>
                -${feeInfo.amount.toFixed(2)}
              </span>
            </div>

            {feeInfo.isWaived && <div className="flex justify-between items-center text-green-600 dark:text-green-400 font-medium">
                <span>Holiday Waiver</span>
                <span>+${feeInfo.amount.toFixed(2)}</span>
              </div>}

            <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-700 font-bold">
              <span className="text-gray-900 dark:text-white">Net Payment</span>
              <span className="text-green-600 dark:text-green-400 text-lg">
                ${feeInfo.netAmount.toFixed(2)}
              </span>
            </div>
          </>}

        {payment.transactionId && <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-400">
              Transaction ID
            </span>
            <span className="text-gray-900 dark:text-white font-mono text-xs">
              {payment.transactionId}
            </span>
          </div>}

        {payment.escrowStatus === 'held' && payment.escrowReleaseDate && <div className="mt-4 p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-900/50 rounded-lg">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-purple-800 dark:text-purple-200">
                <p className="font-semibold mb-1">Held in Escrow</p>
                <p>
                  Funds will be released on{' '}
                  {new Date(payment.escrowReleaseDate).toLocaleDateString()}{' '}
                  after the {payment.escrowDisputeWindow}-day dispute window.
                </p>
              </div>
            </div>
          </div>}

        {payment.status === 'refunded' && payment.refundReason && <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              Refund Reason:
            </p>
            <p className="text-sm text-gray-900 dark:text-white">
              {payment.refundReason}
            </p>
            {payment.refundAmount && <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Refund amount: ${payment.refundAmount.toFixed(2)}
              </p>}
          </div>}
      </div>
    </Card>;
}