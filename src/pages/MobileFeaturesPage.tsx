import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Smartphone, Bell, Wifi, Zap, Download, CheckCircle2 } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
export function MobileFeaturesPage() {
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Home
        </Link>

        {/* Hero */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
            Coming Soon
          </Badge>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Opener Mobile App
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Book shows on the go with push notifications, quick apply, and
            offline mode
          </p>
        </div>

        {/* App Preview */}
        <div className="mb-16">
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center">
              <Smartphone className="w-32 h-32 text-white mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-white mb-4">
                Native iOS & Android Apps
              </h2>
              <p className="text-indigo-100 text-lg mb-8">
                3x more engagement • 2x faster applications • 40% better
                retention
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 border-none">
                  <Download className="w-5 h-5 mr-2" />
                  Download on App Store
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <Download className="w-5 h-5 mr-2" />
                  Get it on Google Play
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="p-8">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-6">
              <Bell className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Push Notifications
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Get instant alerts for new openings that match your preferences,
              application updates, and show reminders.
            </p>
            <ul className="space-y-2">
              {['New opening matches', 'Application status updates', 'Message notifications', 'Show day reminders', 'Payment confirmations'].map(feature => <li key={feature} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  {feature}
                </li>)}
            </ul>
          </Card>

          <Card className="p-8">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Quick Apply
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Apply to openings directly from push notifications in seconds. No
              need to open the full app.
            </p>
            <ul className="space-y-2">
              {['One-tap apply from notifications', 'Pre-filled application forms', 'Saved EPK links', 'Quick message templates', '10x faster than web'].map(feature => <li key={feature} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  {feature}
                </li>)}
            </ul>
          </Card>

          <Card className="p-8">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mb-6">
              <Wifi className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Offline Mode
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              View saved openings, messages, and your profile even without
              internet connection.
            </p>
            <ul className="space-y-2">
              {['View cached openings', 'Read saved messages', 'Access your profile', 'Queue applications offline', 'Auto-sync when online'].map(feature => <li key={feature} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  {feature}
                </li>)}
            </ul>
          </Card>

          <Card className="p-8">
            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center mb-6">
              <Smartphone className="w-8 h-8 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Mobile-Optimized
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Native iOS and Android apps built specifically for mobile with
              smooth animations and gestures.
            </p>
            <ul className="space-y-2">
              {['Swipe gestures', 'Bottom sheet modals', 'Native navigation', 'Haptic feedback', 'Face ID / Touch ID'].map(feature => <li key={feature} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  {feature}
                </li>)}
            </ul>
          </Card>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Why Mobile Matters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <p className="text-5xl font-bold text-white mb-2">3x</p>
              <p className="text-indigo-100">More Engagement</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-white mb-2">2x</p>
              <p className="text-indigo-100">Faster Applications</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-white mb-2">40%</p>
              <p className="text-indigo-100">Better Retention</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Card className="p-12 text-center bg-gradient-to-br from-gray-50 to-indigo-50 dark:from-gray-800 dark:to-indigo-950/30 border-indigo-200 dark:border-indigo-900/50">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Be the First to Know
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Sign up to get notified when the Opener mobile app launches. Early
            users get 3 months of Pro free!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500" />
            <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
              Notify Me
            </Button>
          </div>
        </Card>
      </main>

      <Footer />
    </div>;
}