import React, { useEffect, useState, Suspense, lazy, Component } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { NotificationsProvider } from './hooks/useNotifications';
import { MessagesProvider } from './hooks/useMessages';
import { LanguageProvider } from './hooks/useLanguage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingFallback, RouteLoadingSkeleton } from './components/LoadingFallback';
import { SplashScreen } from './components/SplashScreen';
import { OfflineModeBanner } from './components/OfflineModeBanner';
import { NotificationPermissionPrompt } from './components/NotificationPermissionPrompt';
import { SkipNavigation } from './components/SkipNavigation';
import { TermsAcceptanceGuard } from './components/TermsAcceptanceGuard';
// Eager load critical pages (landing, login, signup)
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
// Lazy load all other pages for better performance
const BrowsePage = lazy(() => import('./pages/BrowsePage').then(m => ({
  default: m.BrowsePage
})));
const OpeningDetailPage = lazy(() => import('./pages/OpeningDetailPage').then(m => ({
  default: m.OpeningDetailPage
})));
const PostOpeningPage = lazy(() => import('./pages/PostOpeningPage').then(m => ({
  default: m.PostOpeningPage
})));
const ArtistDashboard = lazy(() => import('./pages/ArtistDashboard').then(m => ({
  default: m.ArtistDashboard
})));
const PromoterDashboard = lazy(() => import('./pages/PromoterDashboard').then(m => ({
  default: m.PromoterDashboard
})));
const OpeningApplicants = lazy(() => import('./pages/OpeningApplicants').then(m => ({
  default: m.OpeningApplicants
})));
const MessagesPage = lazy(() => import('./pages/MessagesPage').then(m => ({
  default: m.MessagesPage
})));
const MessageDetailPage = lazy(() => import('./pages/MessageDetailPage').then(m => ({
  default: m.MessageDetailPage
})));
const ShowDetailPage = lazy(() => import('./pages/ShowDetailPage').then(m => ({
  default: m.ShowDetailPage
})));
const ApplicantProfilePage = lazy(() => import('./pages/ApplicantProfilePage').then(m => ({
  default: m.ApplicantProfilePage
})));
const WidgetPage = lazy(() => import('./pages/WidgetPage').then(m => ({
  default: m.WidgetPage
})));
const SavedPage = lazy(() => import('./pages/SavedPage').then(m => ({
  default: m.SavedPage
})));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then(m => ({
  default: m.SettingsPage
})));
const ProfileEditPage = lazy(() => import('./pages/ProfileEditPage').then(m => ({
  default: m.ProfileEditPage
})));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage').then(m => ({
  default: m.ForgotPasswordPage
})));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({
  default: m.AboutPage
})));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage').then(m => ({
  default: m.HowItWorksPage
})));
const FAQPage = lazy(() => import('./pages/FAQPage').then(m => ({
  default: m.FAQPage
})));
const PricingPage = lazy(() => import('./pages/PricingPage').then(m => ({
  default: m.PricingPage
})));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then(m => ({
  default: m.PrivacyPolicyPage
})));
const TermsPage = lazy(() => import('./pages/TermsPage').then(m => ({
  default: m.TermsPage
})));
const AdminBotDetectionPage = lazy(() => import('./pages/AdminBotDetectionPage').then(m => ({
  default: m.AdminBotDetectionPage
})));
const VerificationPage = lazy(() => import('./pages/VerificationPage').then(m => ({
  default: m.VerificationPage
})));
const DisputesPage = lazy(() => import('./pages/DisputesPage').then(m => ({
  default: m.DisputesPage
})));
const DisputeDetailPage = lazy(() => import('./pages/DisputeDetailPage').then(m => ({
  default: m.DisputeDetailPage
})));
const PaymentsPage = lazy(() => import('./pages/PaymentsPage').then(m => ({
  default: m.PaymentsPage
})));
const ShowDayPage = lazy(() => import('./pages/ShowDayPage').then(m => ({
  default: m.ShowDayPage
})));
const CommunityPage = lazy(() => import('./pages/CommunityPage').then(m => ({
  default: m.CommunityPage
})));
const SwipePage = lazy(() => import('./pages/SwipePage').then(m => ({
  default: m.SwipePage
})));
const FeaturedListingsPage = lazy(() => import('./pages/FeaturedListingsPage').then(m => ({
  default: m.FeaturedListingsPage
})));
const TransactionFeesPage = lazy(() => import('./pages/TransactionFeesPage').then(m => ({
  default: m.TransactionFeesPage
})));
const FeaturedListingsAdminPage = lazy(() => import('./pages/FeaturedListingsAdminPage').then(m => ({
  default: m.FeaturedListingsAdminPage
})));
const AddOnServicesPage = lazy(() => import('./pages/AddOnServicesPage').then(m => ({
  default: m.AddOnServicesPage
})));
const SessionMusiciansPage = lazy(() => import('./pages/SessionMusiciansPage').then(m => ({
  default: m.SessionMusiciansPage
})));
const EnterprisePromoterPage = lazy(() => import('./pages/EnterprisePromoterPage').then(m => ({
  default: m.EnterprisePromoterPage
})));
const ReferralProgramPage = lazy(() => import('./pages/ReferralProgramPage').then(m => ({
  default: m.ReferralProgramPage
})));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage').then(m => ({
  default: m.AchievementsPage
})));
const PublicArtistProfilePage = lazy(() => import('./pages/PublicArtistProfilePage').then(m => ({
  default: m.PublicArtistProfilePage
})));
const MobileFeaturesPage = lazy(() => import('./pages/MobileFeaturesPage').then(m => ({
  default: m.MobileFeaturesPage
})));
const InsuranceAndLegalPage = lazy(() => import('./pages/InsuranceAndLegalPage').then(m => ({
  default: m.InsuranceAndLegalPage
})));
const MarketInsightsPage = lazy(() => import('./pages/MarketInsightsPage').then(m => ({
  default: m.MarketInsightsPage
})));
const IntegrationsPage = lazy(() => import('./pages/IntegrationsPage').then(m => ({
  default: m.IntegrationsPage
})));
const NotificationCenterPage = lazy(() => import('./pages/NotificationCenterPage').then(m => ({
  default: m.NotificationCenterPage
})));
const NotificationSettingsPage = lazy(() => import('./pages/NotificationSettingsPage').then(m => ({
  default: m.NotificationSettingsPage
})));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage').then(m => ({
  default: m.AdminLoginPage
})));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage').then(m => ({
  default: m.AdminDashboardPage
})));
const MatchingPreferencesPage = lazy(() => import('./pages/MatchingPreferencesPage').then(m => ({
  default: m.MatchingPreferencesPage
})));
const DeveloperPortalPage = lazy(() => import('./pages/DeveloperPortalPage').then(m => ({
  default: m.DeveloperPortalPage
})));
const InfrastructurePage = lazy(() => import('./pages/InfrastructurePage').then(m => ({
  default: m.InfrastructurePage
})));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then(m => ({
  default: m.CheckoutPage
})));
const SecurityPage = lazy(() => import('./pages/SecurityPage').then(m => ({
  default: m.SecurityPage
})));
const DocsPage = lazy(() => import('./pages/DocsPage').then(m => ({
  default: m.DocsPage
})));
// Protected Route Component
function ProtectedRoute({
  children,
  allowedType
}: {
  children: React.ReactNode;
  allowedType?: 'artist' | 'promoter';
}) {
  const {
    user,
    isLoading
  } = useAuth();
  if (isLoading) {
    return <LoadingFallback message="Authenticating..." />;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (allowedType && user.type !== allowedType) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}
// Dashboard Router
function DashboardRouter() {
  const {
    user,
    isLoading
  } = useAuth();
  if (isLoading) {
    return <LoadingFallback message="Loading dashboard..." />;
  }
  if (!user) return <Navigate to="/login" replace />;
  return user.type === 'artist' ? <ArtistDashboard /> : <PromoterDashboard />;
}
function AppRoutes() {
  useTheme();
  return <>
      <OfflineModeBanner />
      <NotificationPermissionPrompt />
      <Suspense fallback={<RouteLoadingSkeleton />}>
        <Routes>
          {/* Public Routes - Eagerly Loaded */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Public Routes - Lazy Loaded */}
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/swipe" element={<SwipePage />} />
          <Route path="/opening/:id" element={<OpeningDetailPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Info Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Community Page */}
          <Route path="/community" element={<CommunityPage />} />

          {/* Admin Pages */}
          <Route path="/admin/bot-detection" element={<ProtectedRoute>
                <AdminBotDetectionPage />
              </ProtectedRoute>} />

          {/* Widget Route (public, no auth required) */}
          <Route path="/widget/:promoterId" element={<WidgetPage />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={<ProtectedRoute>
                <DashboardRouter />
              </ProtectedRoute>} />

          <Route path="/show/:id" element={<ProtectedRoute allowedType="artist">
                <ShowDetailPage />
              </ProtectedRoute>} />

          <Route path="/show/:id/logistics" element={<ProtectedRoute>
                <ShowDayPage />
              </ProtectedRoute>} />

          <Route path="/applicant/:artistId" element={<ProtectedRoute>
                <ApplicantProfilePage />
              </ProtectedRoute>} />

          <Route path="/applicant/:artistId/opening/:openingId" element={<ProtectedRoute allowedType="promoter">
                <ApplicantProfilePage />
              </ProtectedRoute>} />

          <Route path="/messages" element={<ProtectedRoute>
                <MessagesPage />
              </ProtectedRoute>} />

          <Route path="/messages/:threadId" element={<ProtectedRoute>
                <MessageDetailPage />
              </ProtectedRoute>} />

          <Route path="/saved" element={<ProtectedRoute>
                <SavedPage />
              </ProtectedRoute>} />

          <Route path="/settings" element={<ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>} />

          <Route path="/profile/edit" element={<ProtectedRoute allowedType="artist">
                <ProfileEditPage />
              </ProtectedRoute>} />

          <Route path="/post" element={<ProtectedRoute allowedType="promoter">
                <PostOpeningPage />
              </ProtectedRoute>} />

          <Route path="/opening/:id/applicants" element={<ProtectedRoute allowedType="promoter">
                <OpeningApplicants />
              </ProtectedRoute>} />

          {/* Verification Routes */}
          <Route path="/verification" element={<ProtectedRoute>
                <VerificationPage />
              </ProtectedRoute>} />

          {/* Dispute Routes */}
          <Route path="/disputes" element={<ProtectedRoute>
                <DisputesPage />
              </ProtectedRoute>} />

          <Route path="/disputes/:disputeId" element={<ProtectedRoute>
                <DisputeDetailPage />
              </ProtectedRoute>} />

          {/* Payment Routes */}
          <Route path="/payments" element={<ProtectedRoute>
                <PaymentsPage />
              </ProtectedRoute>} />

          <Route path="/featured" element={<ProtectedRoute>
                <FeaturedListingsPage />
              </ProtectedRoute>} />

          <Route path="/featured/admin" element={<ProtectedRoute>
                <FeaturedListingsAdminPage />
              </ProtectedRoute>} />

          <Route path="/services" element={<ProtectedRoute>
                <AddOnServicesPage />
              </ProtectedRoute>} />

          <Route path="/session-musicians" element={<ProtectedRoute>
                <SessionMusiciansPage />
              </ProtectedRoute>} />

          <Route path="/enterprise" element={<EnterprisePromoterPage />} />

          <Route path="/referrals" element={<ProtectedRoute>
                <ReferralProgramPage />
              </ProtectedRoute>} />

          <Route path="/achievements" element={<ProtectedRoute>
                <AchievementsPage />
              </ProtectedRoute>} />

          <Route path="/artist/:username" element={<PublicArtistProfilePage />} />
          <Route path="/mobile" element={<MobileFeaturesPage />} />

          <Route path="/insurance" element={<ProtectedRoute>
                <InsuranceAndLegalPage />
              </ProtectedRoute>} />

          <Route path="/insights" element={<ProtectedRoute>
                <MarketInsightsPage />
              </ProtectedRoute>} />

          <Route path="/integrations" element={<ProtectedRoute>
                <IntegrationsPage />
              </ProtectedRoute>} />

          <Route path="/notifications" element={<ProtectedRoute>
                <NotificationCenterPage />
              </ProtectedRoute>} />

          <Route path="/settings/notifications" element={<ProtectedRoute>
                <NotificationSettingsPage />
              </ProtectedRoute>} />

          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route path="/admin/dashboard" element={<ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>} />

          <Route path="/matching/preferences" element={<ProtectedRoute>
                <MatchingPreferencesPage />
              </ProtectedRoute>} />

          <Route path="/developers" element={<ProtectedRoute>
                <DeveloperPortalPage />
              </ProtectedRoute>} />

          <Route path="/infrastructure" element={<ProtectedRoute>
                <InfrastructurePage />
              </ProtectedRoute>} />

          <Route path="/security" element={<ProtectedRoute>
                <SecurityPage />
              </ProtectedRoute>} />

          <Route path="/docs" element={<DocsPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/transaction-fees" element={<TransactionFeesPage />} />
        </Routes>
      </Suspense>
    </>;
}
function AppContent() {
  const [showSplash, setShowSplash] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  // Only show splash on mobile devices
  if (showSplash && isMobile) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }
  return <AppRoutes />;
}
export function App() {
  return <ErrorBoundary>
      <Router>
        <LanguageProvider>
          <AuthProvider>
            <MessagesProvider>
              <NotificationsProvider>
                <TermsAcceptanceGuard>
                  <SkipNavigation />
                  <AppContent />
                </TermsAcceptanceGuard>
              </NotificationsProvider>
            </MessagesProvider>
          </AuthProvider>
        </LanguageProvider>
      </Router>
    </ErrorBoundary>;
}