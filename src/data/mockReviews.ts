export interface Review {
  id: string;
  showId: string;
  reviewerId: string;
  reviewerName: string;
  reviewerType: 'artist' | 'promoter';
  revieweeId: string;
  revieweeName: string;
  revieweeType: 'artist' | 'promoter';
  rating: number; // 1-5
  categories: {
    professionalism: number;
    communication: number;
    performance?: number; // For artist reviews
    venueQuality?: number; // For promoter reviews
    punctuality: number;
  };
  comment: string;
  createdAt: string;
  helpful: number;
  notHelpful: number;
  response?: {
    text: string;
    createdAt: string;
  };
  verified: boolean; // Verified booking
}
export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingBreakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  categoryAverages: {
    professionalism: number;
    communication: number;
    performance?: number;
    venueQuality?: number;
    punctuality: number;
  };
  responseRate: number; // Percentage of reviews with responses
  responseTime: string; // Average response time
}
export const mockReviews: Review[] = [{
  id: 'r1',
  showId: 's1',
  reviewerId: 'u3',
  reviewerName: 'Red River Productions',
  reviewerType: 'promoter',
  revieweeId: 'u1',
  revieweeName: 'Arctic Monkeys Cover Band',
  revieweeType: 'artist',
  rating: 5,
  categories: {
    professionalism: 5,
    communication: 5,
    performance: 5,
    punctuality: 5
  },
  comment: 'Absolutely stellar performance! The band showed up early, was professional during soundcheck, and delivered an incredible set that had the crowd singing along. Their energy was infectious and they were a perfect fit for opening for Neon Trees. Would book again in a heartbeat!',
  createdAt: '2023-11-16T10:30:00Z',
  helpful: 12,
  notHelpful: 0,
  response: {
    text: 'Thank you so much! It was an honor to play at The Velvet Lounge. Your team made us feel welcome and the sound was incredible. Looking forward to working together again!',
    createdAt: '2023-11-16T14:20:00Z'
  },
  verified: true
}, {
  id: 'r2',
  showId: 's1',
  reviewerId: 'u1',
  reviewerName: 'Arctic Monkeys Cover Band',
  reviewerType: 'artist',
  revieweeId: 'u3',
  revieweeName: 'Red River Productions',
  revieweeType: 'promoter',
  rating: 5,
  categories: {
    professionalism: 5,
    communication: 5,
    venueQuality: 5,
    punctuality: 5
  },
  comment: 'Red River Productions runs a tight ship! Load-in was smooth, the sound engineer was fantastic, and they paid us immediately after the show. The venue was packed and the crowd was amazing. This is how all shows should be run.',
  createdAt: '2023-11-16T11:15:00Z',
  helpful: 8,
  notHelpful: 0,
  verified: true
}, {
  id: 'r3',
  showId: 's2',
  reviewerId: 'u2',
  reviewerName: 'Sarah Jenkins',
  reviewerType: 'promoter',
  revieweeId: 'u1',
  revieweeName: 'Arctic Monkeys Cover Band',
  revieweeType: 'artist',
  rating: 4,
  categories: {
    professionalism: 5,
    communication: 4,
    performance: 4,
    punctuality: 4
  },
  comment: 'Great band with solid stage presence. They were about 15 minutes late to load-in due to traffic, but communicated well and made up the time. Performance was tight and professional. Minor sound issues during first song but they handled it like pros. Would recommend!',
  createdAt: '2023-12-02T09:00:00Z',
  helpful: 5,
  notHelpful: 1,
  response: {
    text: "Thanks for the feedback! We apologize for the delay - DC traffic caught us off guard. We'll build in more buffer time for future shows. Appreciate your understanding and professionalism!",
    createdAt: '2023-12-02T15:30:00Z'
  },
  verified: true
}, {
  id: 'r4',
  showId: 's4',
  reviewerId: 'u2',
  reviewerName: 'Sarah Jenkins',
  reviewerType: 'promoter',
  revieweeId: 'u4',
  revieweeName: 'The Pistols Tribute',
  revieweeType: 'artist',
  rating: 5,
  categories: {
    professionalism: 5,
    communication: 5,
    performance: 5,
    punctuality: 5
  },
  comment: "Raw energy and punk authenticity! Johnny and the band brought incredible intensity while still respecting the venue's acoustic nature. They were early, prepared, and their set was perfectly timed. The crowd loved them. Highly recommend for any punk/rock show.",
  createdAt: '2023-11-21T10:45:00Z',
  helpful: 7,
  notHelpful: 0,
  verified: true
}, {
  id: 'r5',
  showId: 's4',
  reviewerId: 'u4',
  reviewerName: 'The Pistols Tribute',
  reviewerType: 'artist',
  revieweeId: 'u2',
  revieweeName: 'Sarah Jenkins',
  revieweeType: 'promoter',
  rating: 5,
  categories: {
    professionalism: 5,
    communication: 5,
    venueQuality: 5,
    punctuality: 5
  },
  comment: 'Basement East is a gem and Sarah runs it perfectly. Clear communication before the show, professional staff, and the sound was dialed in. The door split was fair and transparent. This is the kind of venue and promoter that makes the indie scene thrive.',
  createdAt: '2023-11-21T11:30:00Z',
  helpful: 6,
  notHelpful: 0,
  verified: true
}];

// Calculate review stats for a user
export function calculateReviewStats(userId: string, userType: 'artist' | 'promoter'): ReviewStats {
  const userReviews = mockReviews.filter(r => r.revieweeId === userId && r.revieweeType === userType);
  if (userReviews.length === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
      ratingBreakdown: {
        5: 0,
        4: 0,
        3: 0,
        2: 0,
        1: 0
      },
      categoryAverages: {
        professionalism: 0,
        communication: 0,
        punctuality: 0
      },
      responseRate: 0,
      responseTime: 'N/A'
    };
  }
  const totalRating = userReviews.reduce((sum, r) => sum + r.rating, 0);
  const averageRating = totalRating / userReviews.length;
  const ratingBreakdown = {
    5: userReviews.filter(r => r.rating === 5).length,
    4: userReviews.filter(r => r.rating === 4).length,
    3: userReviews.filter(r => r.rating === 3).length,
    2: userReviews.filter(r => r.rating === 2).length,
    1: userReviews.filter(r => r.rating === 1).length
  };
  const categoryAverages = {
    professionalism: userReviews.reduce((sum, r) => sum + r.categories.professionalism, 0) / userReviews.length,
    communication: userReviews.reduce((sum, r) => sum + r.categories.communication, 0) / userReviews.length,
    performance: userType === 'artist' ? userReviews.reduce((sum, r) => sum + (r.categories.performance || 0), 0) / userReviews.length : undefined,
    venueQuality: userType === 'promoter' ? userReviews.reduce((sum, r) => sum + (r.categories.venueQuality || 0), 0) / userReviews.length : undefined,
    punctuality: userReviews.reduce((sum, r) => sum + r.categories.punctuality, 0) / userReviews.length
  };
  const reviewsWithResponses = userReviews.filter(r => r.response).length;
  const responseRate = reviewsWithResponses / userReviews.length * 100;
  return {
    averageRating: Math.round(averageRating * 10) / 10,
    totalReviews: userReviews.length,
    ratingBreakdown,
    categoryAverages,
    responseRate: Math.round(responseRate),
    responseTime: '< 24 hours' // Mock value
  };
}