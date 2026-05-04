import React, { useEffect, useState } from 'react';
export interface Notification {
  id: string;
  type: 'application' | 'booking' | 'payment' | 'message' | 'review' | 'system';
  category: 'urgent' | 'important' | 'normal' | 'low';
  title: string;
  message: string;
  link?: string;
  read: boolean;
  archived: boolean;
  createdAt: Date;
  data?: any;
}
export interface NotificationPreferences {
  email: {
    applications: boolean;
    bookings: boolean;
    payments: boolean;
    messages: boolean;
    reviews: boolean;
    marketing: boolean;
    digest: 'none' | 'daily' | 'weekly';
    digestTime: string; // "09:00"
  };
  push: {
    applications: boolean;
    bookings: boolean;
    payments: boolean;
    messages: boolean;
    reviews: boolean;
    urgent: boolean;
  };
  sms: {
    enabled: boolean;
    phoneNumber?: string;
    verified: boolean;
    urgentOnly: boolean;
    applications: boolean;
    bookings: boolean;
    payments: boolean;
  };
  inApp: {
    sound: boolean;
    desktop: boolean;
    badge: boolean;
  };
}
export interface DigestEmail {
  id: string;
  frequency: 'daily' | 'weekly';
  scheduledFor: Date;
  sentAt?: Date;
  notifications: Notification[];
  status: 'pending' | 'sent' | 'failed';
}
const DEFAULT_PREFERENCES: NotificationPreferences = {
  email: {
    applications: true,
    bookings: true,
    payments: true,
    messages: true,
    reviews: true,
    marketing: false,
    digest: 'daily',
    digestTime: '09:00'
  },
  push: {
    applications: true,
    bookings: true,
    payments: true,
    messages: true,
    reviews: false,
    urgent: true
  },
  sms: {
    enabled: false,
    verified: false,
    urgentOnly: true,
    applications: false,
    bookings: true,
    payments: true
  },
  inApp: {
    sound: true,
    desktop: true,
    badge: true
  }
};
export function useEnhancedNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [preferences, setPreferences] = useState<NotificationPreferences>(DEFAULT_PREFERENCES);
  const [unreadCount, setUnreadCount] = useState(0);
  const [pushPermission, setPushPermission] = useState<NotificationPermission>('default');
  // Initialize
  useEffect(() => {
    loadNotifications();
    loadPreferences();
    checkPushPermission();
    requestBrowserPushPermission();
  }, []);
  // Update unread count
  useEffect(() => {
    const count = notifications.filter(n => !n.read && !n.archived).length;
    setUnreadCount(count);
    // Update badge
    if (preferences.inApp.badge && 'setAppBadge' in navigator) {
      ;
      (navigator as any).setAppBadge(count);
    }
  }, [notifications, preferences.inApp.badge]);
  // Load notifications
  const loadNotifications = () => {
    // Mock data - in production, fetch from API
    const mockNotifications: Notification[] = [{
      id: '1',
      type: 'application',
      category: 'important',
      title: 'New Application',
      message: 'Sarah Chen applied to your opening at The Roxy Theatre',
      link: '/opening/123/applicants',
      read: false,
      archived: false,
      createdAt: new Date(Date.now() - 1000 * 60 * 30) // 30 min ago
    }, {
      id: '2',
      type: 'booking',
      category: 'urgent',
      title: 'Booking Confirmed',
      message: 'Your show at The Troubadour is confirmed for March 15',
      link: '/bookings/456',
      read: false,
      archived: false,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2) // 2 hours ago
    }, {
      id: '3',
      type: 'payment',
      category: 'important',
      title: 'Payment Received',
      message: 'You received $500 for your show at The Echo',
      link: '/payments',
      read: true,
      archived: false,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24) // 1 day ago
    }];
    setNotifications(mockNotifications);
  };
  // Load preferences
  const loadPreferences = () => {
    const stored = localStorage.getItem('notification_preferences');
    if (stored) {
      setPreferences(JSON.parse(stored));
    }
  };
  // Save preferences
  const savePreferences = (newPreferences: NotificationPreferences) => {
    setPreferences(newPreferences);
    localStorage.setItem('notification_preferences', JSON.stringify(newPreferences));
  };
  // Check browser push permission
  const checkPushPermission = () => {
    if ('Notification' in window) {
      setPushPermission(Notification.permission);
    }
  };
  // Request browser push permission
  const requestBrowserPushPermission = async () => {
    if (!('Notification' in window)) return false;
    if (Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      setPushPermission(permission);
      return permission === 'granted';
    }
    return Notification.permission === 'granted';
  };
  // Send browser push notification
  const sendBrowserPush = (notification: Notification) => {
    if (Notification.permission === 'granted' && preferences.push[notification.type as keyof typeof preferences.push]) {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/logo.png',
        badge: '/badge.png',
        tag: notification.id,
        requireInteraction: notification.category === 'urgent'
      });
    }
  };
  // Send SMS notification
  const sendSMS = async (notification: Notification) => {
    if (!preferences.sms.enabled || !preferences.sms.verified) return;
    // Only send if category matches preferences
    if (preferences.sms.urgentOnly && notification.category !== 'urgent') return;
    if (!preferences.sms[notification.type as keyof typeof preferences.sms]) return;
    // Simulate SMS API call
    console.log(`Sending SMS to ${preferences.sms.phoneNumber}: ${notification.message}`);
    // In production, use Twilio or similar
    // await fetch('/api/sms/send', {
    //   method: 'POST',
    //   body: JSON.stringify({
    //     to: preferences.sms.phoneNumber,
    //     message: `${notification.title}: ${notification.message}`,
    //   }),
    // });
  };
  // Create notification
  const createNotification = async (type: Notification['type'], category: Notification['category'], title: string, message: string, link?: string, data?: any) => {
    const notification: Notification = {
      id: Date.now().toString(),
      type,
      category,
      title,
      message,
      link,
      read: false,
      archived: false,
      createdAt: new Date(),
      data
    };
    setNotifications(prev => [notification, ...prev]);
    // Send browser push if enabled
    if (preferences.push[type as keyof typeof preferences.push]) {
      sendBrowserPush(notification);
    }
    // Send SMS if urgent and enabled
    if (category === 'urgent' && preferences.sms.enabled) {
      await sendSMS(notification);
    }
    // Play sound if enabled
    if (preferences.inApp.sound) {
      playNotificationSound();
    }
    return notification;
  };
  // Mark as read
  const markAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? {
      ...n,
      read: true
    } : n));
  };
  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({
      ...n,
      read: true
    })));
  };
  // Archive notification
  const archiveNotification = (notificationId: string) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? {
      ...n,
      archived: true
    } : n));
  };
  // Delete notification
  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };
  // Clear all notifications
  const clearAll = () => {
    setNotifications([]);
  };
  // Get filtered notifications
  const getNotifications = (filters?: {
    type?: Notification['type'];
    read?: boolean;
    archived?: boolean;
  }) => {
    let filtered = notifications;
    if (filters?.type) {
      filtered = filtered.filter(n => n.type === filters.type);
    }
    if (filters?.read !== undefined) {
      filtered = filtered.filter(n => n.read === filters.read);
    }
    if (filters?.archived !== undefined) {
      filtered = filtered.filter(n => n.archived === filters.archived);
    }
    return filtered;
  };
  // Generate digest email
  const generateDigest = (frequency: 'daily' | 'weekly'): DigestEmail => {
    const now = new Date();
    const cutoff = frequency === 'daily' ? new Date(now.getTime() - 24 * 60 * 60 * 1000) : new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const digestNotifications = notifications.filter(n => n.createdAt >= cutoff && !n.archived);
    return {
      id: Date.now().toString(),
      frequency,
      scheduledFor: now,
      notifications: digestNotifications,
      status: 'pending'
    };
  };
  // Verify SMS phone number
  const verifySMSNumber = async (phoneNumber: string, code: string): Promise<boolean> => {
    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    setPreferences(prev => ({
      ...prev,
      sms: {
        ...prev.sms,
        phoneNumber,
        verified: true
      }
    }));
    return true;
  };
  // Play notification sound
  const playNotificationSound = () => {
    const audio = new Audio('/notification.mp3');
    audio.volume = 0.5;
    audio.play().catch(() => {
      // Ignore errors (e.g., user hasn't interacted with page yet)
    });
  };
  return {
    notifications,
    preferences,
    unreadCount,
    pushPermission,
    createNotification,
    markAsRead,
    markAllAsRead,
    archiveNotification,
    deleteNotification,
    clearAll,
    getNotifications,
    savePreferences,
    requestBrowserPushPermission,
    generateDigest,
    verifySMSNumber
  };
}