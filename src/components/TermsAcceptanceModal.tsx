import React, { useState } from 'react';
import { Shield, FileText, Lock, AlertCircle, CheckCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
interface TermsAcceptanceModalProps {
  isOpen: boolean;
  onAccept: (termsAccepted: boolean, privacyAccepted: boolean, marketingConsent: boolean) => Promise<boolean>;
  termsChanges: string[];
  privacyChanges: string[];
  termsVersion: string;
  privacyVersion: string;
  isNewUser?: boolean;
}
export function TermsAcceptanceModal({
  isOpen,
  onAccept,
  termsChanges,
  privacyChanges,
  termsVersion,
  privacyVersion,
  isNewUser = false
}: TermsAcceptanceModalProps) {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'terms' | 'privacy'>('overview');
  const [hasReadTerms, setHasReadTerms] = useState(false);
  const [hasReadPrivacy, setHasReadPrivacy] = useState(false);
  if (!isOpen) return null;
  const handleAccept = async () => {
    if (!termsAccepted || !privacyAccepted) return;
    setIsSubmitting(true);
    const success = await onAccept(termsAccepted, privacyAccepted, marketingConsent);
    setIsSubmitting(false);
    if (!success) {
      alert('Failed to accept terms. Please try again.');
    }
  };
  const canAccept = termsAccepted && privacyAccepted && hasReadTerms && hasReadPrivacy;
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <Card className="w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {isNewUser ? 'Welcome to Opener!' : 'Updated Terms & Privacy Policy'}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {isNewUser ? 'Please review and accept our terms to continue' : "We've updated our terms to reflect new features"}
              </p>
            </div>
          </div>

          {!isNewUser && <div className="flex items-center gap-2 mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Action Required:</strong> Please review and accept the
                updated terms to continue using Opener.
              </p>
            </div>}
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 px-6">
          <div className="flex gap-6">
            <button onClick={() => setActiveTab('overview')} className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'overview' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}>
              Overview
            </button>
            <button onClick={() => setActiveTab('terms')} className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 ${activeTab === 'terms' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}>
              <FileText className="w-4 h-4" />
              Terms of Service
              {hasReadTerms && <CheckCircle className="w-4 h-4 text-green-600" />}
            </button>
            <button onClick={() => setActiveTab('privacy')} className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 ${activeTab === 'privacy' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}>
              <Lock className="w-4 h-4" />
              Privacy Policy
              {hasReadPrivacy && <CheckCircle className="w-4 h-4 text-green-600" />}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'overview' && <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  What's New in Version {termsVersion}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  We've added exciting new features and updated our policies to
                  protect your privacy and improve your experience.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  Terms of Service Updates
                </h4>
                <ul className="space-y-2">
                  {termsChanges.slice(0, 5).map((change, i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <span className="text-indigo-600 dark:text-indigo-400 mt-1">
                        •
                      </span>
                      <span>{change}</span>
                    </li>)}
                  {termsChanges.length > 5 && <li className="text-sm text-gray-500 dark:text-gray-400 ml-4">
                      + {termsChanges.length - 5} more changes
                    </li>}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  Privacy Policy Updates
                </h4>
                <ul className="space-y-2">
                  {privacyChanges.slice(0, 5).map((change, i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <span className="text-purple-600 dark:text-purple-400 mt-1">
                        •
                      </span>
                      <span>{change}</span>
                    </li>)}
                  {privacyChanges.length > 5 && <li className="text-sm text-gray-500 dark:text-gray-400 ml-4">
                      + {privacyChanges.length - 5} more changes
                    </li>}
                </ul>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 rounded-lg">
                <h4 className="font-bold text-green-900 dark:text-green-100 mb-2">
                  Your Privacy Matters
                </h4>
                <p className="text-sm text-green-800 dark:text-green-200">
                  We're committed to protecting your data. All new features
                  comply with GDPR, CCPA, and SOC 2 standards. You have full
                  control over your data and can request deletion at any time.
                </p>
              </div>
            </div>}

          {activeTab === 'terms' && <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <Badge>Version {termsVersion}</Badge>
                <Link to="/terms" target="_blank" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  View full document
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              <div className="prose dark:prose-invert max-w-none">
                <h3>Key Changes to Terms of Service</h3>
                <ul>
                  {termsChanges.map((change, i) => <li key={i}>{change}</li>)}
                </ul>

                <h4>Summary of Terms</h4>
                <p>By using Opener, you agree to our terms which include:</p>
                <ul>
                  <li>Account registration and security requirements</li>
                  <li>Acceptable use policies and community guidelines</li>
                  <li>Payment terms and subscription policies</li>
                  <li>Intellectual property rights</li>
                  <li>Dispute resolution procedures</li>
                  <li>Limitation of liability</li>
                </ul>
              </div>

              <Button onClick={() => setHasReadTerms(true)} variant="outline" fullWidth className="mt-4">
                {hasReadTerms ? <>
                    <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                    Marked as Read
                  </> : 'Mark as Read'}
              </Button>
            </div>}

          {activeTab === 'privacy' && <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <Badge>Version {privacyVersion}</Badge>
                <Link to="/privacy" target="_blank" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  View full document
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              <div className="prose dark:prose-invert max-w-none">
                <h3>Key Changes to Privacy Policy</h3>
                <ul>
                  {privacyChanges.map((change, i) => <li key={i}>{change}</li>)}
                </ul>

                <h4>Data We Collect</h4>
                <ul>
                  <li>
                    <strong>Account Information:</strong> Name, email, profile
                    data
                  </li>
                  <li>
                    <strong>Usage Data:</strong> Activity logs, preferences,
                    interactions
                  </li>
                  <li>
                    <strong>Location Data:</strong> Geolocation for nearby
                    opportunities (optional)
                  </li>
                  <li>
                    <strong>Biometric Data:</strong> Fingerprint/Face ID for
                    authentication (optional)
                  </li>
                  <li>
                    <strong>Communication Data:</strong> Messages, applications,
                    reviews
                  </li>
                  <li>
                    <strong>Payment Data:</strong> Processed securely through
                    Stripe
                  </li>
                  <li>
                    <strong>AI/ML Data:</strong> Used for matching and
                    recommendations
                  </li>
                </ul>

                <h4>Your Rights</h4>
                <ul>
                  <li>Access your personal data</li>
                  <li>Request data deletion</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Export your data</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </div>

              <Button onClick={() => setHasReadPrivacy(true)} variant="outline" fullWidth className="mt-4">
                {hasReadPrivacy ? <>
                    <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                    Marked as Read
                  </> : 'Mark as Read'}
              </Button>
            </div>}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 space-y-4">
          {/* Checkboxes */}
          <div className="space-y-3">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input type="checkbox" checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} disabled={!hasReadTerms} className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 mt-0.5" />
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">
                I have read and agree to the{' '}
                <Link to="/terms" target="_blank" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                  Terms of Service
                </Link>
                {!hasReadTerms && <span className="text-red-600 dark:text-red-400">
                    {' '}
                    (Please read first)
                  </span>}
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group">
              <input type="checkbox" checked={privacyAccepted} onChange={e => setPrivacyAccepted(e.target.checked)} disabled={!hasReadPrivacy} className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 mt-0.5" />
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">
                I have read and agree to the{' '}
                <Link to="/privacy" target="_blank" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                  Privacy Policy
                </Link>
                {!hasReadPrivacy && <span className="text-red-600 dark:text-red-400">
                    {' '}
                    (Please read first)
                  </span>}
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group">
              <input type="checkbox" checked={marketingConsent} onChange={e => setMarketingConsent(e.target.checked)} className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 mt-0.5" />
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">
                I agree to receive marketing communications and product updates
                (optional)
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button onClick={handleAccept} disabled={!canAccept || isSubmitting} fullWidth size="lg" className="bg-indigo-600 text-white border-none hover:bg-indigo-700">
              {isSubmitting ? 'Processing...' : 'Accept and Continue'}
            </Button>
          </div>

          <p className="text-xs text-center text-gray-500 dark:text-gray-400">
            By accepting, you acknowledge that you have read, understood, and
            agree to be bound by these terms.
          </p>
        </div>
      </Card>
    </div>;
}