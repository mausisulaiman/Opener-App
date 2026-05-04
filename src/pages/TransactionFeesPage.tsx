import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, CreditCard, Scale, FileText, Umbrella, Heart, Calendar } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
export function TransactionFeesPage() {
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/faq" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to FAQ
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Transaction Fees
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Transparent pricing for secure, protected bookings
          </p>
        </div>

        {/* Fee Structure */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Fee Structure
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 bg-indigo-50 dark:bg-indigo-950/30 border-2 border-indigo-200 dark:border-indigo-900/50 rounded-xl">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                For Artists
              </h3>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">
                  6.5%
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                  on paid gigs
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Deducted from your guarantee. Covers escrow protection, payment
                processing, and dispute resolution.
              </p>
            </div>

            <div className="p-6 bg-purple-50 dark:bg-purple-950/30 border-2 border-purple-200 dark:border-purple-900/50 rounded-xl">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                For Promoters
              </h3>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-4xl font-bold text-purple-600 dark:text-purple-400">
                  5%
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                  optional success fee
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Only charged when you successfully book an artist. Helps us
                maintain the platform.
              </p>
            </div>
          </div>

          {/* Holiday Waiver */}
          <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-2 border-green-200 dark:border-green-900/50 rounded-xl">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                  Holiday Fee Waiver
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                  All transaction fees are waived on US federal holidays to
                  celebrate community and support artists.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              <Badge variant="outline" className="justify-center">
                New Year's Day
              </Badge>
              <Badge variant="outline" className="justify-center">
                MLK Jr. Day
              </Badge>
              <Badge variant="outline" className="justify-center">
                Presidents' Day
              </Badge>
              <Badge variant="outline" className="justify-center">
                Memorial Day
              </Badge>
              <Badge className="justify-center bg-green-600 text-white border-none">
                Juneteenth 🎉
              </Badge>
              <Badge variant="outline" className="justify-center">
                Independence Day
              </Badge>
              <Badge variant="outline" className="justify-center">
                Labor Day
              </Badge>
              <Badge variant="outline" className="justify-center">
                Veterans Day
              </Badge>
              <Badge variant="outline" className="justify-center">
                Thanksgiving
              </Badge>
              <Badge variant="outline" className="justify-center">
                Christmas
              </Badge>
            </div>
          </div>
        </Card>

        {/* What's Included */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            What's Included in the Fee
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  Secure Escrow Protection
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Funds are held securely until the show is completed. Artists
                  get paid on time, promoters are protected from no-shows.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  Payment Processing & Fraud Prevention
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Industry-standard payment processing with fraud detection.
                  Accept all major credit cards and payment methods.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <Scale className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  Professional Dispute Resolution
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  If issues arise, our team mediates fairly. We review evidence,
                  communicate with both parties, and resolve disputes
                  professionally.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  Contract Enforcement & Legal Backing
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  All bookings are legally binding agreements. We provide
                  contract templates and ensure both parties honor their
                  commitments.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <Umbrella className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  Insurance & Liability Coverage
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Basic liability coverage for platform-facilitated bookings.
                  Protection for both artists and venues in case of unforeseen
                  issues.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Example Calculation */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Example Calculation
          </h2>

          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">
              Artist Payment for $500 Gig
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">
                  Guarantee from Promoter
                </span>
                <span className="text-gray-900 dark:text-white font-medium">
                  $500.00
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">
                  Platform Fee (6.5%)
                </span>
                <span className="text-gray-900 dark:text-white">-$32.50</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-gray-200 dark:border-gray-700 font-bold text-base">
                <span className="text-gray-900 dark:text-white">
                  You Receive
                </span>
                <span className="text-green-600 dark:text-green-400">
                  $467.50
                </span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50 rounded-lg">
              <p className="text-xs text-green-700 dark:text-green-300">
                <strong>Holiday Bonus:</strong> If this gig is on a federal
                holiday (like Juneteenth), the $32.50 fee is waived and you
                receive the full $500.00!
              </p>
            </div>
          </div>
        </Card>
      </main>

      <Footer />
    </div>;
}