import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bell, Check, Archive, Trash2, Settings, Filter, CheckCheck, Mail, MessageSquare, DollarSign, FileText, Star, AlertCircle } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useEnhancedNotifications } from '../hooks/useEnhancedNotifications';
export function NotificationCenterPage() {
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    archiveNotification,
    deleteNotification,
    getNotifications
  } = useEnhancedNotifications();
  const [filter, setFilter] = useState<'all' | 'unread' | 'archived'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const filteredNotifications = getNotifications({
    read: filter === 'unread' ? false : undefined,
    archived: filter === 'archived' ? true : false,
    type: typeFilter !== 'all' ? typeFilter as any : undefined
  });
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'application':
        return FileText;
      case 'booking':
        return CheckCheck;
      case 'payment':
        return DollarSign;
      case 'message':
        return MessageSquare;
      case 'review':
        return Star;
      default:
        return Bell;
    }
  };
  const getNotificationColor = (category: string) => {
    switch (category) {
      case 'urgent':
        return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20';
      case 'important':
        return 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/20';
      case 'normal':
        return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50';
    }
  };
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center">
              <Bell className="w-10 h-10 mr-3 text-indigo-600 dark:text-indigo-400" />
              Notifications
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All caught up!'}
            </p>
          </div>
          <div className="flex gap-2">
            {unreadCount > 0 && <Button onClick={markAllAsRead} variant="outline" size="sm">
                <CheckCheck className="w-4 h-4 mr-2" />
                Mark all read
              </Button>}
            <Link to="/settings/notifications">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex gap-2">
            <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
              All
            </button>
            <button onClick={() => setFilter('unread')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'unread' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
              Unread {unreadCount > 0 && `(${unreadCount})`}
            </button>
            <button onClick={() => setFilter('archived')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'archived' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
              Archived
            </button>
          </div>

          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm">
            <option value="all">All Types</option>
            <option value="application">Applications</option>
            <option value="booking">Bookings</option>
            <option value="payment">Payments</option>
            <option value="message">Messages</option>
            <option value="review">Reviews</option>
            <option value="system">System</option>
          </select>
        </div>

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? <Card className="p-12 text-center">
            <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              No notifications
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {filter === 'unread' ? "You're all caught up!" : filter === 'archived' ? 'No archived notifications' : 'Check back later for updates'}
            </p>
          </Card> : <div className="space-y-2">
            {filteredNotifications.map(notification => {
          const Icon = getNotificationIcon(notification.type);
          const colorClass = getNotificationColor(notification.category);
          return <Card key={notification.id} className={`p-4 transition-all hover:shadow-md ${!notification.read ? 'border-l-4 border-l-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/10' : ''}`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                            {notification.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {notification.message}
                          </p>
                        </div>
                        {notification.category === 'urgent' && <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 flex-shrink-0">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Urgent
                          </Badge>}
                      </div>

                      <div className="flex items-center gap-4 mt-3">
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {formatTime(notification.createdAt)}
                        </span>

                        <div className="flex items-center gap-2">
                          {!notification.read && <button onClick={() => markAsRead(notification.id)} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
                              Mark read
                            </button>}
                          {notification.link && <Link to={notification.link} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
                              View details
                            </Link>}
                          <button onClick={() => archiveNotification(notification.id)} className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                            <Archive className="w-4 h-4" />
                          </button>
                          <button onClick={() => deleteNotification(notification.id)} className="text-xs text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>;
        })}
          </div>}
      </main>

      <Footer />
    </div>;
}