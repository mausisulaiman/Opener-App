import React, { useState } from 'react';
import { ScanFace, Fingerprint } from 'lucide-react';
import { useBiometricAuth } from '../hooks/useBiometricAuth';
import { Button } from './ui/Button';
interface BiometricLoginButtonProps {
  onSuccess: () => void;
}
export function BiometricLoginButton({
  onSuccess
}: BiometricLoginButtonProps) {
  const {
    isAvailable,
    isEnabled,
    biometricType,
    authenticateBiometric,
    registerBiometric
  } = useBiometricAuth();
  const [isLoading, setIsLoading] = useState(false);
  if (!isAvailable) return null;
  const handleLogin = async () => {
    setIsLoading(true);
    // If enabled, try to authenticate
    if (isEnabled) {
      const success = await authenticateBiometric();
      if (success) {
        onSuccess();
      }
    } else {
      // If not enabled but available, try to register first
      const registered = await registerBiometric();
      if (registered) {
        onSuccess();
      }
    }
    setIsLoading(false);
  };
  const Icon = biometricType === 'face' ? ScanFace : Fingerprint;
  const label = biometricType === 'face' ? 'Face ID' : 'Touch ID';
  return <Button variant="outline" fullWidth size="lg" onClick={handleLogin} disabled={isLoading} className="mb-4 flex items-center justify-center gap-2 border-2">
      <Icon className="w-5 h-5" />
      {isLoading ? 'Verifying...' : `Log in with ${label}`}
    </Button>;
}