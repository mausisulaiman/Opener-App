import React, { useState, memo } from 'react';
import { Server, Database, Activity, HardDrive, Shield, Zap, TrendingUp, AlertTriangle } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useInfrastructure } from '../hooks/useInfrastructure';
export function InfrastructurePage() {
  const {
    servers,
    databases,
    loadBalancers,
    backups,
    autoScaling,
    disasterRecovery,
    metrics,
    scaleUp,
    scaleDown,
    triggerBackup,
    testDisasterRecovery,
    getSystemHealth
  } = useInfrastructure();
  const [activeTab, setActiveTab] = useState<'overview' | 'servers' | 'databases' | 'backups' | 'scaling'>('overview');
  const systemHealth = getSystemHealth();
  const latestMetrics = metrics[metrics.length - 1];
  const tabs = [{
    id: 'overview',
    label: 'Overview',
    icon: Activity
  }, {
    id: 'servers',
    label: 'Servers',
    icon: Server
  }, {
    id: 'databases',
    label: 'Databases',
    icon: Database
  }, {
    id: 'backups',
    label: 'Backups',
    icon: HardDrive
  }, {
    id: 'scaling',
    label: 'Auto-Scaling',
    icon: Zap
  }];
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Hero */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center">
                <Server className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                  Infrastructure
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                  System health and monitoring
                </p>
              </div>
            </div>
            <Badge className={systemHealth === 'healthy' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : systemHealth === 'degraded' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>
              {systemHealth.toUpperCase()}
            </Badge>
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
        {activeTab === 'overview' && latestMetrics && <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Active Servers
                  </p>
                  <Server className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {servers.filter(s => s.status === 'healthy').length}/
                  {servers.length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Healthy
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Response Time
                  </p>
                  <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {latestMetrics.averageResponseTime}ms
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Average
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Error Rate
                  </p>
                  <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {latestMetrics.errorRate.toFixed(2)}%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Last hour
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Active Users
                  </p>
                  <Activity className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {latestMetrics.activeUsers.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Online now
                </p>
              </Card>
            </div>

            {/* Load Balancers */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Load Balancers
              </h2>
              {loadBalancers.map(lb => <div key={lb.id} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {lb.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Algorithm: {lb.algorithm}
                      </p>
                    </div>
                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                      {lb.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">
                        Connections
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white">
                        {lb.activeConnections.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">
                        Requests/sec
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white">
                        {lb.requestsPerSecond}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">
                        Healthy Targets
                      </p>
                      <p className="font-bold text-green-600 dark:text-green-400">
                        {lb.healthyTargets}/{lb.totalTargets}
                      </p>
                    </div>
                  </div>
                </div>)}
            </Card>

            {/* Disaster Recovery */}
            {disasterRecovery && <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Shield className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    Disaster Recovery
                  </h2>
                  <Button onClick={testDisasterRecovery} size="sm" variant="outline">
                    Test DR Plan
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      RTO
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {disasterRecovery.rto} min
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      RPO
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {disasterRecovery.rpo} min
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Failover Region
                    </p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {disasterRecovery.failoverRegion}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Last Test
                    </p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {disasterRecovery.lastTest.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Card>}
          </div>}

        {/* Servers Tab */}
        {activeTab === 'servers' && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servers.map(server => <Card key={server.id} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {server.name}
                  </h3>
                  <Badge className={server.status === 'healthy' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : server.status === 'degraded' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>
                    {server.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Region: {server.region}
                </p>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">
                        CPU
                      </span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {server.cpu}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className={`h-full ${server.cpu > 80 ? 'bg-red-600' : server.cpu > 60 ? 'bg-yellow-600' : 'bg-green-600'}`} style={{
                  width: `${server.cpu}%`
                }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">
                        Memory
                      </span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {server.memory}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className={`h-full ${server.memory > 80 ? 'bg-red-600' : server.memory > 60 ? 'bg-yellow-600' : 'bg-green-600'}`} style={{
                  width: `${server.memory}%`
                }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">
                        Disk
                      </span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {server.disk}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600" style={{
                  width: `${server.disk}%`
                }} />
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Requests</p>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {server.requests}/s
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Uptime</p>
                    <p className="font-bold text-green-600 dark:text-green-400">
                      {server.uptime}%
                    </p>
                  </div>
                </div>
              </Card>)}
          </div>}

        {/* Databases Tab */}
        {activeTab === 'databases' && <div className="space-y-6">
            {databases.map(db => <Card key={db.id} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Database className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {db.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {db.type} • {db.region}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={db.type === 'primary' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}>
                      {db.type}
                    </Badge>
                    <Badge className={db.status === 'healthy' || db.status === 'replicating' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>
                      {db.status}
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">
                      Connections
                    </p>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {db.connections}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Size</p>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {db.size} GB
                    </p>
                  </div>
                  {db.replicationLag !== undefined && <div>
                      <p className="text-gray-500 dark:text-gray-400">
                        Replication Lag
                      </p>
                      <p className={`font-bold ${db.replicationLag > 5 ? 'text-red-600' : 'text-green-600'}`}>
                        {db.replicationLag}s
                      </p>
                    </div>}
                  {db.lastBackup && <div>
                      <p className="text-gray-500 dark:text-gray-400">
                        Last Backup
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white">
                        {db.lastBackup.toLocaleString()}
                      </p>
                    </div>}
                </div>
              </Card>)}
          </div>}

        {/* Backups Tab */}
        {activeTab === 'backups' && <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Backup Jobs
              </h2>
              <div className="flex gap-2">
                <Button onClick={() => triggerBackup('database')} size="sm">
                  Backup Database
                </Button>
                <Button onClick={() => triggerBackup('files')} size="sm" variant="outline">
                  Backup Files
                </Button>
              </div>
            </div>

            {backups.map(backup => <Card key={backup.id} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <HardDrive className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white capitalize">
                        {backup.type} Backup
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {backup.location}
                      </p>
                    </div>
                  </div>
                  <Badge className={backup.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : backup.status === 'running' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>
                    {backup.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Started</p>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {backup.startTime.toLocaleString()}
                    </p>
                  </div>
                  {backup.endTime && <div>
                      <p className="text-gray-500 dark:text-gray-400">
                        Duration
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white">
                        {Math.round((backup.endTime.getTime() - backup.startTime.getTime()) / 1000 / 60)}{' '}
                        min
                      </p>
                    </div>}
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Size</p>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {backup.size > 0 ? `${backup.size} MB` : 'Calculating...'}
                    </p>
                  </div>
                </div>
              </Card>)}
          </div>}

        {/* Auto-Scaling Tab */}
        {activeTab === 'scaling' && autoScaling && <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                  Auto-Scaling Configuration
                </h2>
                <Badge className={autoScaling.enabled ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}>
                  {autoScaling.enabled ? 'Enabled' : 'Disabled'}
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Current Instances
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {autoScaling.currentInstances}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Min Instances
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {autoScaling.minInstances}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Max Instances
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {autoScaling.maxInstances}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Target CPU
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {autoScaling.targetCPU}%
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Button onClick={scaleUp} disabled={autoScaling.currentInstances >= autoScaling.maxInstances}>
                  Scale Up
                </Button>
                <Button onClick={scaleDown} variant="outline" disabled={autoScaling.currentInstances <= autoScaling.minInstances}>
                  Scale Down
                </Button>
              </div>
            </Card>
          </div>}
      </main>

      <Footer />
    </div>;
}