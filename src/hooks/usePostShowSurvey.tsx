import React, { useCallback, useState } from 'react';
import { mockSurveys, PostShowSurvey, SurveyRating } from '../data/mockPostShowSurveys';
export function usePostShowSurvey() {
  const [surveys, setSurveys] = useState<PostShowSurvey[]>(mockSurveys);
  const getSurvey = useCallback((showId: string, userId: string) => {
    return surveys.find(s => s.showId === showId && s.submittedBy === userId);
  }, [surveys]);
  const submitSurvey = useCallback((showId: string, userId: string, userType: 'artist' | 'promoter', ratings: SurveyRating[], feedback: {
    whatWentWell: string;
    improvements: string;
    additionalComments?: string;
  }, wouldWorkAgain: boolean) => {
    const newSurvey: PostShowSurvey = {
      id: `surv${Date.now()}`,
      showId,
      submittedBy: userId,
      submitterType: userType,
      ratings,
      feedback,
      wouldWorkAgain,
      createdAt: new Date().toISOString()
    };
    setSurveys(prev => [...prev, newSurvey]);
    return newSurvey;
  }, []);
  return {
    getSurvey,
    submitSurvey
  };
}