import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, Mail, AlertCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
export function AdminLoginPage() {
  const navigate = useNavigate();
  const {
    login,
    user,
    isLoading: authLoading
  } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [showTwoFactor, setShowTwoFactor] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  // Navigate to admin dashboard when user successfully logs in
  useEffect(() => {
    if (user && !authLoading) {
      navigate('/admin/dashboard', {
        replace: true
      });
    }
  }, [user, authLoading, navigate]);
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Check credentials
    if (email === 'admin@opener.app' && password === 'admin123') {
      setShowTwoFactor(true);
      setIsLoading(false);
    } else {
      setError('Invalid email or password');
      setIsLoading(false);
    }
  };
  const handleTwoFactor = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Check 2FA code
    if (twoFactorCode === '123456') {
      // Authenticate the admin user
      await login(email, 'promoter');
      setIsLoading(false);
      // Navigation now happens in useEffect after user state updates
    } else {
      setError('Invalid 2FA code');
      setIsLoading(false);
    }
  };
  return <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Admin Access
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {showTwoFactor ? 'Enter your 2FA code' : 'Sign in to admin dashboard'}
          </p>
        </div>

        {error && <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
          </div>}

        {!showTwoFactor ? <form onSubmit={handleLogin} className="space-y-4">
            <Input label="Email" type="email" placeholder="admin@opener.app" value={email} onChange={e => setEmail(e.target.value)} required icon={<Mail className="w-5 h-5" />} />

            <Input label="Password" type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required icon={<Lock className="w-5 h-5" />} />

            <Button type="submit" fullWidth disabled={isLoading} className="bg-gradient-to-r from-red-600 to-orange-600 text-white border-none">
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form> : <form onSubmit={handleTwoFactor} className="space-y-4">
            <Input label="2FA Code" type="text" placeholder="Enter 6-digit code" value={twoFactorCode} onChange={e => setTwoFactorCode(e.target.value)} required maxLength={6} icon={<Lock className="w-5 h-5" />} />

            <Button type="submit" fullWidth disabled={isLoading} className="bg-gradient-to-r from-red-600 to-orange-600 text-white border-none">
              {isLoading ? 'Verifying...' : 'Verify Code'}
            </Button>

            <button type="button" onClick={() => setShowTwoFactor(false)} className="w-full text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
              Back to login
            </button>
          </form>}

        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-center text-gray-500 dark:text-gray-400">
            🔒 Secure admin access with 2FA authentication
          </p>
        </div>
      </Card>
    </div>;
}