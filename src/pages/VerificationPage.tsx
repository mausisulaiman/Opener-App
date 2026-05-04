import React, { useState } from 'react';
import { CheckCircle, Clock, XCircle, Shield, AlertCircle } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { VerificationRequestModal } from '../components/VerificationRequestModal';
import { useAuth } from '../hooks/useAuth';
import { useVerification } from '../hooks/useVerification';
export function VerificationPage() {
  const {
    user
  } = useAuth();
  const {
    getVerificationForUser,
    submitVerificationRequest
  } = useVerification();
  const [isModalOpen, setIsModalOpen] = useState(false);
  if (!user) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400">
            Please log in to access verification
          </p>
        </div>
      </div>;
  }
  const verification = getVerificationForUser(user.id);
  const isPromoter = user.type === 'promoter';
  const handleSubmitRequest = (data: any) => {
    submitVerificationRequest(data);
    setIsModalOpen(false);
  };
  const getStatusIcon = () => {
    if (!verification) return null;
    switch (verification.status) {
      case 'pending':
        return <Clock className="w-12 h-12 text-blue-500" />;
      case 'approved':
        return <CheckCircle className="w-12 h-12 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-12 h-12 text-red-500" />;
      case 'incomplete':
        return <AlertCircle className="w-12 h-12 text-orange-500" />;
    }
  };
  const getStatusBadge = () => {
    if (!verification) return null;
    switch (verification.status) {
      case 'pending':
        return <Badge variant="default" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            Pending Review
          </Badge>;
      case 'approved':
        return <Badge variant="success">Verified</Badge>;
      case 'rejected':
        return <Badge variant="default" className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
            Rejected
          </Badge>;
      case 'incomplete':
        return <Badge variant="default" className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
            Incomplete
          </Badge>;
    }
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Account Verification
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Verify your identity to build trust and unlock premium features
          </p>
        </div>

        {!verification /* No Verification Request */ ? <div className="space-y-6">
            {/* Benefits Card */}
            <Card className="p-8">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Get Verified
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Stand out and build trust with a verified badge
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Build Trust
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Show others you're a legitimate{' '}
                      {isPromoter ? 'business' : 'artist'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Priority Placement
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Get featured higher in search results
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Premium Features
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Access advanced tools and analytics
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Faster Support
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Get priority customer support
                    </p>
                  </div>
                </div>
              </div>

              <Button size="lg" onClick={() => setIsModalOpen(true)} fullWidth>
                Start Verification Process
              </Button>
            </Card>

            {/* Requirements Card */}
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                What You'll Need
              </h3>
              <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 dark:text-indigo-400">
                    •
                  </span>
                  Government-issued photo ID (driver's license, passport, etc.)
                </li>
                {isPromoter && <>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400">
                        •
                      </span>
                      Business license or registration documents
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400">
                        •
                      </span>
                      Tax ID (EIN) documentation
                    </li>
                  </>}
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 dark:text-indigo-400">
                    •
                  </span>
                  Proof of address (utility bill, bank statement, etc.)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 dark:text-indigo-400">
                    •
                  </span>
                  5-10 minutes to complete the application
                </li>
              </ul>
            </Card>
          </div> /* Existing Verification Request */ : <div className="space-y-6">
            {/* Status Card */}
            <Card className="p-8 text-center">
              <div className="mb-6">{getStatusIcon()}</div>
              <div className="mb-4">{getStatusBadge()}</div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {verification.status === 'pending' && 'Verification In Progress'}
                {verification.status === 'approved' && 'Account Verified!'}
                {verification.status === 'rejected' && 'Verification Rejected'}
                {verification.status === 'incomplete' && 'Additional Information Needed'}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                {verification.status === 'pending' && 'Our team is reviewing your verification request. This typically takes 1-3 business days.'}
                {verification.status === 'approved' && 'Your account has been verified! You now have access to all premium features.'}
                {verification.status === 'rejected' && 'Your verification request was not approved. Please review the feedback below and resubmit.'}
                {verification.status === 'incomplete' && 'We need additional information to complete your verification. Please review the details below.'}
              </p>
            </Card>

            {/* Details Card */}
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Verification Details
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                      Submitted
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {new Date(verification.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                  {verification.reviewedAt && <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                        Reviewed
                      </p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {new Date(verification.reviewedAt).toLocaleDateString()}
                      </p>
                    </div>}
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Verification Type
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white capitalize">
                    {verification.verificationType}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Documents Submitted
                  </p>
                  <div className="space-y-2">
                    {verification.documents.map(doc => <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                        <div className="flex items-center gap-2">
                          {doc.status === 'approved' && <CheckCircle className="w-4 h-4 text-green-500" />}
                          {doc.status === 'pending' && <Clock className="w-4 h-4 text-blue-500" />}
                          {doc.status === 'rejected' && <XCircle className="w-4 h-4 text-red-500" />}
                          <span className="text-sm text-gray-900 dark:text-white">
                            {doc.fileName}
                          </span>
                        </div>
                        <Badge variant={doc.status === 'approved' ? 'success' : doc.status === 'rejected' ? 'default' : 'secondary'} className={doc.status === 'rejected' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : ''}>
                          {doc.status}
                        </Badge>
                      </div>)}
                  </div>
                </div>

                {verification.adminNotes && <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
                    <p className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-1">
                      Admin Notes
                    </p>
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      {verification.adminNotes}
                    </p>
                  </div>}

                {verification.rejectionReason && <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 rounded-lg">
                    <p className="text-sm font-semibold text-red-900 dark:text-red-100 mb-1">
                      Rejection Reason
                    </p>
                    <p className="text-sm text-red-800 dark:text-red-200">
                      {verification.rejectionReason}
                    </p>
                  </div>}
              </div>

              {verification.status === 'rejected' && <div className="mt-6">
                  <Button onClick={() => setIsModalOpen(true)} fullWidth>
                    Resubmit Verification
                  </Button>
                </div>}
            </Card>
          </div>}
      </main>

      <Footer />

      {/* Verification Request Modal */}
      <VerificationRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleSubmitRequest} />
    </div>;
}