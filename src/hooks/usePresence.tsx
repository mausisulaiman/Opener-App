import React, { useCallback, useEffect, useState, useRef } from 'react';
export type PresenceStatus = 'online' | 'away' | 'busy' | 'offline';
export interface UserPresence {
  userId: string;
  status: PresenceStatus;
  lastSeen: Date;
  currentActivity?: string;
}
interface PresenceContextType {
  presenceMap: Map<string, UserPresence>;
  updatePresence: (userId: string, status: PresenceStatus, activity?: string) => void;
  subscribeToUser: (userId: string) => void;
  unsubscribeFromUser: (userId: string) => void;
}
/**
 * Presence System Hook
 *
 * Tracks online/offline status of users in real-time
 */
export function usePresence() {
  const [presenceMap, setPresenceMap] = useState<Map<string, UserPresence>>(new Map());
  const [currentStatus, setCurrentStatus] = useState<PresenceStatus>('online');
  const heartbeatInterval = useRef<NodeJS.Timeout>();
  const activityTimeout = useRef<NodeJS.Timeout>();
  const subscribedUsers = useRef<Set<string>>(new Set());
  /**
   * Update user's presence status
   */
  const updatePresence = useCallback((userId: string, status: PresenceStatus, activity?: string) => {
    setPresenceMap(prev => {
      const newMap = new Map(prev);
      newMap.set(userId, {
        userId,
        status,
        lastSeen: new Date(),
        currentActivity: activity
      });
      return newMap;
    });
  }, []);
  /**
   * Subscribe to a user's presence
   */
  const subscribeToUser = useCallback((userId: string) => {
    subscribedUsers.current.add(userId);
    // In production, this would establish a WebSocket connection
    // or subscribe to a real-time service
    console.log(`Subscribed to presence for user: ${userId}`);
  }, []);
  /**
   * Unsubscribe from a user's presence
   */
  const unsubscribeFromUser = useCallback((userId: string) => {
    subscribedUsers.current.delete(userId);
    console.log(`Unsubscribed from presence for user: ${userId}`);
  }, []);
  /**
   * Get presence for a specific user
   */
  const getUserPresence = useCallback((userId: string): UserPresence | undefined => {
    return presenceMap.get(userId);
  }, [presenceMap]);
  /**
   * Check if user is online
   */
  const isUserOnline = useCallback((userId: string): boolean => {
    const presence = presenceMap.get(userId);
    return presence?.status === 'online';
  }, [presenceMap]);
  /**
   * Get online users count
   */
  const getOnlineCount = useCallback((): number => {
    return Array.from(presenceMap.values()).filter(p => p.status === 'online').length;
  }, [presenceMap]);
  /**
   * Set current user's status
   */
  const setStatus = useCallback((status: PresenceStatus, activity?: string) => {
    setCurrentStatus(status);
    // In production, send to server
    console.log(`Status updated: ${status}`, activity);
  }, []);
  /**
   * Handle user activity (reset away timer)
   */
  const handleActivity = useCallback(() => {
    if (currentStatus === 'away') {
      setStatus('online');
    }
    // Clear existing timeout
    if (activityTimeout.current) {
      clearTimeout(activityTimeout.current);
    }
    // Set user to away after 5 minutes of inactivity
    activityTimeout.current = setTimeout(() => {
      setStatus('away');
    }, 5 * 60 * 1000);
  }, [currentStatus, setStatus]);
  /**
   * Initialize presence system
   */
  useEffect(() => {
    // Listen for user activity
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach(event => {
      window.addEventListener(event, handleActivity);
    });
    // Send heartbeat every 30 seconds
    heartbeatInterval.current = setInterval(() => {
      // In production, send heartbeat to server
      console.log('Heartbeat sent');
    }, 30 * 1000);
    // Handle page visibility changes
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setStatus('away');
      } else {
        setStatus('online');
        handleActivity();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    // Cleanup
    return () => {
      events.forEach(event => {
        window.removeEventListener(event, handleActivity);
      });
      if (heartbeatInterval.current) {
        clearInterval(heartbeatInterval.current);
      }
      if (activityTimeout.current) {
        clearTimeout(activityTimeout.current);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      // Set offline on unmount
      setStatus('offline');
    };
  }, [handleActivity, setStatus]);
  return {
    presenceMap,
    currentStatus,
    updatePresence,
    subscribeToUser,
    unsubscribeFromUser,
    getUserPresence,
    isUserOnline,
    getOnlineCount,
    setStatus
  };
}
/**
 * Hook to get presence for a specific user
 */
export function useUserPresence(userId: string) {
  const {
    presenceMap,
    subscribeToUser,
    unsubscribeFromUser
  } = usePresence();
  const [presence, setPresence] = useState<UserPresence | undefined>();
  useEffect(() => {
    subscribeToUser(userId);
    return () => unsubscribeFromUser(userId);
  }, [userId, subscribeToUser, unsubscribeFromUser]);
  useEffect(() => {
    setPresence(presenceMap.get(userId));
  }, [userId, presenceMap]);
  return presence;
}
/**
 * Hook to track typing indicators
 */
export function useTypingIndicator(threadId: string) {
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());
  const typingTimeout = useRef<Map<string, NodeJS.Timeout>>(new Map());
  const addTypingUser = useCallback((userId: string) => {
    setTypingUsers(prev => new Set(prev).add(userId));
    // Clear existing timeout
    const existingTimeout = typingTimeout.current.get(userId);
    if (existingTimeout) {
      clearTimeout(existingTimeout);
    }
    // Remove after 3 seconds of no activity
    const timeout = setTimeout(() => {
      setTypingUsers(prev => {
        const newSet = new Set(prev);
        newSet.delete(userId);
        return newSet;
      });
      typingTimeout.current.delete(userId);
    }, 3000);
    typingTimeout.current.set(userId, timeout);
  }, []);
  const removeTypingUser = useCallback((userId: string) => {
    setTypingUsers(prev => {
      const newSet = new Set(prev);
      newSet.delete(userId);
      return newSet;
    });
    const timeout = typingTimeout.current.get(userId);
    if (timeout) {
      clearTimeout(timeout);
      typingTimeout.current.delete(userId);
    }
  }, []);
  const startTyping = useCallback(() => {
    // In production, send typing event to server
    console.log(`Started typing in thread: ${threadId}`);
  }, [threadId]);
  const stopTyping = useCallback(() => {
    // In production, send stop typing event to server
    console.log(`Stopped typing in thread: ${threadId}`);
  }, [threadId]);
  useEffect(() => {
    return () => {
      // Cleanup all timeouts
      typingTimeout.current.forEach(timeout => clearTimeout(timeout));
      typingTimeout.current.clear();
    };
  }, []);
  return {
    typingUsers: Array.from(typingUsers),
    isTyping: typingUsers.size > 0,
    addTypingUser,
    removeTypingUser,
    startTyping,
    stopTyping
  };
}