/**
 * Conversion Funnel Tracking
 *
 * Track user progress through conversion funnels
 */

import { trackEvent } from './analytics';
import { useMemo } from 'react';
export interface FunnelStep {
  name: string;
  order: number;
  required?: boolean;
}
export interface FunnelConfig {
  name: string;
  steps: FunnelStep[];
}

// Predefined funnels
export const FUNNELS = {
  SIGNUP: {
    name: 'signup',
    steps: [{
      name: 'view_signup_page',
      order: 1
    }, {
      name: 'start_signup',
      order: 2
    }, {
      name: 'complete_profile',
      order: 3
    }, {
      name: 'verify_email',
      order: 4
    }, {
      name: 'signup_complete',
      order: 5
    }]
  },
  APPLICATION: {
    name: 'application',
    steps: [{
      name: 'view_opening',
      order: 1
    }, {
      name: 'start_application',
      order: 2
    }, {
      name: 'fill_details',
      order: 3
    }, {
      name: 'upload_materials',
      order: 4
    }, {
      name: 'review_application',
      order: 5
    }, {
      name: 'submit_application',
      order: 6
    }]
  },
  BOOKING: {
    name: 'booking',
    steps: [{
      name: 'view_opening',
      order: 1
    }, {
      name: 'accept_offer',
      order: 2
    }, {
      name: 'sign_contract',
      order: 3
    }, {
      name: 'confirm_details',
      order: 4
    }, {
      name: 'booking_complete',
      order: 5
    }]
  },
  UPGRADE: {
    name: 'upgrade',
    steps: [{
      name: 'view_pricing',
      order: 1
    }, {
      name: 'select_plan',
      order: 2
    }, {
      name: 'enter_payment',
      order: 3
    }, {
      name: 'confirm_purchase',
      order: 4
    }, {
      name: 'upgrade_complete',
      order: 5
    }]
  }
} as const;

/**
 * Track funnel step
 */
export function trackFunnelStep(funnelName: string, stepName: string, properties?: Record<string, any>) {
  trackEvent({
    name: 'funnel_step',
    properties: {
      funnel: funnelName,
      step: stepName,
      ...properties
    }
  });
}

/**
 * Track funnel completion
 */
export function trackFunnelComplete(funnelName: string, properties?: Record<string, any>) {
  trackEvent({
    name: 'funnel_complete',
    properties: {
      funnel: funnelName,
      ...properties
    }
  });
}

/**
 * Track funnel abandonment
 */
export function trackFunnelAbandon(funnelName: string, stepName: string, properties?: Record<string, any>) {
  trackEvent({
    name: 'funnel_abandon',
    properties: {
      funnel: funnelName,
      step: stepName,
      ...properties
    }
  });
}

/**
 * Funnel tracker class
 */
export class FunnelTracker {
  private funnelName: string;
  private currentStep: number = 0;
  private startTime: number = Date.now();
  private stepTimes: Record<string, number> = {};
  constructor(funnelName: string) {
    this.funnelName = funnelName;
  }

  /**
   * Track step entry
   */
  enterStep(stepName: string, properties?: Record<string, any>) {
    this.currentStep++;
    this.stepTimes[stepName] = Date.now();
    trackFunnelStep(this.funnelName, stepName, {
      step_order: this.currentStep,
      time_since_start: Date.now() - this.startTime,
      ...properties
    });
  }

  /**
   * Track step completion
   */
  completeStep(stepName: string, properties?: Record<string, any>) {
    const stepStartTime = this.stepTimes[stepName];
    const timeOnStep = stepStartTime ? Date.now() - stepStartTime : 0;
    trackEvent({
      name: 'funnel_step_complete',
      properties: {
        funnel: this.funnelName,
        step: stepName,
        step_order: this.currentStep,
        time_on_step: timeOnStep,
        ...properties
      }
    });
  }

  /**
   * Track funnel completion
   */
  complete(properties?: Record<string, any>) {
    const totalTime = Date.now() - this.startTime;
    trackFunnelComplete(this.funnelName, {
      total_time: totalTime,
      total_steps: this.currentStep,
      ...properties
    });
  }

  /**
   * Track funnel abandonment
   */
  abandon(stepName: string, reason?: string) {
    const totalTime = Date.now() - this.startTime;
    trackFunnelAbandon(this.funnelName, stepName, {
      total_time: totalTime,
      steps_completed: this.currentStep,
      abandon_reason: reason
    });
  }
}

/**
 * Hook for funnel tracking
 */
export function useFunnelTracking(funnelName: string) {
  const tracker = useMemo(() => new FunnelTracker(funnelName), [funnelName]);
  return {
    enterStep: tracker.enterStep.bind(tracker),
    completeStep: tracker.completeStep.bind(tracker),
    complete: tracker.complete.bind(tracker),
    abandon: tracker.abandon.bind(tracker)
  };
}

/**
 * Calculate funnel metrics
 */
export interface FunnelMetrics {
  totalUsers: number;
  stepMetrics: {
    step: string;
    users: number;
    conversionRate: number;
    dropoffRate: number;
  }[];
  overallConversionRate: number;
}
export function calculateFunnelMetrics(stepData: {
  step: string;
  users: number;
}[]): FunnelMetrics {
  const totalUsers = stepData[0]?.users || 0;
  const finalUsers = stepData[stepData.length - 1]?.users || 0;
  const stepMetrics = stepData.map((current, index) => {
    const previous = index > 0 ? stepData[index - 1] : null;
    const conversionRate = previous ? current.users / previous.users * 100 : 100;
    const dropoffRate = previous ? (previous.users - current.users) / previous.users * 100 : 0;
    return {
      step: current.step,
      users: current.users,
      conversionRate,
      dropoffRate
    };
  });
  return {
    totalUsers,
    stepMetrics,
    overallConversionRate: totalUsers > 0 ? finalUsers / totalUsers * 100 : 0
  };
}