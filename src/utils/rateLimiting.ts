/**
 * Rate Limiting Utilities
 *
 * Client-side rate limiting and UI feedback for API requests
 */

interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
  identifier: string;
}
interface RateLimitState {
  requests: number[];
  blocked: boolean;
  resetAt: number | null;
}
const rateLimitStore = new Map<string, RateLimitState>();

/**
 * Check if a request is rate limited
 */
export function isRateLimited(config: RateLimitConfig): {
  limited: boolean;
  remaining: number;
  resetAt: number | null;
  retryAfter: number | null;
} {
  const now = Date.now();
  const key = config.identifier;
  let state = rateLimitStore.get(key);
  if (!state) {
    state = {
      requests: [],
      blocked: false,
      resetAt: null
    };
    rateLimitStore.set(key, state);
  }

  // Remove expired requests from window
  state.requests = state.requests.filter(timestamp => now - timestamp < config.windowMs);

  // Check if currently blocked
  if (state.blocked && state.resetAt && now < state.resetAt) {
    return {
      limited: true,
      remaining: 0,
      resetAt: state.resetAt,
      retryAfter: Math.ceil((state.resetAt - now) / 1000)
    };
  }

  // Check if limit exceeded
  if (state.requests.length >= config.maxRequests) {
    const oldestRequest = Math.min(...state.requests);
    const resetAt = oldestRequest + config.windowMs;
    state.blocked = true;
    state.resetAt = resetAt;
    return {
      limited: true,
      remaining: 0,
      resetAt,
      retryAfter: Math.ceil((resetAt - now) / 1000)
    };
  }

  // Not limited
  state.blocked = false;
  state.resetAt = null;
  return {
    limited: false,
    remaining: config.maxRequests - state.requests.length,
    resetAt: null,
    retryAfter: null
  };
}

/**
 * Record a request for rate limiting
 */
export function recordRequest(identifier: string): void {
  const state = rateLimitStore.get(identifier);
  if (state) {
    state.requests.push(Date.now());
  } else {
    rateLimitStore.set(identifier, {
      requests: [Date.now()],
      blocked: false,
      resetAt: null
    });
  }
}

/**
 * Reset rate limit for an identifier
 */
export function resetRateLimit(identifier: string): void {
  rateLimitStore.delete(identifier);
}

/**
 * Get rate limit status for display
 */
export function getRateLimitStatus(config: RateLimitConfig): {
  percentage: number;
  remaining: number;
  total: number;
  status: 'safe' | 'warning' | 'danger' | 'blocked';
} {
  const {
    limited,
    remaining
  } = isRateLimited(config);
  const percentage = remaining / config.maxRequests * 100;
  let status: 'safe' | 'warning' | 'danger' | 'blocked' = 'safe';
  if (limited) {
    status = 'blocked';
  } else if (percentage <= 20) {
    status = 'danger';
  } else if (percentage <= 50) {
    status = 'warning';
  }
  return {
    percentage,
    remaining,
    total: config.maxRequests,
    status
  };
}

/**
 * Format retry after time for display
 */
export function formatRetryAfter(seconds: number): string {
  if (seconds < 60) {
    return `${seconds} second${seconds !== 1 ? 's' : ''}`;
  }
  const minutes = Math.ceil(seconds / 60);
  return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
}

/**
 * Common rate limit configurations
 */
export const RATE_LIMITS = {
  // Login attempts: 5 per 15 minutes
  LOGIN: {
    maxRequests: 5,
    windowMs: 15 * 60 * 1000
  },
  // API requests: 100 per minute
  API: {
    maxRequests: 100,
    windowMs: 60 * 1000
  },
  // Message sending: 10 per minute
  MESSAGES: {
    maxRequests: 10,
    windowMs: 60 * 1000
  },
  // Application submissions: 20 per hour
  APPLICATIONS: {
    maxRequests: 20,
    windowMs: 60 * 60 * 1000
  },
  // Search queries: 30 per minute
  SEARCH: {
    maxRequests: 30,
    windowMs: 60 * 1000
  }
};