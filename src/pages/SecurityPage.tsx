import React, { useState } from 'react';
import { Shield, Key, Lock, AlertTriangle, CheckCircle, Download, Upload, Database } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { TwoFactorSetup, TwoFactorVerify } from '../components/TwoFactorAuth';
import { RateLimitIndicator } from '../components/RateLimitIndicator';
import { DataExport } from '../components/DataExport';
import { DataImport } from '../components/DataImport';
import { useSecurity } from '../hooks/useSecurity';
import { useAuth } from '../hooks/useAuth';
import { RATE_LIMITS } from '../utils/rateLimiting';
export function SecurityPage() {
  const {
    user
  } = useAuth();
  const {
    twoFactor,
    oauthProviders,
    rateLimits,
    securityAudits,
    complianceStatus,
    securityEvents,
    enable2FA,
    disable2FA,
    connectOAuth,
    disconnectOAuth,
    downloadCertificate
  } = useSecurity(user?.id || '');
  const [activeTab, setActiveTab] = useState<'2fa' | 'oauth' | 'audits' | 'compliance' | 'events' | 'data'>('2fa');
  const [show2FASetup, setShow2FASetup] = useState(false);
  const tabs = [{
    id: '2fa',
    label: 'Two-Factor Auth',
    icon: Lock
  }, {
    id: 'oauth',
    label: 'OAuth Providers',
    icon: Key
  }, {
    id: 'data',
    label: 'Data Management',
    icon: Database
  }, {
    id: 'audits',
    label: 'Security Audits',
    icon: Shield
  }, {
    id: 'compliance',
    label: 'Compliance',
    icon: CheckCircle
  }, {
    id: 'events',
    label: 'Security Events',
    icon: AlertTriangle
  }];
  const handle2FAComplete = (secret: string, backupCodes: string[]) => {
    enable2FA('app', secret, backupCodes);
    setShow2FASetup(false);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Hero */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Security & Compliance
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Protect your account and data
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

        {/* 2FA Tab */}
        {activeTab === '2fa' && <div className="space-y-6">
            {show2FASetup ? <TwoFactorSetup onComplete={handle2FAComplete} onCancel={() => setShow2FASetup(false)} /> : twoFactor ? <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Two-Factor Authentication
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Badge className={twoFactor.enabled ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}>
                    {twoFactor.enabled ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>

                {twoFactor.enabled ? <div className="space-y-6">
                    <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 rounded-lg">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-green-900 dark:text-green-100 mb-1">
                            2FA is Active
                          </p>
                          <p className="text-sm text-green-800 dark:text-green-200">
                            Your account is protected with{' '}
                            {twoFactor.method === 'app' ? 'authenticator app' : twoFactor.method}{' '}
                            verification. Last verified:{' '}
                            {twoFactor.lastVerified?.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                        Backup Codes
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Save these codes in a safe place. Each code can be used
                        once if you lose access to your authenticator.
                      </p>
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {twoFactor.backupCodes.slice(0, 6).map((code, i) => <code key={i} className="px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded text-sm font-mono">
                            {code}
                          </code>)}
                      </div>
                      <Button size="sm" variant="outline">
                        Download Backup Codes
                      </Button>
                    </div>

                    <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                      <Button onClick={() => disable2FA()} variant="outline" className="text-red-600 hover:text-red-700">
                        Disable 2FA
                      </Button>
                    </div>
                  </div> : <div>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Protect your account by requiring a verification code in
                      addition to your password when signing in.
                    </p>
                    <Button onClick={() => setShow2FASetup(true)}>
                      Enable Two-Factor Authentication
                    </Button>
                  </div>}
              </Card> : null}

            {/* Rate Limiting */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Rate Limiting
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                API rate limits protect against abuse and ensure fair usage.
              </p>

              <div className="space-y-4 mb-6">
                <RateLimitIndicator identifier={`login-${user?.id}`} maxRequests={RATE_LIMITS.LOGIN.maxRequests} windowMs={RATE_LIMITS.LOGIN.windowMs} showAlways />

                <RateLimitIndicator identifier={`api-${user?.id}`} maxRequests={RATE_LIMITS.API.maxRequests} windowMs={RATE_LIMITS.API.windowMs} showAlways />

                <RateLimitIndicator identifier={`messages-${user?.id}`} maxRequests={RATE_LIMITS.MESSAGES.maxRequests} windowMs={RATE_LIMITS.MESSAGES.windowMs} showAlways />
              </div>

              <div className="space-y-4">
                {rateLimits.map(limit => <div key={limit.endpoint} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-sm font-mono">
                        {limit.endpoint}
                      </code>
                      <Badge variant="outline">
                        {limit.currentCount}/{limit.limit}
                      </Badge>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className={`h-full ${limit.currentCount / limit.limit > 0.8 ? 'bg-red-600' : limit.currentCount / limit.limit > 0.6 ? 'bg-yellow-600' : 'bg-green-600'}`} style={{
                  width: `${limit.currentCount / limit.limit * 100}%`
                }} />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      Resets at {limit.resetAt.toLocaleTimeString()}
                    </p>
                  </div>)}
              </div>
            </Card>
          </div>}

        {/* OAuth Tab */}
        {activeTab === 'oauth' && <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                OAuth 2.0 Integrations
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Connect third-party services securely using OAuth 2.0
              </p>

              <div className="space-y-4">
                {oauthProviders.map(provider => <div key={provider.id} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center">
                          <Key className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white">
                            {provider.name}
                          </h3>
                          {provider.connected && <p className="text-sm text-gray-600 dark:text-gray-400">
                              Connected{' '}
                              {provider.connectedAt?.toLocaleDateString()}
                            </p>}
                        </div>
                      </div>
                      {provider.connected ? <Button size="sm" variant="outline" onClick={() => disconnectOAuth(provider.id)} className="text-red-600 hover:text-red-700">
                          Disconnect
                        </Button> : <Button size="sm" onClick={() => connectOAuth(provider.id, ['profile', 'email'])}>
                          Connect
                        </Button>}
                    </div>
                    {provider.connected && provider.scopes.length > 0 && <div className="flex flex-wrap gap-2">
                        {provider.scopes.map(scope => <Badge key={scope} variant="outline" className="text-xs">
                            {scope}
                          </Badge>)}
                      </div>}
                  </div>)}
              </div>
            </Card>
          </div>}

        {/* Data Management Tab */}
        {activeTab === 'data' && <div className="space-y-8">
            <DataExport />

            <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
              <DataImport />
            </div>
          </div>}

        {/* Security Audits Tab */}
        {activeTab === 'audits' && <div className="space-y-6">
            {securityAudits.map(audit => <Card key={audit.id} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white capitalize mb-1">
                      {audit.type.replace('-', ' ')}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Scheduled: {audit.scheduledDate.toLocaleDateString()}
                      {audit.completedDate && ` • Completed: ${audit.completedDate.toLocaleDateString()}`}
                    </p>
                  </div>
                  <Badge className={audit.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : audit.status === 'in-progress' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : audit.status === 'failed' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}>
                    {audit.status}
                  </Badge>
                </div>

                {audit.status === 'completed' && <div className="grid grid-cols-4 gap-4 mb-4">
                    <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                      <p className="text-xs text-red-600 dark:text-red-400 mb-1">
                        Critical
                      </p>
                      <p className="text-2xl font-bold text-red-900 dark:text-red-100">
                        {audit.findings.critical}
                      </p>
                    </div>
                    <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                      <p className="text-xs text-orange-600 dark:text-orange-400 mb-1">
                        High
                      </p>
                      <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                        {audit.findings.high}
                      </p>
                    </div>
                    <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                      <p className="text-xs text-yellow-600 dark:text-yellow-400 mb-1">
                        Medium
                      </p>
                      <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">
                        {audit.findings.medium}
                      </p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                      <p className="text-xs text-blue-600 dark:text-blue-400 mb-1">
                        Low
                      </p>
                      <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                        {audit.findings.low}
                      </p>
                    </div>
                  </div>}

                {audit.report && <Button size="sm" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download Report
                  </Button>}
              </Card>)}
          </div>}

        {/* Compliance Tab */}
        {activeTab === 'compliance' && <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {complianceStatus.map(compliance => <Card key={compliance.framework} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {compliance.framework}
                  </h3>
                  <Badge className={compliance.status === 'compliant' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : compliance.status === 'in-progress' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>
                    {compliance.status}
                  </Badge>
                </div>

                <div className="space-y-3 text-sm mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Last Audit
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {compliance.lastAudit.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Next Audit
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {compliance.nextAudit.toLocaleDateString()}
                    </span>
                  </div>
                  {compliance.expiresAt && <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">
                        Expires
                      </span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {compliance.expiresAt.toLocaleDateString()}
                      </span>
                    </div>}
                </div>

                {compliance.certificate && <Button size="sm" variant="outline" fullWidth onClick={() => downloadCertificate(compliance.framework)}>
                    <Download className="w-4 h-4 mr-2" />
                    Download Certificate
                  </Button>}
              </Card>)}
          </div>}

        {/* Security Events Tab */}
        {activeTab === 'events' && <div className="space-y-4">
            {securityEvents.map(event => <Card key={event.id} className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${event.severity === 'critical' ? 'text-red-600' : event.severity === 'high' ? 'text-orange-600' : event.severity === 'medium' ? 'text-yellow-600' : 'text-blue-600'}`} />
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white capitalize mb-1">
                        {event.type.replace('-', ' ')}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {event.details}
                      </p>
                      <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span>{event.timestamp.toLocaleString()}</span>
                        <span>•</span>
                        <span>{event.ipAddress}</span>
                        <span>•</span>
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Badge className={event.severity === 'critical' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : event.severity === 'high' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : event.severity === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}>
                      {event.severity}
                    </Badge>
                    {event.blocked && <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                        Blocked
                      </Badge>}
                  </div>
                </div>
              </Card>)}
          </div>}
      </main>

      <Footer />
    </div>;
}