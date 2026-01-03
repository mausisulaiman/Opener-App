import React, { useCallback, useEffect } from 'react';
/**
 * Analytics Hook
 *
 * React hook for tracking events and page views
 */

import { useLocation } from 'react-router-dom';
import { trackPageView, trackEvent, trackConversion, trackRevenue, identifyUser } from '../lib/analytics';
/**
 * Hook for automatic page view tracking
 */
export function usePageTracking() {
  const location = useLocation();
  useEffect(() => {
    trackPageView({
      path: location.pathname + location.search,
      title: document.title
    });
  }, [location]);
}
/**
 * Hook for event tracking
 */
export function useEventTracking() {
  const track = useCallback((eventName: string, properties?: Record<string, any>) => {
    trackEvent({
      name: eventName,
      properties
    });
  }, []);
  return {
    track
  };
}
/**
 * Hook for conversion tracking
 */
export function useConversionTracking() {
  const trackConversionEvent = useCallback((conversionName: string, value?: number) => {
    trackConversion(conversionName, value);
  }, []);
  return {
    trackConversion: trackConversionEvent
  };
}
/**
 * Hook for user identification
 */
export function useUserTracking() {
  const identify = useCallback((userId: string, properties?: Record<string, any>) => {
    identifyUser({
      userId,
      ...properties
    });
  }, []);
  return {
    identify
  };
}
/**
 * Hook for tracking specific user actions
 */
export function useActionTracking() {
  const {
    track
  } = useEventTracking();
  const trackClick = useCallback((elementName: string, properties?: Record<string, any>) => {
    track('click', {
      element: elementName,
      ...properties
    });
  }, [track]);
  const trackFormSubmit = useCallback((formName: string, properties?: Record<string, any>) => {
    track('form_submit', {
      form: formName,
      ...properties
    });
  }, [track]);
  const trackSearch = useCallback((query: string, resultsCount?: number) => {
    track('search', {
      query,
      results_count: resultsCount
    });
  }, [track]);
  const trackShare = useCallback((contentType: string, contentId: string, platform?: string) => {
    track('share', {
      content_type: contentType,
      content_id: contentId,
      platform
    });
  }, [track]);
  const trackDownload = useCallback((fileName: string, fileType?: string) => {
    track('download', {
      file_name: fileName,
      file_type: fileType
    });
  }, [track]);
  return {
    trackClick,
    trackFormSubmit,
    trackSearch,
    trackShare,
    trackDownload
  };
}
/**
 * Hook for e-commerce tracking
 */
export function useEcommerceTracking() {
  const {
    track
  } = useEventTracking();
  const trackProductView = useCallback((product: {
    id: string;
    name: string;
    price: number;
    category?: string;
  }) => {
    track('view_item', {
      items: [product]
    });
  }, [track]);
  const trackAddToCart = useCallback((product: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }) => {
    track('add_to_cart', {
      items: [product],
      value: product.price * product.quantity
    });
  }, [track]);
  const trackCheckout = useCallback((items: any[], totalValue: number) => {
    track('begin_checkout', {
      items,
      value: totalValue,
      currency: 'USD'
    });
  }, [track]);
  const trackPurchase = useCallback((transactionId: string, items: any[], totalValue: number, properties?: Record<string, any>) => {
    trackRevenue(totalValue, {
      transaction_id: transactionId,
      items,
      ...properties
    });
  }, []);
  return {
    trackProductView,
    trackAddToCart,
    trackCheckout,
    trackPurchase
  };
}
/**
 * Hook for engagement tracking
 */
export function useEngagementTracking() {
  const {
    track
  } = useEventTracking();
  const trackVideoPlay = useCallback((videoId: string, videoTitle?: string) => {
    track('video_play', {
      video_id: videoId,
      video_title: videoTitle
    });
  }, [track]);
  const trackVideoComplete = useCallback((videoId: string, duration: number) => {
    track('video_complete', {
      video_id: videoId,
      duration
    });
  }, [track]);
  const trackScrollDepth = useCallback((depth: number) => {
    track('scroll_depth', {
      depth
    });
  }, [track]);
  const trackTimeOnPage = useCallback((seconds: number) => {
    track('time_on_page', {
      seconds
    });
  }, [track]);
  return {
    trackVideoPlay,
    trackVideoComplete,
    trackScrollDepth,
    trackTimeOnPage
  };
}