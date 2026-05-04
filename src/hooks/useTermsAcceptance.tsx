import React, { useEffect, useState } from 'react';
export interface TermsVersion {
  version: string;
  effectiveDate: Date;
  changes: string[];
  requiresAcceptance: boolean;
}
export interface UserTermsAcceptance {
  userId: string;
  termsVersion: string;
  privacyVersion: string;
  acceptedAt: Date;
  ipAddress: string;
  userAgent: string;
}
export const CURRENT_TERMS_VERSION = '3.0.0';
export const CURRENT_PRIVACY_VERSION = '3.0.0';
export const TERMS_CHANGELOG: TermsVersion[] = [{
  version: '3.0.0',
  effectiveDate: new Date('2024-03-15'),
  requiresAcceptance: true,
  changes: ['Added AI-powered matching and recommendation services', 'Updated data collection for machine learning features', 'Added two-factor authentication requirements', 'Updated payment processing terms for instant payouts', 'Added session musician marketplace terms', 'Updated dispute resolution procedures', 'Added biometric authentication terms', 'Updated notification and communication preferences', 'Added developer API terms and rate limiting', 'Updated data retention and backup policies', 'Added security audit and compliance terms', 'Updated referral program terms', 'Added video tutorial and documentation usage terms']
}, {
  version: '2.0.0',
  effectiveDate: new Date('2024-01-01'),
  requiresAcceptance: true,
  changes: ['Updated payment terms', 'Added subscription tiers', 'Updated cancellation policy']
}];
export const PRIVACY_CHANGELOG: TermsVersion[] = [{
  version: '3.0.0',
  effectiveDate: new Date('2024-03-15'),
  requiresAcceptance: true,
  changes: ['Added AI/ML data processing disclosures', 'Updated location data collection (geolocation features)', 'Added biometric data handling (fingerprint, face ID)', 'Updated third-party integrations (OAuth providers)', 'Added security monitoring and bot detection data', 'Updated notification data collection', 'Added video tutorial viewing analytics', 'Updated payment processing data handling', 'Added session musician profile data', 'Updated messaging and file sharing data', 'Added infrastructure monitoring data', 'Updated GDPR and CCPA compliance sections', 'Added data retention schedules', 'Updated user rights and data access procedures']
}];
export function useTermsAcceptance(userId: string | null) {
  const [needsAcceptance, setNeedsAcceptance] = useState(false);
  const [userAcceptance, setUserAcceptance] = useState<UserTermsAcceptance | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (userId) {
      checkAcceptance(userId);
    } else {
      setLoading(false);
    }
  }, [userId]);
  const checkAcceptance = async (userId: string) => {
    setLoading(true);
    // In production, this would fetch from the database
    const storedAcceptance = localStorage.getItem(`terms_acceptance_${userId}`);
    if (storedAcceptance) {
      const acceptance: UserTermsAcceptance = JSON.parse(storedAcceptance);
      setUserAcceptance(acceptance);
      // Check if user needs to accept new version
      const needsNewAcceptance = acceptance.termsVersion !== CURRENT_TERMS_VERSION || acceptance.privacyVersion !== CURRENT_PRIVACY_VERSION;
      setNeedsAcceptance(needsNewAcceptance);
    } else {
      setNeedsAcceptance(true);
    }
    setLoading(false);
  };
  const acceptTerms = async (termsAccepted: boolean, privacyAccepted: boolean, marketingConsent: boolean = false): Promise<boolean> => {
    if (!userId || !termsAccepted || !privacyAccepted) {
      return false;
    }
    const acceptance: UserTermsAcceptance = {
      userId,
      termsVersion: CURRENT_TERMS_VERSION,
      privacyVersion: CURRENT_PRIVACY_VERSION,
      acceptedAt: new Date(),
      ipAddress: '0.0.0.0',
      userAgent: navigator.userAgent
    };
    // In production, this would save to the database
    localStorage.setItem(`terms_acceptance_${userId}`, JSON.stringify(acceptance));
    // Save marketing consent separately
    if (marketingConsent) {
      localStorage.setItem(`marketing_consent_${userId}`, 'true');
    }
    setUserAcceptance(acceptance);
    setNeedsAcceptance(false);
    return true;
  };
  const getTermsChanges = (): string[] => {
    const latestTerms = TERMS_CHANGELOG[0];
    return latestTerms.changes;
  };
  const getPrivacyChanges = (): string[] => {
    const latestPrivacy = PRIVACY_CHANGELOG[0];
    return latestPrivacy.changes;
  };
  const hasAcceptedVersion = (version: string): boolean => {
    if (!userAcceptance) return false;
    return userAcceptance.termsVersion === version && userAcceptance.privacyVersion === version;
  };
  return {
    needsAcceptance,
    userAcceptance,
    loading,
    acceptTerms,
    getTermsChanges,
    getPrivacyChanges,
    hasAcceptedVersion,
    currentTermsVersion: CURRENT_TERMS_VERSION,
    currentPrivacyVersion: CURRENT_PRIVACY_VERSION
  };
}