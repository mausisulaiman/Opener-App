import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
interface MobileQuickApplyButtonProps {
  openingId: string;
  openingTitle: string;
  onApply: (message: string) => void;
}
export function MobileQuickApplyButton({
  openingId,
  openingTitle,
  onApply
}: MobileQuickApplyButtonProps) {
  const [showQuickApply, setShowQuickApply] = useState(false);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleQuickApply = async () => {
    setIsSubmitting(true);
    await onApply(message);
    setIsSubmitting(false);
    setShowQuickApply(false);
    setMessage('');
  };
  if (!showQuickApply) {
    return <Button onClick={() => setShowQuickApply(true)} className="fixed bottom-20 right-4 md:hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none shadow-2xl rounded-full w-14 h-14 flex items-center justify-center z-40" title="Quick Apply">
        <Zap className="w-6 h-6" />
      </Button>;
  }
  return <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <Card className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-t-3xl md:rounded-2xl p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Quick Apply
          </h3>
          <button onClick={() => setShowQuickApply(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
            ✕
          </button>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {openingTitle}
        </p>

        <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Why are you a good fit? (Optional)" className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 text-sm mb-4" rows={4} />

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowQuickApply(false)} fullWidth>
            Cancel
          </Button>
          <Button onClick={handleQuickApply} disabled={isSubmitting} fullWidth className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
            {isSubmitting ? 'Applying...' : 'Apply Now'}
          </Button>
        </div>
      </Card>
    </div>;
}