import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, FileText, Scale, Brain } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { InsuranceCard } from '../components/InsuranceCard';
import { ContractReviewModal } from '../components/ContractReviewModal';
import { useInsuranceAndLegal } from '../hooks/useInsuranceAndLegal';
import { useAuth } from '../hooks/useAuth';
export function InsuranceAndLegalPage() {
  const {
    user
  } = useAuth();
  const {
    INSURANCE_PRODUCTS,
    CONTRACT_SERVICES,
    purchaseInsurance,
    submitContractReview
  } = useInsuranceAndLegal();
  const [showContractReview, setShowContractReview] = useState(false);
  const [activeTab, setActiveTab] = useState<'insurance' | 'legal' | 'mediation'>('insurance');
  // Mock booking amount for insurance calculation
  const mockBookingAmount = 500;
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Shield className="w-10 h-10 mr-3 text-indigo-600 dark:text-indigo-400" />
            Insurance & Legal Protection
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Protect your bookings and get legal support
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 overflow-x-auto">
          <button onClick={() => setActiveTab('insurance')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'insurance' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Insurance
            </div>
            {activeTab === 'insurance' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('legal')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'legal' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Legal Services
            </div>
            {activeTab === 'legal' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>

          <button onClick={() => setActiveTab('mediation')} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'mediation' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              AI Mediation
            </div>
            {activeTab === 'mediation' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
          </button>
        </div>

        {/* Insurance Tab */}
        {activeTab === 'insurance' && <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InsuranceCard type="cancellation" bookingAmount={mockBookingAmount} onPurchase={() => purchaseInsurance('booking-1', 'cancellation', user?.id || '', mockBookingAmount)} />
              <InsuranceCard type="equipment" bookingAmount={5000} // Equipment value
          onPurchase={() => purchaseInsurance('booking-1', 'equipment', user?.id || '', 5000)} />
              <InsuranceCard type="liability" bookingAmount={mockBookingAmount} onPurchase={() => purchaseInsurance('booking-1', 'liability', user?.id || '', mockBookingAmount)} />
            </div>

            {/* Why Insurance */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-900/50">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Why Get Insurance?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    Peace of Mind
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Protect yourself from unexpected cancellations, equipment
                    damage, and liability issues
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    Financial Protection
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Recover up to 80% of your booking value if things go wrong
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    Professional Image
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Show venues and promoters you're serious and prepared
                  </p>
                </div>
              </div>
            </Card>
          </div>}

        {/* Legal Services Tab */}
        {activeTab === 'legal' && <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(CONTRACT_SERVICES).map(([key, service]) => <Card key={key} className="p-6 hover:shadow-lg transition-all">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                        ${service.price}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {service.turnaround}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <span className="text-green-500 mt-0.5">✓</span>
                        {feature}
                      </li>)}
                  </ul>

                  <Button onClick={() => key === 'ai_review' || key === 'legal_review' ? setShowContractReview(true) : null} fullWidth>
                    Get Started
                  </Button>
                </Card>)}
            </div>
          </div>}

        {/* AI Mediation Tab */}
        {activeTab === 'mediation' && <div className="space-y-8">
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-purple-200 dark:border-purple-900/50">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    AI-Powered Dispute Mediation
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300">
                    Fast, fair, and unbiased resolution of booking disputes
                    using advanced AI
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl">
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                    Free
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    AI Analysis
                  </p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl">
                  <p className="text-3xl font-bold text-pink-600 dark:text-pink-400 mb-1">
                    5 min
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Analysis Time
                  </p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl">
                  <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                    85%
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Success Rate
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <h4 className="font-bold text-gray-900 dark:text-white">
                  How It Works:
                </h4>
                <ol className="space-y-2">
                  {['Submit dispute details and evidence', 'AI analyzes contract terms and evidence', 'Receive fault assessment and recommended resolution', 'Accept AI recommendation or request human mediator'].map((step, i) => <li key={i} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                      <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 flex-shrink-0">
                        {i + 1}
                      </Badge>
                      {step}
                    </li>)}
                </ol>
              </div>

              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none">
                Start AI Mediation
              </Button>
            </Card>
          </div>}
      </main>

      <ContractReviewModal isOpen={showContractReview} onClose={() => setShowContractReview(false)} onSubmit={(text, type) => submitContractReview(user?.id || '', text, type)} />

      <Footer />
    </div>;
}