import React, { useState } from 'react';
import { DollarSign, TrendingUp, Clock, CreditCard, Plus, Zap, Split } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PaymentCard } from '../components/PaymentCard';
import { EscrowStatusCard } from '../components/EscrowStatusCard';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { useAuth } from '../hooks/useAuth';
import { usePayments } from '../hooks/usePayments';
import { useFlexiblePayments } from '../hooks/useFlexiblePayments';
import { SplitPaymentCard } from '../components/SplitPaymentCard';
import { InstantPayoutModal } from '../components/InstantPayoutModal';
export function PaymentsPage() {
  const {
    user
  } = useAuth();
  const {
    getSplitPaymentByBooking,
    createSplitPayment
  } = useFlexiblePayments();
  const [showInstantPayoutModal, setShowInstantPayoutModal] = useState(false);
  const {
    getPaymentsForUser,
    getTotalEarnings,
    getEscrowPayments,
    paymentMethods
  } = usePayments();
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'oldest' | 'amount'>('recent');
  // Mock available balance for instant payout
  const availableBalance = 1250.0;
  if (!user) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400">
            Please log in to view payments
          </p>
        </div>
      </div>;
  }
  const allPayments = getPaymentsForUser(user.id);
  const totalEarnings = getTotalEarnings(user.id);
  const escrowPayments = getEscrowPayments(user.id);
  const escrowTotal = escrowPayments.reduce((sum, p) => sum + p.amount, 0);
  // Filter payments
  let filteredPayments = allPayments;
  if (filterType !== 'all') {
    filteredPayments = filteredPayments.filter(p => p.type === filterType);
  }
  // Sort payments
  const sortedPayments = [...filteredPayments].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case 'amount':
        return b.amount - a.amount;
      default:
        return 0;
    }
  });
  const defaultPaymentMethod = paymentMethods.find(pm => pm.isDefault);
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Payments
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your payment history and methods
          </p>
        </div>

        {/* Artist View - Add Instant Payout */}
        {user?.type === 'artist' && <>
            {/* Available Balance Card */}
            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-900/50 mb-8">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                    Available Balance
                  </h3>
                  <p className="text-4xl font-bold text-green-600 dark:text-green-400 mb-4">
                    ${availableBalance.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Standard payout in 7 days • No fees
                  </p>
                </div>
                <Button onClick={() => setShowInstantPayoutModal(true)} className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-none">
                  <Zap className="w-4 h-4 mr-2" />
                  Instant Payout
                </Button>
              </div>
            </Card>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Total Earnings
                  </p>
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  ${totalEarnings.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  All time
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    In Escrow
                  </p>
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  ${escrowTotal.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {escrowPayments.length}{' '}
                  {escrowPayments.length === 1 ? 'payment' : 'payments'}
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Payment Method
                  </p>
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                {defaultPaymentMethod ? <>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {defaultPaymentMethod.brand || defaultPaymentMethod.type}{' '}
                      ••••
                      {defaultPaymentMethod.last4}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Default method
                    </p>
                  </> : <>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      No method added
                    </p>
                    <Button size="sm" variant="outline" className="mt-2">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Method
                    </Button>
                  </>}
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <Select value={filterType} onChange={e => setFilterType(e.target.value)} options={[{
                  value: 'all',
                  label: 'All Payments'
                }, {
                  value: 'deposit',
                  label: 'Deposits'
                }, {
                  value: 'final_payment',
                  label: 'Final Payments'
                }, {
                  value: 'refund',
                  label: 'Refunds'
                }, {
                  value: 'cancellation_fee',
                  label: 'Cancellation Fees'
                }]} />
                  </div>
                  <div className="flex-1">
                    <Select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)} options={[{
                  value: 'recent',
                  label: 'Most Recent'
                }, {
                  value: 'oldest',
                  label: 'Oldest First'
                }, {
                  value: 'amount',
                  label: 'Highest Amount'
                }]} />
                  </div>
                </div>

                {/* Results Count */}
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Showing {sortedPayments.length} of {allPayments.length}{' '}
                    payments
                  </p>
                </div>

                {/* Payment List */}
                {sortedPayments.length > 0 ? <div className="space-y-4">
                    {sortedPayments.map(payment => <PaymentCard key={payment.id} payment={payment} currentUserId={user.id} />)}
                  </div> : <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <DollarSign className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No payments found
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {filterType === 'all' ? "You don't have any payment history yet." : 'Try adjusting your filters to see more results.'}
                    </p>
                  </div>}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Escrow Status */}
                {escrowPayments.length > 0 && <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                      Escrow Status
                    </h3>
                    <div className="space-y-4">
                      {escrowPayments.slice(0, 2).map(payment => <EscrowStatusCard key={payment.id} payment={payment} />)}
                    </div>
                  </div>}

                {/* Payment Methods */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      Payment Methods
                    </h3>
                    <Button size="sm" variant="ghost">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {paymentMethods.map(method => <div key={method.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {method.brand || method.type} ••••{method.last4}
                            </p>
                            {method.isDefault && <p className="text-xs text-indigo-600 dark:text-indigo-400">
                                Default
                              </p>}
                          </div>
                        </div>
                      </div>)}
                  </div>
                </Card>

                {/* Help */}
                <Card className="p-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/50">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    Payment Questions?
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                    Learn about our escrow system, payment schedules, and refund
                    policies.
                  </p>
                  <Button variant="outline" size="sm" fullWidth>
                    View Payment FAQ
                  </Button>
                </Card>
              </div>
            </div>
          </>}

        {/* Promoter View - Add Split Payment Option */}
        {user?.type === 'promoter' && <>
            {/* Example Split Payment */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Split className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Active Split Payments
              </h2>
              <SplitPaymentCard splitPayment={{
            id: '1',
            bookingId: 'booking-1',
            totalAmount: 800,
            depositAmount: 400,
            depositPercentage: 50,
            balanceAmount: 400,
            depositDueDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
            balanceDueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            depositPaid: false,
            balancePaid: false,
            status: 'pending'
          }} onPayDeposit={() => console.log('Pay deposit')} onPayBalance={() => console.log('Pay balance')} />
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Total Earnings
                  </p>
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  ${totalEarnings.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  All time
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    In Escrow
                  </p>
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  ${escrowTotal.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {escrowPayments.length}{' '}
                  {escrowPayments.length === 1 ? 'payment' : 'payments'}
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Payment Method
                  </p>
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                {defaultPaymentMethod ? <>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {defaultPaymentMethod.brand || defaultPaymentMethod.type}{' '}
                      ••••
                      {defaultPaymentMethod.last4}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Default method
                    </p>
                  </> : <>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      No method added
                    </p>
                    <Button size="sm" variant="outline" className="mt-2">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Method
                    </Button>
                  </>}
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <Select value={filterType} onChange={e => setFilterType(e.target.value)} options={[{
                  value: 'all',
                  label: 'All Payments'
                }, {
                  value: 'deposit',
                  label: 'Deposits'
                }, {
                  value: 'final_payment',
                  label: 'Final Payments'
                }, {
                  value: 'refund',
                  label: 'Refunds'
                }, {
                  value: 'cancellation_fee',
                  label: 'Cancellation Fees'
                }]} />
                  </div>
                  <div className="flex-1">
                    <Select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)} options={[{
                  value: 'recent',
                  label: 'Most Recent'
                }, {
                  value: 'oldest',
                  label: 'Oldest First'
                }, {
                  value: 'amount',
                  label: 'Highest Amount'
                }]} />
                  </div>
                </div>

                {/* Results Count */}
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Showing {sortedPayments.length} of {allPayments.length}{' '}
                    payments
                  </p>
                </div>

                {/* Payment List */}
                {sortedPayments.length > 0 ? <div className="space-y-4">
                    {sortedPayments.map(payment => <PaymentCard key={payment.id} payment={payment} currentUserId={user.id} />)}
                  </div> : <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <DollarSign className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No payments found
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {filterType === 'all' ? "You don't have any payment history yet." : 'Try adjusting your filters to see more results.'}
                    </p>
                  </div>}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Escrow Status */}
                {escrowPayments.length > 0 && <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                      Escrow Status
                    </h3>
                    <div className="space-y-4">
                      {escrowPayments.slice(0, 2).map(payment => <EscrowStatusCard key={payment.id} payment={payment} />)}
                    </div>
                  </div>}

                {/* Payment Methods */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      Payment Methods
                    </h3>
                    <Button size="sm" variant="ghost">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {paymentMethods.map(method => <div key={method.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {method.brand || method.type} ••••{method.last4}
                            </p>
                            {method.isDefault && <p className="text-xs text-indigo-600 dark:text-indigo-400">
                                Default
                              </p>}
                          </div>
                        </div>
                      </div>)}
                  </div>
                </Card>

                {/* Help */}
                <Card className="p-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/50">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    Payment Questions?
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                    Learn about our escrow system, payment schedules, and refund
                    policies.
                  </p>
                  <Button variant="outline" size="sm" fullWidth>
                    View Payment FAQ
                  </Button>
                </Card>
              </div>
            </div>
          </>}
      </main>

      <InstantPayoutModal isOpen={showInstantPayoutModal} onClose={() => setShowInstantPayoutModal(false)} availableBalance={availableBalance} userId={user?.id || ''} />

      <Footer />
    </div>;
}