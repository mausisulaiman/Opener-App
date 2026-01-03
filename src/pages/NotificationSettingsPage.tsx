import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bell, Mail, Smartphone, MessageSquare, CheckCircle2, AlertCircle, Volume2, Monitor } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { useEnhancedNotifications } from '../hooks/useEnhancedNotifications';
export function NotificationSettingsPage() {
  const {
    preferences,
    pushPermission,
    savePreferences,
    requestBrowserPushPermission,
    verifySMSNumber
  } = useEnhancedNotifications();
  const [localPreferences, setLocalPreferences] = useState(preferences);
  const [smsVerificationCode, setSmsVerificationCode] = useState('');
  const [showSmsVerification, setShowSmsVerification] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    savePreferences(localPreferences);
    setIsSaving(false);
  };
  const handleEnablePush = async () => {
    const granted = await requestBrowserPushPermission();
    if (granted) {
      setLocalPreferences(prev => ({
        ...prev,
        push: {
          ...prev.push,
          applications: true,
          bookings: true,
          payments: true
        }
      }));
    }
  };
  const handleEnableSMS = () => {
    setShowSmsVerification(true);
  };
  const handleVerifySMS = async () => {
    const verified = await verifySMSNumber(localPreferences.sms.phoneNumber || '', smsVerificationCode);
    if (verified) {
      setShowSmsVerification(false);
      setLocalPreferences(prev => ({
        ...prev,
        sms: {
          ...prev.sms,
          enabled: true,
          verified: true
        }
      }));
    }
  };
  const toggleSetting = (section: 'email' | 'push' | 'sms' | 'inApp', key: string, value: any) => {
    setLocalPreferences(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/notifications" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Notifications
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Notification Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage how and when you receive notifications
          </p>
        </div>

        <div className="space-y-6">
          {/* Email Notifications */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Email Notifications
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Receive updates via email
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {Object.entries({
              applications: 'New applications to your openings',
              bookings: 'Booking confirmations and updates',
              payments: 'Payment receipts and reminders',
              messages: 'New messages from artists/promoters',
              reviews: 'New reviews and ratings',
              marketing: 'Product updates and tips'
            }).map(([key, label]) => <div key={key} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {label}
                  </span>
                  <button onClick={() => toggleSetting('email', key, !localPreferences.email[key as keyof typeof localPreferences.email])} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${localPreferences.email[key as keyof typeof localPreferences.email] ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}>
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${localPreferences.email[key as keyof typeof localPreferences.email] ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>)}

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                  Email Digest
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                      Frequency
                    </label>
                    <select value={localPreferences.email.digest} onChange={e => toggleSetting('email', 'digest', e.target.value)} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
                      <option value="none">None</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  </div>

                  {localPreferences.email.digest !== 'none' && <div>
                      <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                        Delivery Time
                      </label>
                      <input type="time" value={localPreferences.email.digestTime} onChange={e => toggleSetting('email', 'digestTime', e.target.value)} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white" />
                    </div>}
                </div>
              </div>
            </div>
          </Card>

          {/* Push Notifications */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Push Notifications
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Instant alerts on your device
                  </p>
                </div>
              </div>
              {pushPermission === 'granted' ? <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Enabled
                </Badge> : <Button onClick={handleEnablePush} size="sm">
                  Enable Push
                </Button>}
            </div>

            {pushPermission === 'granted' ? <div className="space-y-4">
                {Object.entries({
              applications: 'New applications',
              bookings: 'Booking updates',
              payments: 'Payment notifications',
              messages: 'New messages',
              reviews: 'New reviews',
              urgent: 'Urgent alerts only'
            }).map(([key, label]) => <div key={key} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {label}
                    </span>
                    <button onClick={() => toggleSetting('push', key, !localPreferences.push[key as keyof typeof localPreferences.push])} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${localPreferences.push[key as keyof typeof localPreferences.push] ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${localPreferences.push[key as keyof typeof localPreferences.push] ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>)}
              </div> : <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Enable push notifications to receive instant alerts on your
                  device
                </p>
              </div>}
          </Card>

          {/* SMS Notifications */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    SMS Notifications
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Text message alerts for urgent updates
                  </p>
                </div>
              </div>
              {localPreferences.sms.verified ? <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Verified
                </Badge> : <Button onClick={handleEnableSMS} size="sm">
                  Enable SMS
                </Button>}
            </div>

            {showSmsVerification ? <div className="space-y-4">
                <Input label="Phone Number" type="tel" placeholder="+1 (555) 123-4567" value={localPreferences.sms.phoneNumber || ''} onChange={e => toggleSetting('sms', 'phoneNumber', e.target.value)} />
                <Input label="Verification Code" type="text" placeholder="Enter 6-digit code" value={smsVerificationCode} onChange={e => setSmsVerificationCode(e.target.value)} />
                <Button onClick={handleVerifySMS} fullWidth>
                  Verify Phone Number
                </Button>
              </div> : localPreferences.sms.verified ? <div className="space-y-4">
                <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    SMS notifications enabled for{' '}
                    {localPreferences.sms.phoneNumber}
                  </p>
                </div>

                {Object.entries({
              urgentOnly: 'Urgent notifications only',
              applications: 'New applications',
              bookings: 'Booking updates',
              payments: 'Payment alerts'
            }).map(([key, label]) => <div key={key} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {label}
                    </span>
                    <button onClick={() => toggleSetting('sms', key, !localPreferences.sms[key as keyof typeof localPreferences.sms])} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${localPreferences.sms[key as keyof typeof localPreferences.sms] ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${localPreferences.sms[key as keyof typeof localPreferences.sms] ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>)}
              </div> : <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Enable SMS notifications to receive text alerts for urgent
                  updates
                </p>
              </div>}
          </Card>

          {/* In-App Settings */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                <Monitor className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">
                  In-App Settings
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Customize your in-app experience
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {Object.entries({
              sound: 'Play notification sound',
              desktop: 'Show desktop notifications',
              badge: 'Show unread count badge'
            }).map(([key, label]) => <div key={key} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {label}
                  </span>
                  <button onClick={() => toggleSetting('inApp', key, !localPreferences.inApp[key as keyof typeof localPreferences.inApp])} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${localPreferences.inApp[key as keyof typeof localPreferences.inApp] ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}>
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${localPreferences.inApp[key as keyof typeof localPreferences.inApp] ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>)}
            </div>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={isSaving} size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
              {isSaving ? 'Saving...' : 'Save Preferences'}
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}