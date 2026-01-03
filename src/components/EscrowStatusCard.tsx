import React from 'react';
import { Shield, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { Payment } from '../data/mockPayments';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
interface EscrowStatusCardProps {
  payment: Payment;
}
export function EscrowStatusCard({
  payment
}: EscrowStatusCardProps) {
  if (!payment.escrowStatus) return null;
  const getDaysUntilRelease = () => {
    if (!payment.escrowReleaseDate) return null;
    const releaseDate = new Date(payment.escrowReleaseDate);
    const today = new Date();
    const diffTime = releaseDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  const daysUntilRelease = getDaysUntilRelease();
  return <Card className="p-6 border-purple-200 dark:border-purple-900/50 bg-purple-50/50 dark:bg-purple-900/10">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
          <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 dark:text-white mb-1">
            Escrow Protection
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Your payment is safely held in escrow
          </p>
        </div>
        <Badge variant="default" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
          {payment.escrowStatus === 'held' ? 'Active' : payment.escrowStatus}
        </Badge>
      </div>

      {/* Timeline */}
      <div className="space-y-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <div className="w-0.5 h-8 bg-gray-200 dark:bg-gray-700" />
          </div>
          <div className="flex-1 -mt-1">
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              Payment Received
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {new Date(payment.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div className={`w-2 h-2 rounded-full ${payment.escrowStatus === 'held' ? 'bg-blue-500 animate-pulse' : 'bg-green-500'}`} />
            {payment.escrowStatus === 'held' && <div className="w-0.5 h-8 bg-gray-200 dark:bg-gray-700" />}
          </div>
          <div className="flex-1 -mt-1">
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              Dispute Window
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {payment.escrowDisputeWindow} days after show completion
            </p>
          </div>
        </div>

        {payment.escrowStatus === 'held' && daysUntilRelease !== null && <div className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <Clock className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex-1 -mt-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Funds Release
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {daysUntilRelease > 0 ? `In ${daysUntilRelease} ${daysUntilRelease === 1 ? 'day' : 'days'}` : 'Processing release'}
              </p>
            </div>
          </div>}

        {payment.escrowStatus === 'released' && <div className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <CheckCircle className="w-4 h-4 text-green-500" />
            </div>
            <div className="flex-1 -mt-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Funds Released
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {payment.completedAt && new Date(payment.completedAt).toLocaleDateString()}
              </p>
            </div>
          </div>}
      </div>

      {/* Info Box */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-purple-200 dark:border-purple-900/50">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-gray-700 dark:text-gray-300">
            <p className="font-semibold mb-1">How Escrow Works</p>
            <ul className="space-y-1 text-gray-600 dark:text-gray-400">
              <li>• Payment is held securely until show completion</li>
              <li>
                • {payment.escrowDisputeWindow}-day window to file disputes
              </li>
              <li>• Funds automatically release if no issues</li>
              <li>• Both parties protected from fraud</li>
            </ul>
          </div>
        </div>
      </div>
    </Card>;
}