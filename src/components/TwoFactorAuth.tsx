import React, { useEffect, useState, useRef, Component } from 'react';
import { Shield, Smartphone, Key, CheckCircle, AlertCircle, Copy, Check } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card } from './ui/Card';
import QRCode from 'qrcode';
interface TwoFactorSetupProps {
  onComplete: (secret: string, backupCodes: string[]) => void;
  onCancel: () => void;
}
export function TwoFactorSetup({
  onComplete,
  onCancel
}: TwoFactorSetupProps) {
  const [step, setStep] = useState<'intro' | 'qr' | 'verify' | 'backup'>('intro');
  const [secret, setSecret] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [copiedSecret, setCopiedSecret] = useState(false);
  const [copiedCodes, setCopiedCodes] = useState(false);
  useEffect(() => {
    if (step === 'qr') {
      generateSecret();
    }
  }, [step]);
  const generateSecret = async () => {
    // Generate a random secret (in production, this would come from the server)
    const secret = Array.from({
      length: 32
    }, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[Math.floor(Math.random() * 32)]).join('');
    setSecret(secret);
    // Generate QR code
    const otpauthUrl = `otpauth://totp/Opener:user@example.com?secret=${secret}&issuer=Opener`;
    const qrUrl = await QRCode.toDataURL(otpauthUrl);
    setQrCodeUrl(qrUrl);
  };
  const generateBackupCodes = () => {
    // Generate 10 backup codes (in production, these would come from the server)
    const codes = Array.from({
      length: 10
    }, () => Array.from({
      length: 8
    }, () => Math.floor(Math.random() * 10)).join(''));
    setBackupCodes(codes);
  };
  const handleVerify = () => {
    // In production, verify with server
    if (verificationCode.length === 6) {
      generateBackupCodes();
      setStep('backup');
    } else {
      setError('Please enter a valid 6-digit code');
    }
  };
  const handleComplete = () => {
    onComplete(secret, backupCodes);
  };
  const copyToClipboard = (text: string, type: 'secret' | 'codes') => {
    navigator.clipboard.writeText(text);
    if (type === 'secret') {
      setCopiedSecret(true);
      setTimeout(() => setCopiedSecret(false), 2000);
    } else {
      setCopiedCodes(true);
      setTimeout(() => setCopiedCodes(false), 2000);
    }
  };
  return <Card className="max-w-2xl mx-auto p-8">
      {/* Intro Step */}
      {step === 'intro' && <div className="text-center">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Enable Two-Factor Authentication
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
            Add an extra layer of security to your account. You'll need an
            authenticator app like Google Authenticator or Authy.
          </p>

          <div className="space-y-4 text-left max-w-md mx-auto mb-8">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  1
                </span>
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Scan QR Code
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Use your authenticator app to scan the QR code
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  2
                </span>
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Verify Code
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Enter the 6-digit code from your app
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  3
                </span>
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Save Backup Codes
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Store backup codes in a safe place
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Button onClick={onCancel} variant="outline">
              Cancel
            </Button>
            <Button onClick={() => setStep('qr')}>Get Started</Button>
          </div>
        </div>}

      {/* QR Code Step */}
      {step === 'qr' && <div className="text-center">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Smartphone className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Scan QR Code
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Open your authenticator app and scan this QR code
          </p>

          {qrCodeUrl && <div className="bg-white p-6 rounded-xl inline-block mb-6">
              <img src={qrCodeUrl} alt="QR Code" className="w-64 h-64" />
            </div>}

          <div className="max-w-md mx-auto mb-8">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Can't scan? Enter this code manually:
            </p>
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
              <code className="flex-1 text-sm font-mono text-gray-900 dark:text-white break-all">
                {secret}
              </code>
              <button onClick={() => copyToClipboard(secret, 'secret')} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors">
                {copiedSecret ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />}
              </button>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Button onClick={() => setStep('intro')} variant="outline">
              Back
            </Button>
            <Button onClick={() => setStep('verify')}>Continue</Button>
          </div>
        </div>}

      {/* Verification Step */}
      {step === 'verify' && <div className="text-center">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Key className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Verify Code
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Enter the 6-digit code from your authenticator app
          </p>

          <div className="max-w-xs mx-auto mb-6">
            <Input type="text" value={verificationCode} onChange={e => {
          const value = e.target.value.replace(/\D/g, '').slice(0, 6);
          setVerificationCode(value);
          setError('');
        }} placeholder="000000" className="text-center text-2xl tracking-widest font-mono" maxLength={6} autoFocus />
            {error && <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm mt-2">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>}
          </div>

          <div className="flex gap-3 justify-center">
            <Button onClick={() => setStep('qr')} variant="outline">
              Back
            </Button>
            <Button onClick={handleVerify} disabled={verificationCode.length !== 6}>
              Verify
            </Button>
          </div>
        </div>}

      {/* Backup Codes Step */}
      {step === 'backup' && <div className="text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Save Your Backup Codes
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Store these codes in a safe place. You can use them to access your
            account if you lose your phone.
          </p>

          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl mb-6 max-w-md mx-auto">
            <div className="grid grid-cols-2 gap-3 mb-4">
              {backupCodes.map((code, index) => <code key={index} className="text-sm font-mono bg-white dark:bg-gray-900 px-3 py-2 rounded text-gray-900 dark:text-white">
                  {code}
                </code>)}
            </div>

            <Button onClick={() => copyToClipboard(backupCodes.join('\n'), 'codes')} variant="outline" size="sm" fullWidth>
              {copiedCodes ? <>
                  <Check className="w-4 h-4 mr-2" />
                  Copied!
                </> : <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy All Codes
                </>}
            </Button>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900/50 p-4 rounded-lg mb-8 max-w-md mx-auto">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800 dark:text-yellow-200 text-left">
                Each backup code can only be used once. Make sure to save them
                securely.
              </p>
            </div>
          </div>

          <Button onClick={handleComplete} size="lg">
            Complete Setup
          </Button>
        </div>}
    </Card>;
}
// Two-Factor Verification Component (for login)
interface TwoFactorVerifyProps {
  onVerify: (code: string) => Promise<boolean>;
  onUseBackupCode: () => void;
  onCancel: () => void;
}
export function TwoFactorVerify({
  onVerify,
  onUseBackupCode,
  onCancel
}: TwoFactorVerifyProps) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0];
    }
    const newCode = code.split('');
    newCode[index] = value;
    const updatedCode = newCode.join('');
    setCode(updatedCode);
    setError('');
    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    // Auto-submit when complete
    if (updatedCode.length === 6 && !updatedCode.includes('')) {
      handleVerify(updatedCode);
    }
  };
  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  const handleVerify = async (codeToVerify: string = code) => {
    setLoading(true);
    setError('');
    try {
      const success = await onVerify(codeToVerify);
      if (!success) {
        setError('Invalid code. Please try again.');
        setCode('');
        inputRefs.current[0]?.focus();
      }
    } catch (err) {
      setError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  return <Card className="max-w-md mx-auto p-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Two-Factor Authentication
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Enter the 6-digit code from your authenticator app
        </p>
      </div>

      <div className="flex gap-2 justify-center mb-6">
        {[0, 1, 2, 3, 4, 5].map(index => <input key={index} ref={el => inputRefs.current[index] = el} type="text" inputMode="numeric" maxLength={1} value={code[index] || ''} onChange={e => handleCodeChange(index, e.target.value)} onKeyDown={e => handleKeyDown(index, e)} className="w-12 h-14 text-center text-2xl font-mono border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" disabled={loading} autoFocus={index === 0} />)}
      </div>

      {error && <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm mb-6 justify-center">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>}

      <div className="space-y-3">
        <Button onClick={() => handleVerify()} disabled={code.length !== 6 || loading} fullWidth>
          {loading ? 'Verifying...' : 'Verify'}
        </Button>

        <button onClick={onUseBackupCode} className="w-full text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
          Use a backup code instead
        </button>

        <button onClick={onCancel} className="w-full text-sm text-gray-600 dark:text-gray-400 hover:underline">
          Cancel
        </button>
      </div>
    </Card>;
}