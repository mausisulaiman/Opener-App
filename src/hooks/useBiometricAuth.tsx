import React, { useEffect, useState } from 'react';
export function useBiometricAuth() {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [biometricType, setBiometricType] = useState<'face' | 'fingerprint' | null>(null);
  useEffect(() => {
    // Check if WebAuthn is supported
    if (window.PublicKeyCredential) {
      setIsAvailable(true);
      // Check if previously enabled
      const stored = localStorage.getItem('biometric_enabled');
      if (stored === 'true') {
        setIsEnabled(true);
      }
      // Simple heuristic for type (real implementation would be more complex)
      // iOS usually FaceID, Android/Desktop usually Fingerprint/TouchID
      const isApple = /iPhone|iPad|Macintosh/.test(navigator.userAgent);
      setBiometricType(isApple ? 'face' : 'fingerprint');
    }
  }, []);
  const registerBiometric = async () => {
    try {
      // In a real app, this would call navigator.credentials.create()
      // with a challenge from the server
      await new Promise(resolve => setTimeout(resolve, 1000));
      localStorage.setItem('biometric_enabled', 'true');
      setIsEnabled(true);
      return true;
    } catch (error) {
      console.error('Biometric registration failed', error);
      return false;
    }
  };
  const authenticateBiometric = async () => {
    try {
      // In a real app, this would call navigator.credentials.get()
      await new Promise(resolve => setTimeout(resolve, 800));
      return true;
    } catch (error) {
      console.error('Biometric auth failed', error);
      return false;
    }
  };
  const disableBiometric = () => {
    localStorage.removeItem('biometric_enabled');
    setIsEnabled(false);
  };
  return {
    isAvailable,
    isEnabled,
    biometricType,
    registerBiometric,
    authenticateBiometric,
    disableBiometric
  };
}