import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Gift, Users, Copy, CheckCircle2, DollarSign, TrendingUp, Building2, GraduationCap, Share2 } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { useReferralProgram } from '../hooks/useReferralProgram';
import { useAuth } from '../hooks/useAuth';
export function ReferralProgramPage() {
  const {
    user
  } = useAuth();
  const {
    generateReferralCode,
    getUserReferrals,
    getUserRewards,
    getTotalEarnings,
    getPendingEarnings,
    REFERRAL_TIERS
  } = useReferralProgram();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'partners' | 'schools'>('overview');
  const referralCode = user ? generateReferralCode(user.id) : '';
  const referralLink = `https://opener.app/signup?ref=${referralCode}`;
  const userReferrals = user ? getUserReferrals(user.id) : [];
  const userRewards = user ? getUserRewards(user.id) : [];
  const totalEarnings = user ? getTotalEarnings(user.id) : 0;
  const pendingEarnings = user ? getPendingEarnings(user.id) : 0;
  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Gift className="w-10 h-10 mr-3 text-indigo-600 dark:text-indigo-400" />
            Referral & Partnership Program
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Earn rewards by inviting friends or partnering with us
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 overflow-x-auto">
          <button onClick={() => setActiveTab('overview')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'overview' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Artist Referrals
            </div>
            {activeTab === 'overview' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('partners')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'partners' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Venue Partnerships
            </div>
            {activeTab === 'partners' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('schools')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'schools' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Music Schools
            </div>
            {activeTab === 'schools' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>
        </div>

        {/* Artist Referrals Tab */}
        {activeTab === 'overview' && <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <Badge variant="success">Paid</Badge>
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  ${totalEarnings}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total Earnings
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                    Pending
                  </Badge>
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  ${pendingEarnings}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Pending Rewards
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <Badge variant="secondary">{userReferrals.length}</Badge>
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {userReferrals.filter(r => r.status === 'converted').length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Successful Referrals
                </p>
              </Card>
            </div>

            {/* Referral Link */}
            <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-200 dark:border-indigo-900/50">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Your Referral Link
              </h3>
              <div className="flex gap-3">
                <Input value={referralLink} readOnly className="flex-1" />
                <Button onClick={handleCopy} className="flex-shrink-0">
                  {copied ? <>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Copied!
                    </> : <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </>}
                </Button>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                Share this link with friends to earn rewards when they sign up!
              </p>
            </Card>

            {/* Reward Tiers */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Earn Rewards
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-6">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-4">
                    <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    ${REFERRAL_TIERS.artist_free_to_paid} Credit
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    When a free user you referred upgrades to a paid plan
                  </p>
                </Card>

                <Card className="p-6 border-2 border-indigo-500 dark:border-indigo-600">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mb-4">
                    <Gift className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    ${REFERRAL_TIERS.artist_direct_paid} Credit
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    When someone signs up for a paid plan directly using your
                    link
                  </p>
                  <Badge className="mt-2 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
                    Best Value
                  </Badge>
                </Card>

                <Card className="p-6">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                    <Building2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    ${REFERRAL_TIERS.promoter_paid} Credit
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    When a promoter signs up for a paid plan
                  </p>
                </Card>
              </div>
            </div>

            {/* Share Options */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <Share2 className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                Share Your Link
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button variant="outline" fullWidth>
                  Email
                </Button>
                <Button variant="outline" fullWidth>
                  Twitter
                </Button>
                <Button variant="outline" fullWidth>
                  Facebook
                </Button>
                <Button variant="outline" fullWidth>
                  Instagram
                </Button>
              </div>
            </Card>
          </div>}

        {/* Venue Partnerships Tab */}
        {activeTab === 'partners' && <div className="space-y-8">
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border-purple-200 dark:border-purple-900/50">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Venue Partnership Program
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300">
                    Partner with us and earn 15% revenue share on all bookings
                    made through your venue
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl">
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                    15%
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Revenue Share
                  </p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl">
                  <p className="text-3xl font-bold text-pink-600 dark:text-pink-400 mb-1">
                    $100
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Minimum Payout
                  </p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl">
                  <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                    Monthly
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Payment Schedule
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <h4 className="font-bold text-gray-900 dark:text-white">
                  Benefits:
                </h4>
                <ul className="space-y-2">
                  {['Earn passive income from bookings', 'Priority listing in search results', 'Dedicated account manager', 'Custom marketing materials', 'Monthly performance reports', 'Early access to new features'].map((benefit, i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {benefit}
                    </li>)}
                </ul>
              </div>

              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none">
                Apply for Partnership
              </Button>
            </Card>

            {/* Example Calculation */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Revenue Example
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400">
                    10 bookings/month @ $500 avg
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $5,000
                  </span>
                </div>
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400">
                    Platform transaction fee (6.5%)
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $325
                  </span>
                </div>
                <div className="flex justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-900/50">
                  <span className="font-bold text-gray-900 dark:text-white">
                    Your revenue share (15%)
                  </span>
                  <span className="font-bold text-green-600 dark:text-green-400 text-lg">
                    $48.75
                  </span>
                </div>
              </div>
            </Card>
          </div>}

        {/* Music Schools Tab */}
        {activeTab === 'schools' && <div className="space-y-8">
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-900/50">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Music School Bulk Licensing
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300">
                    Empower your students with professional booking tools at
                    discounted rates
                  </p>
                </div>
              </div>

              {/* Pricing Tiers */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border-2 border-blue-200 dark:border-blue-900/50">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    1-50 Students
                  </p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                    $15
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    per student/month
                  </p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border-2 border-indigo-200 dark:border-indigo-900/50">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    51-200 Students
                  </p>
                  <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                    $12
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    per student/month
                  </p>
                  <Badge className="mt-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs">
                    Save 20%
                  </Badge>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border-2 border-purple-200 dark:border-purple-900/50">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    201-500 Students
                  </p>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                    $10
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    per student/month
                  </p>
                  <Badge className="mt-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs">
                    Save 33%
                  </Badge>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border-2 border-pink-200 dark:border-pink-900/50">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    501+ Students
                  </p>
                  <p className="text-3xl font-bold text-pink-600 dark:text-pink-400 mb-1">
                    $8
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    per student/month
                  </p>
                  <Badge className="mt-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs">
                    Save 47%
                  </Badge>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-6">
                <h4 className="font-bold text-gray-900 dark:text-white">
                  Included Features:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {['Full platform access for all students', 'Dedicated school portal', 'Progress tracking & analytics', 'Instructor dashboard', 'Bulk user management', 'Custom branding options', 'Priority support', 'Training & onboarding'].map((feature, i) => <div key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </div>)}
                </div>
              </div>

              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-none">
                Request School Quote
              </Button>
            </Card>

            {/* ROI Calculator */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Cost Calculator
              </h3>
              <div className="space-y-4">
                <Input label="Number of Students" type="number" placeholder="e.g., 100" />
                <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Monthly Cost
                    </span>
                    <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      $1,200
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      vs Individual Plans
                    </span>
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">
                      Save $1,300/month
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>}
      </main>

      <Footer />
    </div>;
}