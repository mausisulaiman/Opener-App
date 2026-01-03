import React, { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, CheckCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { usePostShowSurvey } from '../hooks/usePostShowSurvey';
import { SurveyRating } from '../data/mockPostShowSurveys';
interface PostShowSurveyFormProps {
  showId: string;
  userId: string;
  userType: 'artist' | 'promoter';
  onComplete?: () => void;
}
export function PostShowSurveyForm({
  showId,
  userId,
  userType,
  onComplete
}: PostShowSurveyFormProps) {
  const {
    getSurvey,
    submitSurvey
  } = usePostShowSurvey();
  const existingSurvey = getSurvey(showId, userId);
  const [ratings, setRatings] = useState<Record<string, number>>({
    professionalism: 0,
    communication: 0,
    performance: 0,
    punctuality: 0,
    overall: 0
  });
  const [feedback, setFeedback] = useState({
    whatWentWell: '',
    improvements: '',
    additionalComments: ''
  });
  const [wouldWorkAgain, setWouldWorkAgain] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  if (existingSurvey) {
    return <Card className="p-6 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/50">
        <div className="text-center py-6">
          <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Feedback Submitted!
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Thank you for helping improve the community.
          </p>
        </div>
      </Card>;
  }
  const handleSubmit = () => {
    setIsSubmitting(true);
    // Convert ratings object to array
    const ratingsArray: SurveyRating[] = Object.entries(ratings).map(([category, rating]) => ({
      category: category as any,
      rating
    }));
    submitSurvey(showId, userId, userType, ratingsArray, feedback, wouldWorkAgain === true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (onComplete) onComplete();
    }, 1000);
  };
  const renderStarRating = (category: string, label: string) => <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(star => <button key={star} onClick={() => setRatings({
        ...ratings,
        [category]: star
      })} className={`p-1 transition-colors ${ratings[category] >= star ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}>
            <Star className="w-6 h-6 fill-current" />
          </button>)}
      </div>
    </div>;
  return <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 flex items-center">
          <MessageSquare className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
          Post-Show Feedback
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          How did the show go? Your feedback helps everyone improve.
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            {renderStarRating('professionalism', 'Professionalism')}
            {renderStarRating('communication', 'Communication')}
            {renderStarRating('performance', userType === 'artist' ? 'Venue Quality' : 'Performance Quality')}
          </div>
          <div>
            {renderStarRating('punctuality', 'Punctuality')}
            {renderStarRating('overall', 'Overall Experience')}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              What went well?
            </label>
            <textarea className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500" rows={3} value={feedback.whatWentWell} onChange={e => setFeedback({
            ...feedback,
            whatWentWell: e.target.value
          })} placeholder="Highlight the positives..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              What could be improved?
            </label>
            <textarea className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500" rows={3} value={feedback.improvements} onChange={e => setFeedback({
            ...feedback,
            improvements: e.target.value
          })} placeholder="Constructive feedback..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Additional comments{' '}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <textarea className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500" rows={2} value={feedback.additionalComments} onChange={e => setFeedback({
            ...feedback,
            additionalComments: e.target.value
          })} placeholder="Anything else to share..." />
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <span className="font-medium text-gray-900 dark:text-white">
            Would you work together again?
          </span>
          <div className="flex gap-2">
            <button onClick={() => setWouldWorkAgain(true)} className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${wouldWorkAgain === true ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-2 border-green-500' : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600'}`}>
              <ThumbsUp className="w-4 h-4" /> Yes
            </button>
            <button onClick={() => setWouldWorkAgain(false)} className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${wouldWorkAgain === false ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-2 border-red-500' : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600'}`}>
              No
            </button>
          </div>
        </div>

        <Button onClick={handleSubmit} disabled={isSubmitting || Object.values(ratings).some(r => r === 0) || wouldWorkAgain === null} fullWidth size="lg">
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </Button>
      </div>
    </Card>;
}