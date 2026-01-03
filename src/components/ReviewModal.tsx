import React, { useState } from 'react';
import { X, Star } from 'lucide-react';
import { Button } from './ui/Button';
import { Show } from '../data/mockShows';
interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  show: Show;
  revieweeId: string;
  revieweeName: string;
  revieweeType: 'artist' | 'promoter';
  onSubmit: (reviewData: {
    rating: number;
    categories: {
      professionalism: number;
      communication: number;
      performance?: number;
      venueQuality?: number;
      punctuality: number;
    };
    comment: string;
  }) => void;
}
export function ReviewModal({
  isOpen,
  onClose,
  show,
  revieweeId,
  revieweeName,
  revieweeType,
  onSubmit
}: ReviewModalProps) {
  const [overallRating, setOverallRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [categories, setCategories] = useState({
    professionalism: 0,
    communication: 0,
    performance: revieweeType === 'artist' ? 0 : undefined,
    venueQuality: revieweeType === 'promoter' ? 0 : undefined,
    punctuality: 0
  });
  const [comment, setComment] = useState('');
  if (!isOpen) return null;
  const handleSubmit = () => {
    if (overallRating === 0 || !comment.trim()) {
      alert('Please provide a rating and comment');
      return;
    }
    // Check if all category ratings are filled
    const allCategoriesFilled = Object.entries(categories).every(([key, value]) => value !== undefined && value > 0);
    if (!allCategoriesFilled) {
      alert('Please rate all categories');
      return;
    }
    onSubmit({
      rating: overallRating,
      categories: categories as Required<typeof categories>,
      comment
    });
    // Reset form
    setOverallRating(0);
    setCategories({
      professionalism: 0,
      communication: 0,
      performance: revieweeType === 'artist' ? 0 : undefined,
      venueQuality: revieweeType === 'promoter' ? 0 : undefined,
      punctuality: 0
    });
    setComment('');
    onClose();
  };
  const renderStarRating = (value: number, onChange: (rating: number) => void, label: string) => {
    const [hover, setHover] = useState(0);
    return <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map(rating => <button key={rating} type="button" onClick={() => onChange(rating)} onMouseEnter={() => setHover(rating)} onMouseLeave={() => setHover(0)} className="focus:outline-none transition-transform hover:scale-110">
              <Star className={`w-8 h-8 ${rating <= (hover || value) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
            </button>)}
          <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
            {value > 0 ? `${value}/5` : 'Not rated'}
          </span>
        </div>
      </div>;
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Review {revieweeName}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {show.venue} • {new Date(show.date).toLocaleDateString()}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Overall Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Overall Rating
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map(rating => <button key={rating} type="button" onClick={() => setOverallRating(rating)} onMouseEnter={() => setHoverRating(rating)} onMouseLeave={() => setHoverRating(0)} className="focus:outline-none transition-transform hover:scale-110">
                  <Star className={`w-10 h-10 ${rating <= (hoverRating || overallRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
                </button>)}
              {overallRating > 0 && <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
                  {overallRating}/5
                </span>}
            </div>
          </div>

          {/* Category Ratings */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Category Ratings
            </h3>
            <div className="space-y-4">
              {renderStarRating(categories.professionalism, rating => setCategories({
              ...categories,
              professionalism: rating
            }), 'Professionalism')}
              {renderStarRating(categories.communication, rating => setCategories({
              ...categories,
              communication: rating
            }), 'Communication')}
              {revieweeType === 'artist' && renderStarRating(categories.performance || 0, rating => setCategories({
              ...categories,
              performance: rating
            }), 'Performance Quality')}
              {revieweeType === 'promoter' && renderStarRating(categories.venueQuality || 0, rating => setCategories({
              ...categories,
              venueQuality: rating
            }), 'Venue Quality')}
              {renderStarRating(categories.punctuality, rating => setCategories({
              ...categories,
              punctuality: rating
            }), 'Punctuality')}
            </div>
          </div>

          {/* Comment */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Your Review
            </label>
            <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Share your experience working with this artist/promoter..." className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" rows={6} />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Minimum 50 characters. Be specific and constructive.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex gap-3">
          <Button variant="ghost" onClick={onClose} fullWidth>
            Cancel
          </Button>
          <Button onClick={handleSubmit} fullWidth>
            Submit Review
          </Button>
        </div>
      </div>
    </div>;
}