import React, { useState } from 'react';
import { Filter, Star } from 'lucide-react';
import { Review } from '../data/mockReviews';
import { ReviewCard } from './ReviewCard';
import { Button } from './ui/Button';
import { Select } from './ui/Select';
interface ReviewsListProps {
  reviews: Review[];
  onMarkHelpful?: (reviewId: string, isHelpful: boolean) => void;
  onRespond?: (reviewId: string, response: string) => void;
  showRespondButton?: boolean;
}
export function ReviewsList({
  reviews,
  onMarkHelpful,
  onRespond,
  showRespondButton = false
}: ReviewsListProps) {
  const [sortBy, setSortBy] = useState<'recent' | 'highest' | 'lowest' | 'helpful'>('recent');
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  // Filter reviews
  let filteredReviews = [...reviews];
  if (filterRating !== 'all') {
    filteredReviews = filteredReviews.filter(r => r.rating === filterRating);
  }
  // Sort reviews
  const sortedReviews = filteredReviews.sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'highest':
        return b.rating - a.rating;
      case 'lowest':
        return a.rating - b.rating;
      case 'helpful':
        return b.helpful - a.helpful;
      default:
        return 0;
    }
  });
  if (reviews.length === 0) {
    return <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <Star className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No reviews yet
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Reviews will appear here after completed shows
        </p>
      </div>;
  }
  return <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1">
          <Select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)} options={[{
          value: 'recent',
          label: 'Most Recent'
        }, {
          value: 'highest',
          label: 'Highest Rated'
        }, {
          value: 'lowest',
          label: 'Lowest Rated'
        }, {
          value: 'helpful',
          label: 'Most Helpful'
        }]} />
        </div>
        <div className="flex-1">
          <Select value={filterRating} onChange={e => setFilterRating(e.target.value === 'all' ? 'all' : parseInt(e.target.value))} options={[{
          value: 'all',
          label: 'All Ratings'
        }, {
          value: '5',
          label: '5 Stars'
        }, {
          value: '4',
          label: '4 Stars'
        }, {
          value: '3',
          label: '3 Stars'
        }, {
          value: '2',
          label: '2 Stars'
        }, {
          value: '1',
          label: '1 Star'
        }]} />
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Showing {sortedReviews.length} of {reviews.length}{' '}
          {reviews.length === 1 ? 'review' : 'reviews'}
        </p>
      </div>

      {/* Reviews */}
      <div className="space-y-4">
        {sortedReviews.map(review => <ReviewCard key={review.id} review={review} onMarkHelpful={onMarkHelpful} onRespond={onRespond} showRespondButton={showRespondButton} />)}
      </div>
    </div>;
}