import React, { useState } from 'react';
import { X, Star, Camera, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { useTrustSystem } from '../hooks/useTrustSystem';
interface VenueReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  venueId: string;
  venueName: string;
  showId: string;
  showDate: Date;
  userId: string;
  userName: string;
  isAttendanceVerified: boolean;
}
export function VenueReviewModal({
  isOpen,
  onClose,
  venueId,
  venueName,
  showId,
  showDate,
  userId,
  userName,
  isAttendanceVerified
}: VenueReviewModalProps) {
  const {
    submitReview
  } = useTrustSystem();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [categories, setCategories] = useState({
    communication: 0,
    payment: 0,
    professionalism: 0,
    venueQuality: 0
  });
  const [reviewText, setReviewText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = async () => {
    if (rating === 0 || reviewText.trim() === '') return;
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    await submitReview({
      venueId,
      venueName,
      reviewerId: userId,
      reviewerName: userName,
      reviewerType: 'artist',
      rating,
      showDate,
      verifiedAttendance: isAttendanceVerified,
      categories,
      review: reviewText
    });
    setIsSubmitting(false);
    setSubmitted(true);
  };
  if (!isOpen) return null;
  if (submitted) {
    return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Review Submitted!
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Thank you for helping build trust in the Opener community.
          </p>
          <Button onClick={onClose} fullWidth>
            Close
          </Button>
        </Card>
      </div>;
  }
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 z-10">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                Review {venueName}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Show on {showDate.toLocaleDateString()}
              </p>
              {isAttendanceVerified && <Badge className="mt-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Verified Attendance
                </Badge>}
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Overall Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Overall Rating
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(star => <button key={star} onClick={() => setRating(star)} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)} className="transition-transform hover:scale-110">
                  <Star className={`w-10 h-10 ${star <= (hoverRating || rating) ? 'text-yellow-500 fill-current' : 'text-gray-300 dark:text-gray-600'}`} />
                </button>)}
            </div>
          </div>

          {/* Category Ratings */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 dark:text-white">
              Rate Specific Aspects
            </h3>

            {Object.entries({
            communication: 'Communication',
            payment: 'Payment & Compensation',
            professionalism: 'Professionalism',
            venueQuality: 'Venue Quality'
          }).map(([key, label]) => <div key={key}>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-gray-700 dark:text-gray-300">
                    {label}
                  </label>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {categories[key as keyof typeof categories]}/5
                  </span>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(star => <button key={star} onClick={() => setCategories(prev => ({
                ...prev,
                [key]: star
              }))} className="flex-1">
                      <Star className={`w-6 h-6 mx-auto ${star <= categories[key as keyof typeof categories] ? 'text-yellow-500 fill-current' : 'text-gray-300 dark:text-gray-600'}`} />
                    </button>)}
                </div>
              </div>)}
          </div>

          {/* Written Review */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Your Review
            </label>
            <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Share details about your experience with this venue..." rows={5} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 text-sm" />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Minimum 50 characters
            </p>
          </div>

          {/* Trust Notice */}
          {!isAttendanceVerified && <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/50 rounded-xl">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Note:</strong> This review won't be marked as "Verified
                Attendance" because we couldn't confirm you attended this show.
                Verified reviews carry more weight in ratings.
              </p>
            </div>}
        </div>

        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} fullWidth>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={rating === 0 || reviewText.length < 50 || isSubmitting} fullWidth className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
              {isSubmitting ? 'Submitting...' : 'Submit Review'}
            </Button>
          </div>
        </div>
      </Card>
    </div>;
}