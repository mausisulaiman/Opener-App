import React from 'react';
import { Ban, AlertCircle, MessageSquare, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { BanRecord } from '../hooks/useBanSystem';
interface BannedUserNoticeProps {
  ban: BanRecord;
  onSubmitAppeal?: () => void;
}
export function BannedUserNotice({
  ban,
  onSubmitAppeal
}: BannedUserNoticeProps) {
  const isTemporary = ban.banType === 'temporary';
  const daysRemaining = ban.expiresAt ? Math.ceil((ban.expiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : 0;
  const reasonLabels: Record<string, string> = {
    spam: 'Spam Activity',
    harassment: 'Harassment',
    fraud: 'Fraudulent Activity',
    fake_profile: 'Fake Profile',
    no_show_pattern: 'Repeated No-Shows',
    payment_fraud: 'Payment Fraud',
    terms_violation: 'Terms of Service Violation',
    inappropriate_content: 'Inappropriate Content',
    bot_activity: 'Bot Activity',
    multiple_accounts: 'Multiple Accounts',
    other: 'Policy Violation'
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8 border-2 border-red-500">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-950/30 rounded-2xl flex items-center justify-center">
            <Ban className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Account {isTemporary ? 'Suspended' : 'Banned'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {isTemporary ? `Temporary suspension until ${ban.expiresAt?.toLocaleDateString()}` : 'Permanent account termination'}
            </p>
          </div>
        </div>

        {/* Ban Details */}
        <div className="space-y-4 mb-6">
          <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-red-900 dark:text-red-100 mb-1">
                  Reason: {reasonLabels[ban.reason] || 'Policy Violation'}
                </p>
                <p className="text-sm text-red-800 dark:text-red-200">
                  {ban.description}
                </p>
              </div>
            </div>
          </div>

          {isTemporary && daysRemaining > 0 && <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="font-bold text-amber-900 dark:text-amber-100">
                    {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'}{' '}
                    remaining
                  </p>
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    Your account will be automatically reinstated on{' '}
                    {ban.expiresAt?.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
                  </p>
                </div>
              </div>
            </div>}

          {/* Violations */}
          {ban.violations.length > 0 && <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                Violations ({ban.totalViolations})
              </h3>
              <div className="space-y-2">
                {ban.violations.map(violation => <div key={violation.id} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                        {violation.type.replace('_', ' ')}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded ${violation.severity === 'critical' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : violation.severity === 'high' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : violation.severity === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
                        {violation.severity}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {violation.description}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      {violation.reportedAt.toLocaleDateString()}
                    </p>
                  </div>)}
              </div>
            </div>}
        </div>

        {/* Appeal Section */}
        {ban.appealStatus === 'pending' ? <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-lg mb-6">
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-blue-900 dark:text-blue-100 mb-1">
                  Appeal Submitted
                </p>
                <p className="text-sm text-blue-800 dark:text-blue-200 mb-2">
                  Your appeal is under review. You will receive a response
                  within 3-5 business days.
                </p>
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  Submitted: {ban.appealSubmittedAt?.toLocaleDateString()}
                </p>
              </div>
            </div>
          </div> : ban.appealStatus === 'rejected' ? <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-red-900 dark:text-red-100 mb-1">
                  Appeal Rejected
                </p>
                <p className="text-sm text-red-800 dark:text-red-200 mb-2">
                  {ban.appealResponse}
                </p>
                <p className="text-xs text-red-700 dark:text-red-300">
                  Reviewed: {ban.appealReviewedAt?.toLocaleDateString()}
                </p>
              </div>
            </div>
          </div> : <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                Submit an Appeal
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                If you believe this ban was issued in error, you can submit an
                appeal for review by our moderation team.
              </p>
              <Button onClick={onSubmitAppeal} fullWidth>
                <MessageSquare className="w-4 h-4 mr-2" />
                Submit Appeal
              </Button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Questions? Contact{' '}
                <a href="mailto:support@opener.app" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                  support@opener.app
                </a>
              </p>
            </div>
          </div>}

        {/* Ban Info */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 dark:text-gray-400">Banned Date</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {ban.bannedAt.toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400">Ban Type</p>
              <p className="font-medium text-gray-900 dark:text-white capitalize">
                {ban.banType}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>;
}