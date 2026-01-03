export interface SurveyRating {
  category: 'professionalism' | 'communication' | 'performance' | 'punctuality' | 'overall';
  rating: number; // 1-5
}
export interface PostShowSurvey {
  id: string;
  showId: string;
  submittedBy: string;
  submitterType: 'artist' | 'promoter';
  ratings: SurveyRating[];
  feedback: {
    whatWentWell: string;
    improvements: string;
    additionalComments?: string;
  };
  wouldWorkAgain: boolean;
  createdAt: string;
}
export const mockSurveys: PostShowSurvey[] = [{
  id: 'surv1',
  showId: 's1',
  submittedBy: 'u1',
  submitterType: 'artist',
  ratings: [{
    category: 'professionalism',
    rating: 5
  }, {
    category: 'communication',
    rating: 4
  }, {
    category: 'performance',
    rating: 5
  },
  // Venue quality for artist
  {
    category: 'punctuality',
    rating: 5
  }, {
    category: 'overall',
    rating: 5
  }],
  feedback: {
    whatWentWell: 'Great sound engineer, very helpful staff.',
    improvements: 'Load-in was a bit chaotic due to another delivery.',
    additionalComments: 'Would love to play here again!'
  },
  wouldWorkAgain: true,
  createdAt: '2023-11-16T10:00:00Z'
}];
export function getSurveyForShow(showId: string, userId: string): PostShowSurvey | undefined {
  return mockSurveys.find(s => s.showId === showId && s.submittedBy === userId);
}