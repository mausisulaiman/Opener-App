import React, { useEffect, useState } from 'react';
import { useAuth } from './useAuth';
export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  link?: string;
}
interface OnboardingState {
  hasSeenWelcome: boolean;
  completedSteps: string[];
  dismissedAt?: string;
}
export function useOnboarding() {
  const {
    user
  } = useAuth();
  const [state, setState] = useState<OnboardingState>(() => {
    if (typeof window !== 'undefined' && user) {
      const saved = localStorage.getItem(`opener_onboarding_${user.id}`);
      if (saved) {
        return JSON.parse(saved);
      }
    }
    return {
      hasSeenWelcome: false,
      completedSteps: []
    };
  });
  useEffect(() => {
    if (user) {
      localStorage.setItem(`opener_onboarding_${user.id}`, JSON.stringify(state));
    }
  }, [state, user]);
  const getStepsForUser = (): OnboardingStep[] => {
    if (!user) return [];
    if (user.type === 'artist') {
      return [{
        id: 'profile',
        title: 'Complete your artist profile',
        description: 'Add band name, bio, genres, and location (visible to promoters)',
        completed: !!user.bandName && !!user.bio && user.bio.length > 50 && !!user.genres && user.genres.length > 0,
        link: '/profile/edit'
      }, {
        id: 'audio',
        title: 'Upload audio samples',
        description: 'Let promoters hear your sound',
        completed: state.completedSteps.includes('audio'),
        link: '/profile/edit'
      }, {
        id: 'social',
        title: 'Connect social links',
        description: 'Add Spotify, Instagram, and other profiles',
        completed: !!user.socialLinks && Object.keys(user.socialLinks).length > 0,
        link: '/profile/edit'
      }, {
        id: 'browse',
        title: 'Browse openings',
        description: 'Check out available opportunities in your area',
        completed: state.completedSteps.includes('browse'),
        link: '/browse'
      }, {
        id: 'apply',
        title: 'Apply to your first opening',
        description: 'Submit an application to start booking shows',
        completed: state.completedSteps.includes('apply'),
        link: '/browse'
      }];
    } else {
      // Promoter steps
      return [{
        id: 'profile',
        title: 'Complete your profile',
        description: 'Add your venue or promotion company details',
        completed: !!user.bio,
        link: '/settings'
      }, {
        id: 'post',
        title: 'Post your first opening',
        description: 'Create an opening slot for local artists',
        completed: state.completedSteps.includes('post'),
        link: '/post'
      }, {
        id: 'browse',
        title: 'Browse artist profiles',
        description: 'Discover talented local artists',
        completed: state.completedSteps.includes('browse'),
        link: '/browse'
      }, {
        id: 'widget',
        title: 'Generate your widget',
        description: 'Embed openings on your website',
        completed: state.completedSteps.includes('widget'),
        link: '/widget/promoter'
      }];
    }
  };
  const steps = getStepsForUser();
  const completedCount = steps.filter(s => s.completed).length;
  const totalCount = steps.length;
  const progress = totalCount > 0 ? completedCount / totalCount * 100 : 0;
  const isComplete = completedCount === totalCount;
  const markStepComplete = (stepId: string) => {
    setState(prev => ({
      ...prev,
      completedSteps: [...new Set([...prev.completedSteps, stepId])]
    }));
  };
  const markWelcomeSeen = () => {
    setState(prev => ({
      ...prev,
      hasSeenWelcome: true
    }));
  };
  const dismissOnboarding = () => {
    setState(prev => ({
      ...prev,
      dismissedAt: new Date().toISOString()
    }));
  };
  const shouldShowOnboarding = !state.dismissedAt && !isComplete;
  return {
    steps,
    completedCount,
    totalCount,
    progress,
    isComplete,
    hasSeenWelcome: state.hasSeenWelcome,
    shouldShowOnboarding,
    markStepComplete,
    markWelcomeSeen,
    dismissOnboarding
  };
}