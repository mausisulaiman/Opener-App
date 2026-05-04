import React, { useState } from 'react';
import { X, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  userName: string;
  userType: 'artist' | 'promoter';
}
type ReportReason = 'bot' | 'spam' | 'fake' | 'harassment' | 'inappropriate' | 'other';
export function ReportModal({
  isOpen,
  onClose,
  userId,
  userName,
  userType
}: ReportModalProps) {
  const [selectedReason, setSelectedReason] = useState<ReportReason | null>(null);
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const reasons: {
    value: ReportReason;
    label: string;
    description: string;
  }[] = [{
    value: 'bot',
    label: 'Bot Account',
    description: 'This account appears to be automated or fake'
  }, {
    value: 'spam',
    label: 'Spam',
    description: 'Sending unsolicited messages or applications'
  }, {
    value: 'fake',
    label: 'Fake Profile',
    description: 'Using false information or impersonating someone'
  }, {
    value: 'harassment',
    label: 'Harassment',
    description: 'Abusive or threatening behavior'
  }, {
    value: 'inappropriate',
    label: 'Inappropriate Content',
    description: 'Offensive or explicit content'
  }, {
    value: 'other',
    label: 'Other',
    description: 'Something else that violates our terms'
  }];
  const handleSubmit = async () => {
    if (!selectedReason) return;
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    // In a real app, this would send to backend:
    // await reportUser({ userId, reason: selectedReason, details: additionalInfo })
    console.log('Report submitted:', {
      userId,
      userName,
      userType,
      reason: selectedReason,
      details: additionalInfo,
      timestamp: new Date().toISOString()
    });
    setIsSubmitting(false);
    setIsSubmitted(true);
    // Auto-close after 2 seconds
    setTimeout(() => {
      onClose();
      // Reset state after close animation
      setTimeout(() => {
        setIsSubmitted(false);
        setSelectedReason(null);
        setAdditionalInfo('');
      }, 300);
    }, 2000);
  };
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {isSubmitted ?
      // Success State
      <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Report Submitted
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Thank you for helping keep Opener safe. We'll review this report
              and take appropriate action.
            </p>
          </div> :
      // Report Form
      <>
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Report User
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {userName}
                  </p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Why are you reporting this account? *
                </label>
                <div className="space-y-2">
                  {reasons.map(reason => <button key={reason.value} onClick={() => setSelectedReason(reason.value)} className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${selectedReason === reason.value ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}>
                      <div className="font-medium text-gray-900 dark:text-white mb-1">
                        {reason.label}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {reason.description}
                      </div>
                    </button>)}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Additional Information (Optional)
                </label>
                <textarea value={additionalInfo} onChange={e => setAdditionalInfo(e.target.value)} placeholder="Provide any additional details that might help us investigate..." rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors resize-none" />
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-900/50 rounded-xl p-4">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  <strong>Note:</strong> False reports may result in action
                  against your account. Please only report genuine violations of
                  our community guidelines.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
              <Button variant="outline" onClick={onClose} fullWidth disabled={isSubmitting}>
                Cancel
              </Button>
              <Button onClick={handleSubmit} fullWidth disabled={!selectedReason || isSubmitting} className="bg-red-600 hover:bg-red-700 text-white">
                {isSubmitting ? 'Submitting...' : 'Submit Report'}
              </Button>
            </div>
          </>}
      </Card>
    </div>;
}