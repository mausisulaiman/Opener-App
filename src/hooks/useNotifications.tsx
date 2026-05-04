import React, { useEffect, useState, createContext, useContext } from 'react';
import { Notification, mockNotifications } from '../data/mockNotifications';
import { useAuth } from './useAuth';
interface NotificationsContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
}
const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined);
export function NotificationsProvider({
  children
}: {
  children: ReactNode;
}) {
  const {
    user
  } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  useEffect(() => {
    // Filter notifications based on user type
    if (!user) {
      setNotifications([]);
      return;
    }
    // In a real app, this would be an API call
    // For now, filter mock notifications by user type
    const filtered = mockNotifications.filter(notification => {
      if (user.type === 'artist') {
        // Artists see: application updates, show reminders, new openings
        return ['application_accepted', 'application_denied', 'show_reminder', 'new_opening'].includes(notification.type);
      } else {
        // Promoters see: new applications
        return ['new_application'].includes(notification.type);
      }
    });
    setNotifications(filtered);
  }, [user]);
  const unreadCount = notifications.filter(n => !n.read).length;
  const markAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? {
      ...n,
      read: true
    } : n));
  };
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({
      ...n,
      read: true
    })));
  };
  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };
  return <NotificationsContext.Provider value={{
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    addNotification
  }}>
      {children}
    </NotificationsContext.Provider>;
}
export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationsProvider');
  }
  return context;
}