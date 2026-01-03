/**
 * Analytics Integration
 *
 * Unified analytics interface for Google Analytics, Mixpanel, and Amplitude
 */

// Type definitions
interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
}
interface UserProperties {
  userId?: string;
  email?: string;
  username?: string;
  role?: string;
  plan?: string;
  [key: string]: any;
}
interface PageViewData {
  path: string;
  title?: string;
  referrer?: string;
}

// Analytics providers
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
    mixpanel?: any;
    amplitude?: any;
  }
}

/**
 * Initialize analytics services
 */
export function initializeAnalytics() {
  const gaId = process.env.REACT_APP_GA_ID;
  const mixpanelToken = process.env.REACT_APP_MIXPANEL_TOKEN;
  const amplitudeKey = process.env.REACT_APP_AMPLITUDE_KEY;

  // Initialize Google Analytics
  if (gaId) {
    initializeGA(gaId);
  }

  // Initialize Mixpanel
  if (mixpanelToken && typeof window.mixpanel !== 'undefined') {
    window.mixpanel.init(mixpanelToken, {
      debug: process.env.NODE_ENV === 'development',
      track_pageview: true,
      persistence: 'localStorage'
    });
  }

  // Initialize Amplitude
  if (amplitudeKey && typeof window.amplitude !== 'undefined') {
    window.amplitude.getInstance().init(amplitudeKey, undefined, {
      includeReferrer: true,
      includeUtm: true,
      saveEvents: true
    });
  }
}

/**
 * Initialize Google Analytics
 */
function initializeGA(measurementId: string) {
  // Load gtag.js
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  // Initialize gtag
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer = window.dataLayer || [];
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false // We'll handle page views manually
  });
}

/**
 * Track page view
 */
export function trackPageView(data: PageViewData) {
  const {
    path,
    title,
    referrer
  } = data;

  // Google Analytics
  if (window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title || document.title,
      page_referrer: referrer || document.referrer
    });
  }

  // Mixpanel
  if (window.mixpanel) {
    window.mixpanel.track('Page View', {
      path,
      title: title || document.title,
      referrer: referrer || document.referrer
    });
  }

  // Amplitude
  if (window.amplitude) {
    window.amplitude.getInstance().logEvent('Page View', {
      path,
      title: title || document.title,
      referrer: referrer || document.referrer
    });
  }
}

/**
 * Track custom event
 */
export function trackEvent(event: AnalyticsEvent) {
  const {
    name,
    properties = {}
  } = event;

  // Google Analytics
  if (window.gtag) {
    window.gtag('event', name, properties);
  }

  // Mixpanel
  if (window.mixpanel) {
    window.mixpanel.track(name, properties);
  }

  // Amplitude
  if (window.amplitude) {
    window.amplitude.getInstance().logEvent(name, properties);
  }

  // Console log in development
  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics] Event:', name, properties);
  }
}

/**
 * Identify user
 */
export function identifyUser(properties: UserProperties) {
  const {
    userId,
    email,
    username,
    ...rest
  } = properties;

  // Google Analytics
  if (window.gtag && userId) {
    window.gtag('config', process.env.REACT_APP_GA_ID, {
      user_id: userId
    });
    window.gtag('set', 'user_properties', rest);
  }

  // Mixpanel
  if (window.mixpanel && userId) {
    window.mixpanel.identify(userId);
    window.mixpanel.people.set({
      $email: email,
      $name: username,
      ...rest
    });
  }

  // Amplitude
  if (window.amplitude && userId) {
    window.amplitude.getInstance().setUserId(userId);
    window.amplitude.getInstance().setUserProperties({
      email,
      username,
      ...rest
    });
  }
}

/**
 * Reset user (on logout)
 */
export function resetUser() {
  // Mixpanel
  if (window.mixpanel) {
    window.mixpanel.reset();
  }

  // Amplitude
  if (window.amplitude) {
    window.amplitude.getInstance().setUserId(null);
    window.amplitude.getInstance().regenerateDeviceId();
  }
}

/**
 * Track conversion
 */
export function trackConversion(conversionName: string, value?: number) {
  trackEvent({
    name: 'conversion',
    properties: {
      conversion_name: conversionName,
      value,
      currency: 'USD'
    }
  });

  // Google Analytics conversion
  if (window.gtag) {
    window.gtag('event', 'conversion', {
      send_to: process.env.REACT_APP_GA_ID,
      value,
      currency: 'USD'
    });
  }
}

/**
 * Track revenue
 */
export function trackRevenue(amount: number, properties?: Record<string, any>) {
  trackEvent({
    name: 'purchase',
    properties: {
      value: amount,
      currency: 'USD',
      ...properties
    }
  });

  // Mixpanel revenue tracking
  if (window.mixpanel) {
    window.mixpanel.people.track_charge(amount, properties);
  }

  // Amplitude revenue tracking
  if (window.amplitude) {
    const revenue = new window.amplitude.Revenue().setPrice(amount).setQuantity(1);
    if (properties?.productId) {
      revenue.setProductId(properties.productId);
    }
    window.amplitude.getInstance().logRevenueV2(revenue);
  }
}

/**
 * Track timing
 */
export function trackTiming(category: string, variable: string, value: number, label?: string) {
  // Google Analytics
  if (window.gtag) {
    window.gtag('event', 'timing_complete', {
      name: variable,
      value: Math.round(value),
      event_category: category,
      event_label: label
    });
  }

  // Track as regular event for other providers
  trackEvent({
    name: 'timing',
    properties: {
      category,
      variable,
      value: Math.round(value),
      label
    }
  });
}

/**
 * Track error
 */
export function trackError(error: Error, context?: Record<string, any>) {
  trackEvent({
    name: 'error',
    properties: {
      error_message: error.message,
      error_stack: error.stack,
      ...context
    }
  });
}

/**
 * Set user property
 */
export function setUserProperty(key: string, value: any) {
  // Google Analytics
  if (window.gtag) {
    window.gtag('set', 'user_properties', {
      [key]: value
    });
  }

  // Mixpanel
  if (window.mixpanel) {
    window.mixpanel.people.set({
      [key]: value
    });
  }

  // Amplitude
  if (window.amplitude) {
    const properties: Record<string, any> = {};
    properties[key] = value;
    window.amplitude.getInstance().setUserProperties(properties);
  }
}

/**
 * Increment user property
 */
export function incrementUserProperty(key: string, value: number = 1) {
  // Mixpanel
  if (window.mixpanel) {
    window.mixpanel.people.increment(key, value);
  }

  // Amplitude
  if (window.amplitude) {
    const identify = new window.amplitude.Identify().add(key, value);
    window.amplitude.getInstance().identify(identify);
  }
}