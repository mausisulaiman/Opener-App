import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, Key, Webhook, BookOpen, Activity, Copy, Check, Plus, Trash2, RefreshCw, AlertCircle, TrendingUp, Zap, Shield, Globe } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { useAPI } from '../hooks/useAPI';
import { useAuth } from '../hooks/useAuth';
export function DeveloperPortalPage() {
  const {
    user
  } = useAuth();
  const {
    apiKeys,
    webhooks,
    webhookEvents,
    apiEndpoints,
    usageStats,
    createAPIKey,
    revokeAPIKey,
    createWebhook,
    deleteWebhook,
    testWebhook
  } = useAPI(user?.id || '');
  const [activeTab, setActiveTab] = useState<'overview' | 'keys' | 'webhooks' | 'docs' | 'usage'>('overview');
  const [showCreateKey, setShowCreateKey] = useState(false);
  const [showCreateWebhook, setShowCreateWebhook] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };
  const tabs = [{
    id: 'overview',
    label: 'Overview',
    icon: Activity
  }, {
    id: 'keys',
    label: 'API Keys',
    icon: Key
  }, {
    id: 'webhooks',
    label: 'Webhooks',
    icon: Webhook
  }, {
    id: 'docs',
    label: 'Documentation',
    icon: BookOpen
  }, {
    id: 'usage',
    label: 'Usage',
    icon: TrendingUp
  }];
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Hero */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Developer Portal
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Build powerful integrations with the Opener API
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map(tab => {
            const Icon = tab.icon;
            return <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${activeTab === tab.id ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'}`}>
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>;
          })}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    API Keys
                  </p>
                  <Key className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {apiKeys.filter(k => k.status === 'active').length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Active
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Webhooks
                  </p>
                  <Webhook className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {webhooks.filter(w => w.status === 'active').length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Configured
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    API Calls
                  </p>
                  <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {usageStats?.totalRequests.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  This month
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Success Rate
                  </p>
                  <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {usageStats ? (usageStats.successfulRequests / usageStats.totalRequests * 100).toFixed(1) : 0}
                  %
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Uptime
                </p>
              </Card>
            </div>

            {/* Getting Started */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Getting Started
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mb-4">
                    <Key className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    1. Create API Key
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Generate your API credentials to authenticate requests
                  </p>
                </div>
                <div>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    2. Read the Docs
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Explore our comprehensive API documentation
                  </p>
                </div>
                <div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                    <Webhook className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    3. Setup Webhooks
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Receive real-time events from Opener
                  </p>
                </div>
              </div>
            </Card>
          </div>}

        {/* API Keys Tab */}
        {activeTab === 'keys' && <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  API Keys
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage your API authentication credentials
                </p>
              </div>
              <Button onClick={() => setShowCreateKey(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create API Key
              </Button>
            </div>

            {apiKeys.map(key => <Card key={key.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {key.name}
                      </h3>
                      <Badge className={key.environment === 'production' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}>
                        {key.environment}
                      </Badge>
                      <Badge className={key.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>
                        {key.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Created {key.createdAt.toLocaleDateString()} • Last used{' '}
                      {key.lastUsed?.toLocaleString() || 'Never'}
                    </p>

                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">
                          Public Key
                        </label>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-mono">
                            {key.key}
                          </code>
                          <button onClick={() => copyToClipboard(key.key, `${key.id}-public`)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                            {copiedKey === `${key.id}-public` ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">
                          Secret Key
                        </label>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-mono">
                            {key.secret.substring(0, 20)}••••••••
                          </code>
                          <button onClick={() => copyToClipboard(key.secret, `${key.id}-secret`)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                            {copiedKey === `${key.id}-secret` ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900/50 rounded-lg flex items-start gap-2">
                      <Shield className="w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-yellow-800 dark:text-yellow-200">
                        Rate limit: {key.rateLimit.current}/
                        {key.rateLimit.requests} requests per{' '}
                        {key.rateLimit.period}
                      </p>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" onClick={() => revokeAPIKey(key.id)} className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Revoke
                  </Button>
                </div>
              </Card>)}
          </div>}

        {/* Webhooks Tab */}
        {activeTab === 'webhooks' && <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Webhooks
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Receive real-time events from Opener
                </p>
              </div>
              <Button onClick={() => setShowCreateWebhook(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Webhook
              </Button>
            </div>

            {webhooks.map(webhook => <Card key={webhook.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-gray-900 dark:text-white font-mono text-sm">
                        {webhook.url}
                      </h3>
                      <Badge className={webhook.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>
                        {webhook.status}
                      </Badge>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                        Events:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {webhook.events.map(event => <Badge key={event} variant="outline" className="text-xs">
                            {event}
                          </Badge>)}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">
                          Success
                        </p>
                        <p className="font-bold text-green-600 dark:text-green-400">
                          {webhook.successCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">
                          Failed
                        </p>
                        <p className="font-bold text-red-600 dark:text-red-400">
                          {webhook.failureCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">
                          Last Triggered
                        </p>
                        <p className="font-bold text-gray-900 dark:text-white">
                          {webhook.lastTriggered?.toLocaleString() || 'Never'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => testWebhook(webhook.id)}>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Test
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => deleteWebhook(webhook.id)} className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>)}

            {/* Recent Events */}
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Recent Events
              </h3>
              <div className="space-y-3">
                {webhookEvents.slice(0, 5).map(event => <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs">
                          {event.type}
                        </Badge>
                        <Badge className={event.status === 'delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : event.status === 'failed' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}>
                          {event.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {event.timestamp.toLocaleString()} • Attempt{' '}
                        {event.attempts}
                      </p>
                    </div>
                  </div>)}
              </div>
            </Card>
          </div>}

        {/* Documentation Tab */}
        {activeTab === 'docs' && <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                API Documentation
              </h2>

              <div className="space-y-8">
                {apiEndpoints.map((endpoint, index) => <div key={index} className="border-b border-gray-200 dark:border-gray-700 pb-8 last:border-0">
                    <div className="flex items-start gap-4 mb-4">
                      <Badge className={endpoint.method === 'GET' ? 'bg-blue-100 text-blue-700' : endpoint.method === 'POST' ? 'bg-green-100 text-green-700' : endpoint.method === 'PUT' ? 'bg-yellow-100 text-yellow-700' : endpoint.method === 'DELETE' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}>
                        {endpoint.method}
                      </Badge>
                      <code className="flex-1 text-lg font-mono font-bold text-gray-900 dark:text-white">
                        {endpoint.path}
                      </code>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {endpoint.description}
                    </p>

                    {endpoint.parameters && endpoint.parameters.length > 0 && <div className="mb-4">
                        <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                          Parameters
                        </h4>
                        <div className="space-y-2">
                          {endpoint.parameters.map((param, i) => <div key={i} className="flex items-start gap-3 text-sm">
                              <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">
                                {param.name}
                              </code>
                              <span className="text-gray-500">
                                {param.type}
                              </span>
                              {param.required && <Badge className="bg-red-100 text-red-700 text-xs">
                                  required
                                </Badge>}
                              <span className="text-gray-600 dark:text-gray-400">
                                {param.description}
                              </span>
                            </div>)}
                        </div>
                      </div>}

                    <div className="mb-4">
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                        Responses
                      </h4>
                      <div className="space-y-3">
                        {endpoint.responses.map((response, i) => <div key={i}>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={response.code === 200 || response.code === 201 ? 'bg-green-100 text-green-700' : response.code === 401 || response.code === 404 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}>
                                {response.code}
                              </Badge>
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {response.description}
                              </span>
                            </div>
                            <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
                              {JSON.stringify(response.example, null, 2)}
                            </pre>
                          </div>)}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Rate limit: {endpoint.rateLimit}</span>
                      <span>•</span>
                      <span>Auth: {endpoint.authentication}</span>
                    </div>
                  </div>)}
              </div>
            </Card>
          </div>}

        {/* Usage Tab */}
        {activeTab === 'usage' && usageStats && <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                API Usage Statistics
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Total Requests
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {usageStats.totalRequests.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Success Rate
                  </p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {(usageStats.successfulRequests / usageStats.totalRequests * 100).toFixed(1)}
                    %
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Avg Response Time
                  </p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    {usageStats.averageResponseTime}ms
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                  Requests by Endpoint
                </h3>
                <div className="space-y-3">
                  {Object.entries(usageStats.requestsByEndpoint).map(([endpoint, count]) => <div key={endpoint} className="flex items-center justify-between">
                        <code className="text-sm">{endpoint}</code>
                        <div className="flex items-center gap-3">
                          <div className="w-48 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-600" style={{
                      width: `${count / usageStats.totalRequests * 100}%`
                    }} />
                          </div>
                          <span className="text-sm font-bold text-gray-900 dark:text-white w-16 text-right">
                            {count.toLocaleString()}
                          </span>
                        </div>
                      </div>)}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                  Top Errors
                </h3>
                <div className="space-y-2">
                  {usageStats.topErrors.map((error, i) => <div key={i} className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">
                            {error.code}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {error.message}
                          </p>
                        </div>
                      </div>
                      <span className="font-bold text-red-600 dark:text-red-400">
                        {error.count}
                      </span>
                    </div>)}
                </div>
              </div>
            </Card>
          </div>}
      </main>

      <Footer />
    </div>;
}