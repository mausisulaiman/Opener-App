import React, { useState } from 'react';
import { LayoutDashboard, Users, Flag, DollarSign, Headphones, AlertTriangle, TrendingUp, TrendingDown, Activity, Eye, Ban, CheckCircle, XCircle, Clock, MessageSquare } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useAdminDashboard } from '../hooks/useAdminDashboard';
export function AdminDashboardPage() {
  const {
    metrics,
    revenueMetrics,
    users,
    contentFlags,
    supportTickets,
    fraudAlerts,
    suspendUser,
    banUser,
    verifyUser,
    reviewFlag,
    assignTicket,
    investigateFraud
  } = useAdminDashboard();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'moderation' | 'revenue' | 'support' | 'fraud'>('overview');
  const tabs = [{
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard
  }, {
    id: 'users',
    label: 'Users',
    icon: Users
  }, {
    id: 'moderation',
    label: 'Moderation',
    icon: Flag
  }, {
    id: 'revenue',
    label: 'Revenue',
    icon: DollarSign
  }, {
    id: 'support',
    label: 'Support',
    icon: Headphones
  }, {
    id: 'fraud',
    label: 'Fraud',
    icon: AlertTriangle
  }];
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Admin Dashboard
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage platform operations and monitor metrics
              </p>
            </div>
            <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
              Admin Access
            </Badge>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map(tab => {
            const Icon = tab.icon;
            return <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${activeTab === tab.id ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'}`}>
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {tab.id === 'moderation' && contentFlags.filter(f => f.status === 'pending').length > 0 && <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                        {contentFlags.filter(f => f.status === 'pending').length}
                      </Badge>}
                  {tab.id === 'support' && supportTickets.filter(t => t.status === 'open').length > 0 && <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                        {supportTickets.filter(t => t.status === 'open').length}
                      </Badge>}
                  {tab.id === 'fraud' && fraudAlerts.filter(a => a.status === 'new').length > 0 && <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                        {fraudAlerts.filter(a => a.status === 'new').length}
                      </Badge>}
                </button>;
          })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && metrics && revenueMetrics && <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Total Users
                  </p>
                  <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {formatNumber(metrics.users.total)}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600">
                    +{metrics.users.new} this month
                  </span>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    MRR
                  </p>
                  <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(revenueMetrics.mrr)}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600">
                    +{revenueMetrics.mrrGrowth}% growth
                  </span>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Active Bookings
                  </p>
                  <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {formatNumber(metrics.bookings.pending)}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  {formatNumber(metrics.bookings.completed)} completed
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Churn Rate
                  </p>
                  <TrendingDown className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {revenueMetrics.churnRate}%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  LTV/CAC: {revenueMetrics.ltvCacRatio.toFixed(1)}x
                </p>
              </Card>
            </div>

            {/* Revenue Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Revenue by Source
                </h3>
                <div className="space-y-3">
                  {Object.entries(revenueMetrics.bySource).map(([source, amount]) => <div key={source} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 dark:text-gray-300 capitalize">
                          {source.replace('_', ' ')}
                        </span>
                        <span className="font-bold text-gray-900 dark:text-white">
                          {formatCurrency(amount)}
                        </span>
                      </div>)}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  User Distribution
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Artists
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {formatNumber(metrics.users.artists)} (
                      {(metrics.users.artists / metrics.users.total * 100).toFixed(1)}
                      %)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Promoters
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {formatNumber(metrics.users.promoters)} (
                      {(metrics.users.promoters / metrics.users.total * 100).toFixed(1)}
                      %)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Active Users
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {formatNumber(metrics.users.active)} (
                      {(metrics.users.active / metrics.users.total * 100).toFixed(1)}
                      %)
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>}

        {/* Users Tab */}
        {activeTab === 'users' && <div className="space-y-4">
            {users.map(user => <Card key={user.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {user.name}
                      </h3>
                      <Badge className={user.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : user.status === 'suspended' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>
                        {user.status}
                      </Badge>
                      {user.verified && <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>}
                      {user.riskScore > 70 && <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          High Risk ({user.riskScore})
                        </Badge>}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {user.email} • {user.type} • Joined{' '}
                      {user.createdAt.toLocaleDateString()}
                    </p>
                    <div className="flex items-center gap-6 text-sm">
                      <span className="text-gray-700 dark:text-gray-300">
                        <strong>{user.totalBookings}</strong> bookings
                      </span>
                      <span className="text-gray-700 dark:text-gray-300">
                        <strong>{formatCurrency(user.totalRevenue)}</strong>{' '}
                        revenue
                      </span>
                      <span className="text-gray-700 dark:text-gray-300">
                        <strong>{user.flagCount}</strong> flags
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {user.status === 'active' && !user.verified && <Button size="sm" onClick={() => verifyUser(user.id)}>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Verify
                      </Button>}
                    {user.status === 'active' && <Button size="sm" variant="outline" onClick={() => suspendUser(user.id, 'Manual suspension')}>
                        <Clock className="w-4 h-4 mr-2" />
                        Suspend
                      </Button>}
                    {user.status === 'active' && <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" onClick={() => banUser(user.id, 'Manual ban')}>
                        <Ban className="w-4 h-4 mr-2" />
                        Ban
                      </Button>}
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </div>
                </div>
              </Card>)}
          </div>}

        {/* Moderation Tab */}
        {activeTab === 'moderation' && <div className="space-y-4">
            {contentFlags.map(flag => <Card key={flag.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className={flag.priority === 'critical' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : flag.priority === 'high' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : flag.priority === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}>
                        {flag.priority.toUpperCase()}
                      </Badge>
                      <Badge variant="outline">{flag.contentType}</Badge>
                      <Badge variant="outline">{flag.reason}</Badge>
                    </div>
                    <p className="text-sm text-gray-900 dark:text-white font-medium mb-2">
                      {flag.description}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Reported {flag.createdAt.toLocaleString()} • Content ID:{' '}
                      {flag.contentId}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => reviewFlag(flag.id, 'content_removed', 'Content removed')}>
                      Remove Content
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => reviewFlag(flag.id, 'warning', 'Warning issued')}>
                      Warn User
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      Review
                    </Button>
                  </div>
                </div>
              </Card>)}
          </div>}

        {/* Support Tab */}
        {activeTab === 'support' && <div className="space-y-4">
            {supportTickets.map(ticket => <Card key={ticket.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {ticket.subject}
                      </h3>
                      <Badge className={ticket.status === 'open' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : ticket.status === 'in_progress' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'}>
                        {ticket.status.replace('_', ' ')}
                      </Badge>
                      <Badge className={ticket.priority === 'urgent' ? 'bg-red-100 text-red-700' : ticket.priority === 'high' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'}>
                        {ticket.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      From: {ticket.userName} • {ticket.category} •{' '}
                      {ticket.createdAt.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-900 dark:text-white">
                      {ticket.message}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {!ticket.assignedTo && <Button size="sm" onClick={() => assignTicket(ticket.id, 'admin-1')}>
                        Assign to Me
                      </Button>}
                    <Button size="sm" variant="outline">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Respond
                    </Button>
                  </div>
                </div>
                {ticket.responses.length > 0 && <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                      {ticket.responses.length} response(s)
                    </p>
                  </div>}
              </Card>)}
          </div>}

        {/* Fraud Tab */}
        {activeTab === 'fraud' && <div className="space-y-4">
            {fraudAlerts.map(alert => <Card key={alert.id} className="p-6 border-2 border-red-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {alert.userName}
                      </h3>
                      <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                        Risk: {alert.riskScore}
                      </Badge>
                      <Badge className={alert.severity === 'critical' ? 'bg-red-600 text-white' : alert.severity === 'high' ? 'bg-orange-600 text-white' : 'bg-yellow-600 text-white'}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-900 dark:text-white font-medium mb-2">
                      {alert.type.replace('_', ' ').toUpperCase()}:{' '}
                      {alert.description}
                    </p>
                    <div className="mb-3">
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Indicators:
                      </p>
                      <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300">
                        {alert.indicators.map((indicator, i) => <li key={i}>{indicator}</li>)}
                      </ul>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Detected {alert.createdAt.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {alert.status === 'new' && <Button size="sm" onClick={() => investigateFraud(alert.id, 'admin-1')}>
                        Investigate
                      </Button>}
                    <Button size="sm" variant="outline" className="text-red-600">
                      <Ban className="w-4 h-4 mr-2" />
                      Ban User
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>)}
          </div>}
      </div>
    </div>;
}