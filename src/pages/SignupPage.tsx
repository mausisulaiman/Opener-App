import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Music, User, Mic2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useAuth } from '../hooks/useAuth';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TermsAcceptanceModal } from '../components/TermsAcceptanceModal';
import { useTermsAcceptance, CURRENT_TERMS_VERSION, CURRENT_PRIVACY_VERSION } from '../hooks/useTermsAcceptance';
// Social login icons as SVG components
const GoogleIcon = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>;
const AppleIcon = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>;
const FacebookIcon = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2" />
  </svg>;
export function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [bandName, setBandName] = useState('');
  const [userType, setUserType] = useState<'artist' | 'promoter'>('artist');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [pendingSignupData, setPendingSignupData] = useState<any>(null);
  const {
    signup,
    isLoading: authLoading
  } = useAuth();
  const navigate = useNavigate();
  const {
    getTermsChanges,
    getPrivacyChanges
  } = useTermsAcceptance(null);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    // Validate form
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    // Store signup data and show terms modal
    setPendingSignupData({
      name,
      email,
      password,
      type: userType
    });
    setShowTermsModal(true);
  };
  const handleSocialSignup = (provider: 'google' | 'apple' | 'facebook') => {
    // In a real app, this would initiate OAuth flow
    console.log(`Signing up with ${provider}`);
    alert(`${provider.charAt(0).toUpperCase() + provider.slice(1)} signup would be initiated here. This requires backend OAuth integration.`);
  };
  const handleTermsAccept = async (termsAccepted: boolean, privacyAccepted: boolean, marketingConsent: boolean) => {
    if (!termsAccepted || !privacyAccepted || !pendingSignupData) {
      return false;
    }
    setIsLoading(true);
    try {
      const success = await signup(pendingSignupData.email, pendingSignupData.password, pendingSignupData.name, pendingSignupData.type);
      if (success) {
        // Store terms acceptance
        const userId = 'new-user-id'; // In production, get from signup response
        const acceptance = {
          userId,
          termsVersion: CURRENT_TERMS_VERSION,
          privacyVersion: CURRENT_PRIVACY_VERSION,
          acceptedAt: new Date(),
          ipAddress: '0.0.0.0',
          userAgent: navigator.userAgent
        };
        localStorage.setItem(`terms_acceptance_${userId}`, JSON.stringify(acceptance));
        if (marketingConsent) {
          localStorage.setItem(`marketing_consent_${userId}`, 'true');
        }
        navigate('/dashboard');
        return true;
      } else {
        setError('Signup failed. Please try again.');
        return false;
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
      setShowTermsModal(false);
      setPendingSignupData(null);
    }
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Create Account
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Join the community of independent artists and promoters
            </p>
          </div>

          <Card className="p-6 md:p-8">
            <div className="flex rounded-lg bg-gray-100 dark:bg-gray-800 p-1 mb-6">
              <button type="button" onClick={() => setUserType('artist')} className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all ${userType === 'artist' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}`}>
                <Mic2 className="w-4 h-4 mr-2" />
                I'm an Artist
              </button>
              <button type="button" onClick={() => setUserType('promoter')} className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all ${userType === 'promoter' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}`}>
                <User className="w-4 h-4 mr-2" />
                I'm a Promoter
              </button>
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-3 mb-6">
              <button type="button" onClick={() => handleSocialSignup('google')} className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-600">
                <GoogleIcon />
                Continue with Google
              </button>

              <button type="button" onClick={() => handleSocialSignup('apple')} className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-black dark:bg-white border-2 border-black dark:border-white rounded-xl text-white dark:text-black font-medium hover:bg-gray-900 dark:hover:bg-gray-100 transition-all duration-200">
                <AppleIcon />
                Continue with Apple
              </button>

              <button type="button" onClick={() => handleSocialSignup('facebook')} className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#1877F2] border-2 border-[#1877F2] rounded-xl text-white font-medium hover:bg-[#166FE5] hover:border-[#166FE5] transition-all duration-200">
                <FacebookIcon />
                Continue with Facebook
              </button>
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                  Or continue with email
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input label="Full Name" required placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} />

              {userType === 'artist' && <Input label="Band / Stage Name" required placeholder="The Rockers" value={bandName} onChange={e => setBandName(e.target.value)} />}

              <Input label="Email Address" type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />

              <Input label="Password" type="password" required placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />

              <Input label="Confirm Password" type="password" required placeholder="••••••••" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />

              <Button type="submit" fullWidth size="lg" disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-gray-500 dark:text-gray-400">
                Already have an account?{' '}
              </span>
              <Link to="/login" className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500">
                Log in
              </Link>
            </div>
          </Card>
        </div>
      </main>

      {/* Terms Acceptance Modal */}
      {showTermsModal && <TermsAcceptanceModal isOpen={showTermsModal} onAccept={handleTermsAccept} termsChanges={getTermsChanges()} privacyChanges={getPrivacyChanges()} termsVersion={CURRENT_TERMS_VERSION} privacyVersion={CURRENT_PRIVACY_VERSION} isNewUser={true} />}

      <Footer />
    </div>;
}