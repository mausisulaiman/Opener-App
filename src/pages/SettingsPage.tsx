import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bell, User, Shield, Eye, Crown, CreditCard, Calendar, CheckCircle } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { NotificationSettings } from '../components/NotificationSettings';
import { EmailTemplatePreview } from '../components/EmailTemplatePreview';
import { WellnessResources } from '../components/WellnessResources';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useSubscription } from '../hooks/useSubscription';
import { useAuth } from '../hooks/useAuth';
import { LanguageSelector } from '../components/LanguageSelector';
export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'notifications' | 'previews' | 'subscription'>('subscription');
  const {
    user
  } = useAuth();
  const {
    currentTier,
    currentBilling,
    currentStatus,
    cancelSubscription,
    reactivateSubscription
  } = useSubscription();
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account, subscription, and preferences
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 overflow-x-auto">
          <button onClick={() => setActiveTab('subscription')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'subscription' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4" />
              Subscription
            </div>
            {activeTab === 'subscription' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('notifications')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'notifications' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </div>
            {activeTab === 'notifications' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('previews')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'previews' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Email Previews
            </div>
            {activeTab === 'previews' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>
        </div>

        {/* Content */}
        <div className="animate-in fade-in duration-300">
          {activeTab === 'subscription' && <div className="space-y-6">
              <Card className="p-6">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      Current Plan
                      <Badge variant={currentTier === 'elite' ? 'success' : currentTier === 'pro' ? 'secondary' : 'outline'} className="ml-2 capitalize">
                        {currentTier}
                      </Badge>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      You are currently on the {currentTier} plan (
                      {currentBilling} billing).
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                        Status:{' '}
                        <span className="font-medium ml-1 capitalize">
                          {currentStatus}
                        </span>
                      </div>
                      {user?.subscriptionEndDate && <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-indigo-500" />
                          Renews:{' '}
                          <span className="font-medium ml-1">
                            {formatDate(user.subscriptionEndDate)}
                          </span>
                        </div>}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 min-w-[200px]">
                    <Link to="/pricing">
                      <Button fullWidth variant="primary" className="bg-gradient-to-r from-indigo-600 to-purple-600 border-none">
                        {currentTier === 'free' ? 'Upgrade Plan' : 'Change Plan'}
                      </Button>
                    </Link>
                    {currentStatus === 'active' && currentTier !== 'free' && <Button fullWidth variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 dark:border-red-900/30 dark:hover:bg-red-900/20" onClick={() => {
                  if (confirm('Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your billing period.')) {
                    cancelSubscription();
                  }
                }}>
                        Cancel Subscription
                      </Button>}
                    {currentStatus === 'canceled' && <Button fullWidth variant="outline" onClick={reactivateSubscription}>
                        Reactivate Subscription
                      </Button>}
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  Payment Method
                </h3>

                {currentTier === 'free' ? <div className="text-gray-600 dark:text-gray-400">
                    <p className="mb-4">
                      No payment method required for the free plan.
                    </p>
                  </div> : <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center text-xs font-bold text-gray-500">
                        VISA
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          •••• •••• •••• 4242
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Expires 12/25
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost">
                      Edit
                    </Button>
                  </div>}
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Billing History
                </h3>

                {currentTier === 'free' ? <p className="text-gray-500 dark:text-gray-400 italic">
                    No billing history available.
                  </p> : <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-800/50">
                        <tr>
                          <th className="px-4 py-3 rounded-l-lg">Date</th>
                          <th className="px-4 py-3">Description</th>
                          <th className="px-4 py-3">Amount</th>
                          <th className="px-4 py-3 rounded-r-lg">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100 dark:border-gray-800">
                          <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                            {formatDate(user?.subscriptionStartDate)}
                          </td>
                          <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                            Opener{' '}
                            {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)}{' '}
                            Plan ({currentBilling})
                          </td>
                          <td className="px-4 py-3 text-gray-900 dark:text-white">
                            $
                            {user?.type === 'artist' ? currentTier === 'silver' ? currentBilling === 'monthly' ? '100.00' : '1,200.00' : currentTier === 'gold' ? currentBilling === 'monthly' ? '200.00' : '2,400.00' : currentTier === 'platinum' ? currentBilling === 'monthly' ? '400.00' : '4,800.00' : '0.00' : currentTier === 'silver' ? currentBilling === 'monthly' ? '200.00' : '2,400.00' : currentTier === 'gold' ? currentBilling === 'monthly' ? '400.00' : '4,800.00' : currentTier === 'platinum' ? currentBilling === 'monthly' ? '800.00' : '9,600.00' : '0.00'}
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="success" className="text-xs">
                              Paid
                            </Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>}
              </Card>
            </div>}

          {activeTab === 'notifications' && <NotificationSettings />}
          {activeTab === 'previews' && <EmailTemplatePreview />}
        </div>

        {/* Wellness Resources - Always visible at bottom */}
        <div className="mt-12">
          <WellnessResources />
        </div>
      </main>

      <Footer />
    </div>;
}