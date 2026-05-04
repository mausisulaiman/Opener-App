import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, X, CheckCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
interface MatchFeedbackWidgetProps {
  openingId: string;
  matchScore: number;
  onFeedback: (rating: 'thumbs_up' | 'thumbs_down' | 'not_interested') => void;
}
export function MatchFeedbackWidget({
  openingId,
  matchScore,
  onFeedback
}: MatchFeedbackWidgetProps) {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showThanks, setShowThanks] = useState(false);
  const handleFeedback = (rating: 'thumbs_up' | 'thumbs_down' | 'not_interested') => {
    setFeedback(rating);
    onFeedback(rating);
    setShowThanks(true);
    setTimeout(() => {
      setShowThanks(false);
    }, 2000);
  };
  if (showThanks) {
    return <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
        <CheckCircle className="w-4 h-4" />
        <span>Thanks for your feedback!</span>
      </div>;
  }
  return <div className="flex items-center gap-2">
      <span className="text-xs text-gray-600 dark:text-gray-400">
        Was this match helpful?
      </span>
      <div className="flex gap-1">
        <button onClick={() => handleFeedback('thumbs_up')} className={`p-2 rounded-lg transition-colors ${feedback === 'thumbs_up' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'}`} title="Good match">
          <ThumbsUp className="w-4 h-4" />
        </button>
        <button onClick={() => handleFeedback('thumbs_down')} className={`p-2 rounded-lg transition-colors ${feedback === 'thumbs_down' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'}`} title="Poor match">
          <ThumbsDown className="w-4 h-4" />
        </button>
        <button onClick={() => handleFeedback('not_interested')} className={`p-2 rounded-lg transition-colors ${feedback === 'not_interested' ? 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'}`} title="Not interested">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>;
}