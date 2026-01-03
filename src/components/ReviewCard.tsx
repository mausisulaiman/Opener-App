import React, { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, CheckCircle, MessageSquare } from 'lucide-react';
import { Review } from '../data/mockReviews';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useAuth } from '../hooks/useAuth';
interface ReviewCardProps {
  review: Review;
  onMarkHelpful?: (reviewId: string, isHelpful: boolean) => void;
  onRespond?: (reviewId: string, response: string) => void;
  showRespondButton?: boolean;
}
export function ReviewCard({
  review,
  onMarkHelpful,
  onRespond,
  showRespondButton = false
}: ReviewCardProps) {
  const {
    user
  } = useAuth();
  const [isResponding, setIsResponding] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  const handleVote = (isHelpful: boolean) => {
    if (hasVoted) return;
    onMarkHelpful?.(review.id, isHelpful);
    setHasVoted(true);
  };
  const handleSubmitResponse = () => {
    if (!responseText.trim()) return;
    onRespond?.(review.id, responseText);
    setIsResponding(false);
    setResponseText('');
  };
  const renderStars = (rating: number) => {
    return <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />)}
      </div>;
  };
  const canRespond = showRespondButton && user?.id === review.revieweeId && !review.response;
  return <Card className="p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
            {review.reviewerName.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-gray-900 dark:text-white">
                {review.reviewerName}
              </span>
              {review.verified && <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 fill-current" title="Verified booking" />}
              <Badge variant="outline" className="text-xs">
                {review.reviewerType === 'artist' ? 'Artist' : 'Promoter'}
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              {renderStars(review.rating)}
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {new Date(review.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Ratings */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Professionalism
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {review.categories.professionalism}
            </span>
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Communication
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {review.categories.communication}
            </span>
          </div>
        </div>
        {review.categories.performance && <div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              Performance
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {review.categories.performance}
              </span>
            </div>
          </div>}
        {review.categories.venueQuality && <div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              Venue Quality
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {review.categories.venueQuality}
              </span>
            </div>
          </div>}
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Punctuality
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {review.categories.punctuality}
            </span>
          </div>
        </div>
      </div>

      {/* Review Comment */}
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
        {review.comment}
      </p>

      {/* Response */}
      {review.response && <div className="ml-4 pl-4 border-l-2 border-indigo-200 dark:border-indigo-800 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              Response from {review.revieweeName}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {new Date(review.response.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
          })}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {review.response.text}
          </p>
        </div>}

      {/* Respond Form */}
      {isResponding && <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <textarea value={responseText} onChange={e => setResponseText(e.target.value)} placeholder="Write your response..." className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" rows={3} />
          <div className="flex gap-2 mt-2">
            <Button size="sm" onClick={handleSubmitResponse}>
              Submit Response
            </Button>
            <Button size="sm" variant="ghost" onClick={() => {
          setIsResponding(false);
          setResponseText('');
        }}>
              Cancel
            </Button>
          </div>
        </div>}

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <button onClick={() => handleVote(true)} disabled={hasVoted} className={`flex items-center gap-1.5 text-sm transition-colors ${hasVoted ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed' : 'text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400'}`}>
            <ThumbsUp className="w-4 h-4" />
            <span>Helpful ({review.helpful})</span>
          </button>
          <button onClick={() => handleVote(false)} disabled={hasVoted} className={`flex items-center gap-1.5 text-sm transition-colors ${hasVoted ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed' : 'text-gray-600 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}>
            <ThumbsDown className="w-4 h-4" />
            <span>({review.notHelpful})</span>
          </button>
        </div>

        {canRespond && <Button size="sm" variant="ghost" onClick={() => setIsResponding(true)}>
            <MessageSquare className="w-4 h-4 mr-2" />
            Respond
          </Button>}
      </div>
    </Card>;
}