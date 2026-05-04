import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CreditCard, Lock, Check, ArrowLeft } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
export function CheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  // Get product from URL params
  const product = searchParams.get('product') || 'pro';
  const billing = searchParams.get('billing') || 'monthly';
  const products = {
    pro: {
      name: 'Pro Plan',
      monthly: 29,
      annual: 290,
      features: ['Unlimited applications', 'Priority support', 'Advanced analytics', 'Custom branding']
    },
    enterprise: {
      name: 'Enterprise Plan',
      monthly: 99,
      annual: 990,
      features: ['Everything in Pro', 'Dedicated account manager', 'Custom integrations', 'SLA guarantee', 'White-label solution']
    },
    featured: {
      name: 'Featured Listing',
      monthly: 49,
      annual: 490,
      features: ['Top placement in search', '3x more visibility', 'Highlighted badge', 'Priority in recommendations']
    }
  };
  const selectedProduct = products[product as keyof typeof products] || products.pro;
  const price = billing === 'annual' ? selectedProduct.annual : selectedProduct.monthly;
  const savings = billing === 'annual' ? selectedProduct.monthly * 12 - selectedProduct.annual : 0;
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setPaymentComplete(true);
    // Redirect after success
    setTimeout(() => {
      navigate('/dashboard');
    }, 3000);
  };
  if (paymentComplete) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md p-8 text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Payment Successful!
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Your subscription to {selectedProduct.name} has been activated.
            </p>
            <Button onClick={() => navigate('/dashboard')} fullWidth>
              Go to Dashboard
            </Button>
          </Card>
        </main>
        <Footer />
      </div>;
  }
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <button onClick={() => navigate(-1)} className="flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Complete Your Order
            </h1>

            <Card className="p-6 mb-6">
              <h2 className="font-bold text-gray-900 dark:text-white mb-4">
                Order Summary
              </h2>

              <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                    {billing} billing
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${price}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    /{billing === 'annual' ? 'year' : 'month'}
                  </p>
                </div>
              </div>

              {savings > 0 && <div className="mb-4 p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 rounded-lg">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    💰 You save ${savings} with annual billing!
                  </p>
                </div>}

              <div className="space-y-2 mb-4">
                {selectedProduct.features.map((feature, i) => <div key={i} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">
                      {feature}
                    </span>
                  </div>)}
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between text-lg font-bold">
                  <span className="text-gray-900 dark:text-white">Total</span>
                  <span className="text-gray-900 dark:text-white">
                    ${price}
                  </span>
                </div>
              </div>
            </Card>

            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Lock className="w-4 h-4" />
              <span>Secure checkout powered by Stripe</span>
            </div>
          </div>

          {/* Payment Form */}
          <div>
            <Card className="p-6">
              <h2 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Information
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <Input label="Card Number" type="text" placeholder="1234 5678 9012 3456" required maxLength={19} />

                <div className="grid grid-cols-2 gap-4">
                  <Input label="Expiry Date" type="text" placeholder="MM/YY" required maxLength={5} />
                  <Input label="CVC" type="text" placeholder="123" required maxLength={4} />
                </div>

                <Input label="Cardholder Name" type="text" placeholder="John Doe" required />

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                    Billing Address
                  </h3>

                  <div className="space-y-4">
                    <Input label="Country" type="text" placeholder="United States" required />
                    <Input label="ZIP / Postal Code" type="text" placeholder="12345" required />
                  </div>
                </div>

                <Button type="submit" fullWidth size="lg" disabled={isProcessing} className="bg-indigo-600 text-white border-none hover:bg-indigo-700">
                  {isProcessing ? 'Processing...' : `Pay $${price}`}
                </Button>

                <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                  By confirming your subscription, you allow Opener to charge
                  your card for this payment and future payments in accordance
                  with their terms.
                </p>
              </form>
            </Card>

            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Money-back guarantee:</strong> Cancel anytime within 30
                days for a full refund.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}