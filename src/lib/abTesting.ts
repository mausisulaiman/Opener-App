/**
 * A/B Testing Framework
 *
 * Comprehensive A/B testing with variant assignment and tracking
 */

import { trackEvent } from './analytics';
export interface Experiment {
  id: string;
  name: string;
  variants: Variant[];
  trafficAllocation?: number; // Percentage of users to include (0-100)
  targeting?: (user: any) => boolean; // Optional targeting function
}
export interface Variant {
  id: string;
  name: string;
  weight: number; // Percentage weight (should sum to 100)
  config?: Record<string, any>;
}
export interface ExperimentAssignment {
  experimentId: string;
  variantId: string;
  timestamp: number;
}
const STORAGE_KEY = 'ab_experiments';

/**
 * Get or assign user to experiment variant
 */
export function getVariant(experiment: Experiment, userId?: string): Variant {
  // Check if user already assigned
  const existing = getExistingAssignment(experiment.id);
  if (existing) {
    const variant = experiment.variants.find(v => v.id === existing.variantId);
    if (variant) return variant;
  }

  // Check traffic allocation
  if (experiment.trafficAllocation) {
    const random = Math.random() * 100;
    if (random > experiment.trafficAllocation) {
      // User not in experiment, return control
      return experiment.variants[0];
    }
  }

  // Assign variant based on weights
  const variant = assignVariant(experiment.variants, userId);

  // Save assignment
  saveAssignment({
    experimentId: experiment.id,
    variantId: variant.id,
    timestamp: Date.now()
  });

  // Track assignment
  trackExperimentView(experiment.id, variant.id);
  return variant;
}

/**
 * Assign variant based on weights
 */
function assignVariant(variants: Variant[], userId?: string): Variant {
  // Use userId for consistent assignment if provided
  const random = userId ? hashString(userId) % 100 : Math.random() * 100;
  let cumulative = 0;
  for (const variant of variants) {
    cumulative += variant.weight;
    if (random < cumulative) {
      return variant;
    }
  }

  // Fallback to first variant
  return variants[0];
}

/**
 * Hash string to number (for consistent assignment)
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

/**
 * Get existing assignment
 */
function getExistingAssignment(experimentId: string): ExperimentAssignment | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const assignments: ExperimentAssignment[] = JSON.parse(stored);
    return assignments.find(a => a.experimentId === experimentId) || null;
  } catch {
    return null;
  }
}

/**
 * Save assignment
 */
function saveAssignment(assignment: ExperimentAssignment) {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const assignments: ExperimentAssignment[] = stored ? JSON.parse(stored) : [];

    // Remove existing assignment for this experiment
    const filtered = assignments.filter(a => a.experimentId !== assignment.experimentId);

    // Add new assignment
    filtered.push(assignment);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to save experiment assignment:', error);
  }
}

/**
 * Track experiment view
 */
export function trackExperimentView(experimentId: string, variantId: string) {
  trackEvent({
    name: 'experiment_view',
    properties: {
      experiment_id: experimentId,
      variant_id: variantId
    }
  });
}

/**
 * Track experiment conversion
 */
export function trackExperimentConversion(experimentId: string, variantId: string, conversionType: string, value?: number) {
  trackEvent({
    name: 'experiment_conversion',
    properties: {
      experiment_id: experimentId,
      variant_id: variantId,
      conversion_type: conversionType,
      value
    }
  });
}

/**
 * Clear all experiment assignments
 */
export function clearExperiments() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Get all active assignments
 */
export function getActiveExperiments(): ExperimentAssignment[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

/**
 * React hook for A/B testing
 */
export function useExperiment(experiment: Experiment, userId?: string) {
  const variant = getVariant(experiment, userId);
  const trackConversion = (conversionType: string, value?: number) => {
    trackExperimentConversion(experiment.id, variant.id, conversionType, value);
  };
  return {
    variant,
    variantId: variant.id,
    config: variant.config,
    trackConversion
  };
}

/**
 * Example experiments
 */
export const EXPERIMENTS = {
  PRICING_PAGE: {
    id: 'pricing_page_v1',
    name: 'Pricing Page Layout',
    variants: [{
      id: 'control',
      name: 'Control',
      weight: 50
    }, {
      id: 'variant_a',
      name: 'Simplified Layout',
      weight: 50
    }]
  },
  CTA_BUTTON: {
    id: 'cta_button_v1',
    name: 'CTA Button Text',
    variants: [{
      id: 'control',
      name: 'Get Started',
      weight: 33
    }, {
      id: 'variant_a',
      name: 'Start Free Trial',
      weight: 33
    }, {
      id: 'variant_b',
      name: 'Try It Free',
      weight: 34
    }]
  },
  ONBOARDING_FLOW: {
    id: 'onboarding_v1',
    name: 'Onboarding Flow',
    variants: [{
      id: 'control',
      name: 'Standard Flow',
      weight: 50
    }, {
      id: 'variant_a',
      name: 'Guided Tour',
      weight: 50
    }]
  }
} as const;

/**
 * Feature flag system (built on A/B testing)
 */
export interface FeatureFlag {
  id: string;
  enabled: boolean;
  rolloutPercentage?: number;
  targeting?: (user: any) => boolean;
}
export function isFeatureEnabled(flag: FeatureFlag, userId?: string): boolean {
  if (!flag.enabled) return false;

  // Check rollout percentage
  if (flag.rolloutPercentage !== undefined) {
    const random = userId ? hashString(userId) % 100 : Math.random() * 100;
    if (random >= flag.rolloutPercentage) return false;
  }
  return true;
}

/**
 * Multivariate testing
 */
export interface MultivariateTest {
  id: string;
  name: string;
  factors: {
    name: string;
    variants: string[];
  }[];
}
export function getMultivariateVariant(test: MultivariateTest, userId?: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const factor of test.factors) {
    const random = userId ? hashString(userId + factor.name) % factor.variants.length : Math.floor(Math.random() * factor.variants.length);
    result[factor.name] = factor.variants[random];
  }
  return result;
}