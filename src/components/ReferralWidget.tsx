import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Gift, Copy, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useReferralProgram } from '../hooks/useReferralProgram';
interface ReferralWidgetProps {
  userId: string;
}
export function ReferralWidget({
  userId
}: ReferralWidgetProps) {
  const {
    generateReferralCode,
    getUserReferrals,
    getPendingEarnings,
    REFERRAL_TIERS
  } = useReferralProgram();
  const [copied, setCopied] = useState(false);
  const referralCode = generateReferralCode(userId);
  const referralLink = `https://opener.app/signup?ref=${referralCode}`;
  const userReferrals = getUserReferrals(userId);
  const pendingEarnings = getPendingEarnings(userId);
  const successfulReferrals = userReferrals.filter(r => r.status === 'converted').length;
  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return <Card className="p-6 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-green-950/20 dark:via-emerald-950/20 dark:to-teal-950/20 border-2 border-green-200 dark:border-green-900/50">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
            <Gift className="w-5 h-5 text-green-600 dark:text-green-400" />
            Earn ${REFERRAL_TIERS.artist_direct_paid} Per Referral
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Invite friends and earn credits
          </p>
        </div>
        <Link to="/referrals">
          <Button size="sm" variant="outline">
            View All
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {successfulReferrals}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">Successful</p>
        </div>
        <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
          <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
            ${pendingEarnings}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">Pending</p>
        </div>
      </div>

      {/* Quick Copy */}
      <div className="flex gap-2">
        <input type="text" value={referralLink} readOnly className="flex-1 px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white" />
        <Button size="sm" onClick={handleCopy} className="flex-shrink-0">
          {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        </Button>
      </div>

      {/* CTA */}
      <Link to="/referrals">
        <Button fullWidth size="sm" className="mt-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white border-none">
          View Full Program
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>
    </Card>;
}