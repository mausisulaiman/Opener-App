import React, { Suspense, lazy, Component } from 'react';
/**
 * Lazy Route Loading
 *
 * Code-split routes with lazy and Suspense
 */

import { LoadingFallback } from '../components/LoadingFallback';
import { ErrorBoundary } from '../components/ErrorBoundary';
/**
 * Lazy load wrapper with error boundary and loading state
 */
function lazyLoad(importFunc: () => Promise<{
  default: ComponentType<any>;
}>, componentName?: string) {
  const LazyComponent = lazy(importFunc);
  return (props: any) => <ErrorBoundary componentName={componentName}>
      <Suspense fallback={<LoadingFallback />}>
        <LazyComponent {...props} />
      </Suspense>
    </ErrorBoundary>;
}
/**
 * Public Pages (Critical - Load immediately)
 */
export const LandingPage = lazyLoad(() => import('../pages/LandingPage'), 'LandingPage');
export const LoginPage = lazyLoad(() => import('../pages/LoginPage'), 'LoginPage');
export const SignupPage = lazyLoad(() => import('../pages/SignupPage'), 'SignupPage');
/**
 * Main App Pages (High Priority)
 */
export const BrowsePage = lazyLoad(() => import('../pages/BrowsePage'), 'BrowsePage');
export const OpeningDetailPage = lazyLoad(() => import('../pages/OpeningDetailPage'), 'OpeningDetailPage');
export const MessagesPage = lazyLoad(() => import('../pages/MessagesPage'), 'MessagesPage');
export const MessageDetailPage = lazyLoad(() => import('../pages/MessageDetailPage'), 'MessageDetailPage');
/**
 * Dashboard Pages (Medium Priority)
 */
export const ArtistDashboard = lazyLoad(() => import('../pages/ArtistDashboard'), 'ArtistDashboard');
export const PromoterDashboard = lazyLoad(() => import('../pages/PromoterDashboard'), 'PromoterDashboard');
/**
 * Profile Pages (Medium Priority)
 */
export const PublicArtistProfilePage = lazyLoad(() => import('../pages/PublicArtistProfilePage'), 'PublicArtistProfilePage');
export const ProfileEditPage = lazyLoad(() => import('../pages/ProfileEditPage'), 'ProfileEditPage');
/**
 * Settings & Account (Low Priority)
 */
export const SettingsPage = lazyLoad(() => import('../pages/SettingsPage'), 'SettingsPage');
export const SecurityPage = lazyLoad(() => import('../pages/SecurityPage'), 'SecurityPage');
export const NotificationSettingsPage = lazyLoad(() => import('../pages/NotificationSettingsPage'), 'NotificationSettingsPage');
/**
 * Payments & Billing (Low Priority)
 */
export const PaymentsPage = lazyLoad(() => import('../pages/PaymentsPage'), 'PaymentsPage');
export const CheckoutPage = lazyLoad(() => import('../pages/CheckoutPage'), 'CheckoutPage');
export const PricingPage = lazyLoad(() => import('../pages/PricingPage'), 'PricingPage');
/**
 * Admin Pages (Low Priority)
 */
export const AdminDashboardPage = lazyLoad(() => import('../pages/AdminDashboardPage'), 'AdminDashboardPage');
export const AdminLoginPage = lazyLoad(() => import('../pages/AdminLoginPage'), 'AdminLoginPage');
/**
 * Static Pages (Very Low Priority)
 */
export const AboutPage = lazyLoad(() => import('../pages/AboutPage'), 'AboutPage');
export const FAQPage = lazyLoad(() => import('../pages/FAQPage'), 'FAQPage');
export const TermsPage = lazyLoad(() => import('../pages/TermsPage'), 'TermsPage');
export const PrivacyPolicyPage = lazyLoad(() => import('../pages/PrivacyPolicyPage'), 'PrivacyPolicyPage');
/**
 * Feature Pages (Lazy Load on Demand)
 */
export const DisputesPage = lazyLoad(() => import('../pages/DisputesPage'), 'DisputesPage');
export const DisputeDetailPage = lazyLoad(() => import('../pages/DisputeDetailPage'), 'DisputeDetailPage');
export const VerificationPage = lazyLoad(() => import('../pages/VerificationPage'), 'VerificationPage');
export const AchievementsPage = lazyLoad(() => import('../pages/AchievementsPage'), 'AchievementsPage');
export const ReferralProgramPage = lazyLoad(() => import('../pages/ReferralProgramPage'), 'ReferralProgramPage');
/**
 * Preload critical routes
 */
export function preloadCriticalRoutes() {
  // Preload routes likely to be visited next
  const criticalRoutes = [() => import('../pages/BrowsePage'), () => import('../pages/OpeningDetailPage'), () => import('../pages/MessagesPage')];
  // Preload after initial render
  if (typeof window !== 'undefined') {
    window.requestIdleCallback(() => {
      criticalRoutes.forEach(route => route());
    });
  }
}
/**
 * Prefetch route on hover/focus
 */
export function prefetchRoute(importFunc: () => Promise<{
  default: ComponentType<any>;
}>) {
  return () => {
    if (typeof window !== 'undefined') {
      window.requestIdleCallback(() => {
        importFunc();
      });
    }
  };
}