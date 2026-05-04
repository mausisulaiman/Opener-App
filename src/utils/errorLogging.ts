/**
 * Error Logging & Monitoring Integration
 *
 * Integrates with Sentry and LogRocket for comprehensive error tracking
 */

import * as Sentry from '@sentry/react';

// LogRocket types (install with: npm install logrocket)
declare const LogRocket: any;
interface ErrorContext {
  userId?: string;
  userEmail?: string;
  component?: string;
  action?: string;
  metadata?: Record<string, any>;
}
interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
}

/**
 * Initialize error logging services
 */
export function initializeErrorLogging() {
  const environment = process.env.NODE_ENV;
  const sentryDSN = process.env.REACT_APP_SENTRY_DSN;
  const logRocketAppId = process.env.REACT_APP_LOGROCKET_APP_ID;

  // Initialize Sentry
  if (sentryDSN) {
    Sentry.init({
      dsn: sentryDSN,
      environment,
      integrations: [new Sentry.BrowserTracing(), new Sentry.Replay({
        maskAllText: true,
        blockAllMedia: true
      })],
      // Performance Monitoring
      tracesSampleRate: environment === 'production' ? 0.1 : 1.0,
      // Session Replay
      replaysSessionSampleRate: 0.1,
      replaysOnErrorSampleRate: 1.0,
      // Release tracking
      release: process.env.REACT_APP_VERSION,
      // Filter out known errors
      beforeSend(event, hint) {
        // Filter out network errors
        if (event.exception?.values?.[0]?.type === 'NetworkError') {
          return null;
        }

        // Filter out extension errors
        if (event.exception?.values?.[0]?.value?.includes('extension://')) {
          return null;
        }
        return event;
      },
      // Ignore specific errors
      ignoreErrors: ['ResizeObserver loop limit exceeded', 'Non-Error promise rejection captured', 'Network request failed']
    });
  }

  // Initialize LogRocket
  if (logRocketAppId && typeof LogRocket !== 'undefined') {
    LogRocket.init(logRocketAppId, {
      console: {
        shouldAggregateConsoleErrors: true
      },
      network: {
        requestSanitizer: (request: any) => {
          // Sanitize sensitive data from requests
          if (request.headers?.Authorization) {
            request.headers.Authorization = '[REDACTED]';
          }
          return request;
        },
        responseSanitizer: (response: any) => {
          // Sanitize sensitive data from responses
          if (response.body?.token) {
            response.body.token = '[REDACTED]';
          }
          return response;
        }
      }
    });

    // Connect LogRocket to Sentry
    LogRocket.getSessionURL((sessionURL: string) => {
      Sentry.configureScope(scope => {
        scope.setExtra('sessionURL', sessionURL);
      });
    });
  }
}

/**
 * Set user context for error tracking
 */
export function setUserContext(user: {
  id: string;
  email?: string;
  username?: string;
  role?: string;
}) {
  // Sentry user context
  Sentry.setUser({
    id: user.id,
    email: user.email,
    username: user.username
  });

  // LogRocket user identification
  if (typeof LogRocket !== 'undefined') {
    LogRocket.identify(user.id, {
      email: user.email,
      username: user.username,
      role: user.role
    });
  }
}

/**
 * Clear user context (on logout)
 */
export function clearUserContext() {
  Sentry.setUser(null);
}

/**
 * Log an error
 */
export function logError(error: Error, context?: ErrorContext) {
  console.error('Error:', error, context);

  // Add context to Sentry
  if (context) {
    Sentry.setContext('error_context', context);
  }

  // Capture in Sentry
  Sentry.captureException(error);

  // Log to LogRocket
  if (typeof LogRocket !== 'undefined') {
    LogRocket.captureException(error, {
      tags: {
        component: context?.component,
        action: context?.action
      },
      extra: context?.metadata
    });
  }
}

/**
 * Log a warning
 */
export function logWarning(message: string, context?: ErrorContext) {
  console.warn('Warning:', message, context);
  Sentry.captureMessage(message, {
    level: 'warning',
    contexts: {
      warning_context: context
    }
  });
}

/**
 * Log an info message
 */
export function logInfo(message: string, context?: Record<string, any>) {
  console.info('Info:', message, context);
  Sentry.captureMessage(message, {
    level: 'info',
    contexts: {
      info_context: context
    }
  });
}

/**
 * Add breadcrumb for debugging
 */
export function addBreadcrumb(message: string, category: string, data?: Record<string, any>) {
  Sentry.addBreadcrumb({
    message,
    category,
    data,
    level: 'info'
  });
  if (typeof LogRocket !== 'undefined') {
    LogRocket.track(category, {
      message,
      ...data
    });
  }
}

/**
 * Track custom event
 */
export function trackEvent(eventName: string, properties?: Record<string, any>) {
  addBreadcrumb(eventName, 'user_action', properties);
  if (typeof LogRocket !== 'undefined') {
    LogRocket.track(eventName, properties);
  }
}

/**
 * Log performance metric
 */
export function logPerformanceMetric(metric: PerformanceMetric) {
  Sentry.setMeasurement(metric.name, metric.value, 'millisecond');
  if (typeof LogRocket !== 'undefined') {
    LogRocket.track('performance_metric', {
      name: metric.name,
      value: metric.value,
      rating: metric.rating
    });
  }
}

/**
 * Start a performance transaction
 */
export function startTransaction(name: string, op: string) {
  return Sentry.startTransaction({
    name,
    op
  });
}

/**
 * Wrap async function with error handling
 */
export function withErrorHandling<T extends (...args: any[]) => Promise<any>>(fn: T, context?: ErrorContext): T {
  return (async (...args: Parameters<T>) => {
    try {
      return await fn(...args);
    } catch (error) {
      logError(error as Error, context);
      throw error;
    }
  }) as T;
}

/**
 * Network error handler
 */
export function handleNetworkError(error: any, context?: ErrorContext) {
  if (error.name === 'NetworkError' || error.message?.includes('fetch')) {
    logWarning('Network error occurred', {
      ...context,
      errorMessage: error.message
    });
    return;
  }
  logError(error, context);
}

/**
 * API error handler
 */
export function handleAPIError(error: any, endpoint: string, method: string) {
  const context: ErrorContext = {
    component: 'API',
    action: `${method} ${endpoint}`,
    metadata: {
      status: error.status,
      statusText: error.statusText
    }
  };
  if (error.status >= 500) {
    logError(error, context);
  } else if (error.status >= 400) {
    logWarning(`API error: ${error.status}`, context);
  }
}

/**
 * Console error override for catching unhandled errors
 */
export function setupConsoleErrorTracking() {
  const originalError = console.error;
  console.error = (...args: any[]) => {
    originalError(...args);

    // Log to Sentry if it's an Error object
    if (args[0] instanceof Error) {
      logError(args[0]);
    }
  };
}