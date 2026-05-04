import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, HelpCircle, Music, Building2 } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SubscriptionCard } from '../components/SubscriptionCard';
import { Button } from '../components/ui/Button';
import { useSubscription, ARTIST_PLANS, PROMOTER_PLANS } from '../hooks/useSubscription';
import { useAuth } from '../hooks/useAuth';
import { BillingCycle } from '../data/mockUsers';
export function PricingPage() {
  const {
    user
  } = useAuth();
  const {
    currentTier,
    upgradeTier,
    downgradeTier
  } = useSubscription();
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [viewMode, setViewMode] = useState<'artist' | 'promoter'>(user?.type || 'artist');
  const [isLoading, setIsLoading] = useState(false);
  // Determine which plans to show based on viewMode
  const plans = viewMode === 'promoter' ? PROMOTER_PLANS : ARTIST_PLANS;
  const userTypeLabel = viewMode === 'promoter' ? 'Promoters' : 'Artists';
  const handleSelectPlan = async (planId: string) => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (planId === 'bronze') {
      downgradeTier('bronze');
    } else {
      upgradeTier(planId as any, billingCycle);
    }
    setIsLoading(false);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
            Simple, Transparent Pricing for {userTypeLabel}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Choose the perfect plan to accelerate your music career. No hidden
            fees.
          </p>

          {/* User Type Toggle */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <button onClick={() => setViewMode('artist')} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${viewMode === 'artist' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700'}`}>
              <Music className="w-5 h-5" />
              Artist Plans
            </button>
            <button onClick={() => setViewMode('promoter')} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${viewMode === 'promoter' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700'}`}>
              <Building2 className="w-5 h-5" />
              Promoter Plans
            </button>
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
              Monthly
            </span>
            <button onClick={() => setBillingCycle(prev => prev === 'monthly' ? 'annual' : 'monthly')} className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${billingCycle === 'annual' ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
              <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${billingCycle === 'annual' ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
            <span className={`text-sm font-medium flex items-center gap-2 ${billingCycle === 'annual' ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
              Annual
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                Save 17%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 items-start">
          {plans.map(plan => <SubscriptionCard key={plan.id} id={plan.id} name={plan.name} price={billingCycle === 'monthly' ? plan.priceMonthly : plan.priceAnnual} period={billingCycle} description={plan.description} features={plan.features} isCurrentPlan={user?.type === viewMode && currentTier === plan.id} isPopular={plan.highlight} onSelect={() => handleSelectPlan(plan.id)} isLoading={isLoading} />)}
        </div>

        {/* Enterprise CTA for Promoters */}
        {viewMode === 'promoter' && <div className="mb-16">
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10 max-w-4xl mx-auto text-center">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Need More? Enterprise Solutions Available
                </h3>
                <p className="text-lg text-indigo-100 mb-6 max-w-2xl mx-auto">
                  Venue chains, booking networks, and large promoters: Get
                  unlimited venues, white-label options, and dedicated support
                  starting at $999/month.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/enterprise">
                    <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 border-none shadow-lg">
                      View Enterprise Plans
                    </Button>
                  </Link>
                  <Link to="/enterprise#contact">
                    <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm">
                      Contact Sales
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>}

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Can I switch plans later?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Yes, you can upgrade or downgrade your plan at any time. If you
                upgrade, the change happens immediately. If you downgrade, it
                takes effect at the end of your current billing cycle.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Is there a long-term contract?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                No, Opener is a pay-as-you-go service. You can cancel your
                subscription at any time without penalty.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                What payment methods do you accept?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We accept all major credit cards (Visa, Mastercard, American
                Express) and PayPal.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}