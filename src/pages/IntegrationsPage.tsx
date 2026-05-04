import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plug, Music, Share2, Calendar, DollarSign, Mail } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { IntegrationCard } from '../components/IntegrationCard';
import { SocialShareModal } from '../components/SocialShareModal';
import { useIntegrations } from '../hooks/useIntegrations';
import { useAuth } from '../hooks/useAuth';
export function IntegrationsPage() {
  const {
    user
  } = useAuth();
  const {
    integrations,
    isConnecting,
    connectIntegration,
    disconnectIntegration,
    toggleAutoSync,
    syncIntegration,
    shareToSocial,
    AVAILABLE_INTEGRATIONS
  } = useIntegrations();
  const [activeTab, setActiveTab] = useState<'all' | 'music' | 'social' | 'calendar' | 'accounting' | 'email'>('all');
  const [showSocialShare, setShowSocialShare] = useState(false);
  const categories = [{
    id: 'all',
    label: 'All',
    icon: Plug
  }, {
    id: 'music',
    label: 'Music',
    icon: Music
  }, {
    id: 'social',
    label: 'Social',
    icon: Share2
  }, {
    id: 'calendar',
    label: 'Calendar',
    icon: Calendar
  }, {
    id: 'accounting',
    label: 'Accounting',
    icon: DollarSign
  }, {
    id: 'email',
    label: 'Email',
    icon: Mail
  }];
  const getIntegrationData = (provider: string) => {
    return integrations.find(i => i.provider === provider) || {
      id: provider,
      name: AVAILABLE_INTEGRATIONS[provider as keyof typeof AVAILABLE_INTEGRATIONS].name,
      type: AVAILABLE_INTEGRATIONS[provider as keyof typeof AVAILABLE_INTEGRATIONS].type,
      provider,
      icon: AVAILABLE_INTEGRATIONS[provider as keyof typeof AVAILABLE_INTEGRATIONS].icon,
      connected: false,
      autoSync: false,
      permissions: []
    };
  };
  const filteredIntegrations = Object.keys(AVAILABLE_INTEGRATIONS).filter(key => {
    if (activeTab === 'all') return true;
    const config = AVAILABLE_INTEGRATIONS[key as keyof typeof AVAILABLE_INTEGRATIONS];
    return config.type === activeTab;
  });
  const connectedCount = integrations.filter(i => i.connected).length;
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/settings" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Settings
        </Link>

        <div className="mb-12">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <Plug className="w-10 h-10 mr-3 text-indigo-600 dark:text-indigo-400" />
                Integrations
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Connect your favorite tools and automate your workflow
              </p>
            </div>
            <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
              {connectedCount} Connected
            </Badge>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Total Integrations
            </p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {Object.keys(AVAILABLE_INTEGRATIONS).length}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Connected
            </p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {connectedCount}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Auto-Syncing
            </p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {integrations.filter(i => i.autoSync).length}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Last Sync
            </p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {integrations[0]?.lastSync?.toLocaleTimeString() || 'Never'}
            </p>
          </Card>
        </div>

        {/* Category Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 overflow-x-auto">
          {categories.map(category => {
          const Icon = category.icon;
          return <button key={category.id} onClick={() => setActiveTab(category.id as any)} className={`pb-4 px-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === category.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  {category.label}
                </div>
                {activeTab === category.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
              </button>;
        })}
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIntegrations.map(key => {
          const config = AVAILABLE_INTEGRATIONS[key as keyof typeof AVAILABLE_INTEGRATIONS];
          const integration = getIntegrationData(key);
          return <IntegrationCard key={key} integration={integration} availableConfig={config} onConnect={() => connectIntegration(key)} onDisconnect={() => disconnectIntegration(integration.id)} onSync={() => syncIntegration(integration.id)} onToggleAutoSync={() => toggleAutoSync(integration.id)} isConnecting={isConnecting} />;
        })}
        </div>

        {/* Benefits */}
        <Card className="p-8 mt-12 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border-indigo-200 dark:border-indigo-900/50">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Why Connect Integrations?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                Save Time
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Automate repetitive tasks like posting to social media, syncing
                calendars, and tracking finances
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                Stay Organized
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Keep all your music business data in one place with automatic
                syncing across platforms
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                Grow Faster
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Focus on your music while integrations handle marketing,
                accounting, and scheduling
              </p>
            </div>
          </div>
        </Card>
      </main>

      <SocialShareModal isOpen={showSocialShare} onClose={() => setShowSocialShare(false)} onShare={shareToSocial} showData={{
      venue: 'The Roxy Theatre',
      date: 'March 15, 2024',
      headliner: 'Arctic Monkeys'
    }} />

      <Footer />
    </div>;
}