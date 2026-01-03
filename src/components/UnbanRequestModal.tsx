import React, { useState } from 'react';
import { X, MessageSquare, AlertCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { BanRecord } from '../hooks/useBanSystem';
interface UnbanRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  ban: BanRecord;
  onSubmit: (reason: string, additionalInfo: string) => Promise<void>;
}
export function UnbanRequestModal({
  isOpen,
  onClose,
  ban,
  onSubmit
}: UnbanRequestModalProps) {
  const [reason, setReason] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  if (!isOpen) return null;
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!reason.trim()) {
      setError('Please provide a reason for your appeal');
      return;
    }
    if (reason.trim().length < 50) {
      setError('Please provide a more detailed explanation (minimum 50 characters)');
      return;
    }
    setIsSubmitting(true);
    try {
      await onSubmit(reason, additionalInfo);
      onClose();
    } catch (err) {
      setError('Failed to submit appeal. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Submit Ban Appeal
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Request review of your account ban
                </p>
              </div>
            </div>
            <button type="button" onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Ban Summary */}
            <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg">
              <p className="text-sm font-medium text-red-900 dark:text-red-100 mb-1">
                Current Ban Status
              </p>
              <p className="text-sm text-red-800 dark:text-red-200">
                {ban.description}
              </p>
              <p className="text-xs text-red-700 dark:text-red-300 mt-2">
                Banned: {ban.bannedAt.toLocaleDateString()} •{' '}
                {ban.banType === 'temporary' ? `Expires: ${ban.expiresAt?.toLocaleDateString()}` : 'Permanent'}
              </p>
            </div>

            {/* Guidelines */}
            <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
                    Appeal Guidelines
                  </p>
                  <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1 list-disc list-inside">
                    <li>
                      Provide specific details about why the ban was incorrect
                    </li>
                    <li>
                      Include any evidence or context that supports your case
                    </li>
                    <li>Be honest and respectful in your explanation</li>
                    <li>Appeals are reviewed within 3-5 business days</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Reason Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Why should your ban be lifted? *
              </label>
              <textarea value={reason} onChange={e => setReason(e.target.value)} placeholder="Explain why you believe this ban was issued in error or why you should be given another chance..." className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none" rows={6} required />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Minimum 50 characters • {reason.length}/500
              </p>
            </div>

            {/* Additional Info */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Additional Information (Optional)
              </label>
              <textarea value={additionalInfo} onChange={e => setAdditionalInfo(e.target.value)} placeholder="Any additional context, evidence, or information that supports your appeal..." className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none" rows={4} />
            </div>

            {/* Error Message */}
            {error && <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg">
                <p className="text-sm text-red-800 dark:text-red-200">
                  {error}
                </p>
              </div>}

            {/* Warning */}
            <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-lg">
              <p className="text-xs text-amber-800 dark:text-amber-200">
                <strong>Note:</strong> Submitting false or misleading
                information in your appeal may result in permanent account
                termination. Please be honest and accurate in your explanation.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
            <Button type="button" variant="outline" onClick={onClose} fullWidth disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" fullWidth disabled={isSubmitting || !reason.trim() || reason.length < 50}>
              {isSubmitting ? 'Submitting...' : 'Submit Appeal'}
            </Button>
          </div>
        </form>
      </Card>
    </div>;
}