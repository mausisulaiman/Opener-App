import React, { useEffect, useState, createContext, useContext } from 'react';
import { Message, MessageThread, mockMessages, mockThreads } from '../data/mockMessages';
import { useAuth } from './useAuth';
interface MessagesContextType {
  threads: MessageThread[];
  messages: Message[];
  unreadTotal: number;
  getThreadMessages: (threadId: string) => Message[];
  sendMessage: (threadId: string, content: string) => void;
  markThreadAsRead: (threadId: string) => void;
  createThread: (openingId: string, artistId: string, promoterId: string) => string;
}
const MessagesContext = createContext<MessagesContextType | undefined>(undefined);
export function MessagesProvider({
  children
}: {
  children: ReactNode;
}) {
  const {
    user
  } = useAuth();
  const [threads, setThreads] = useState<MessageThread[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  useEffect(() => {
    if (!user) {
      setThreads([]);
      setMessages([]);
      return;
    }
    // Filter threads where user is either artist or promoter
    const userThreads = mockThreads.filter(t => t.artistId === user.id || t.promoterId === user.id);
    setThreads(userThreads);
    setMessages(mockMessages);
  }, [user]);
  const unreadTotal = threads.reduce((acc, thread) => {
    // Only count unread if the last message wasn't sent by current user
    // In a real app, we'd check individual unread messages
    // Simplified logic: if unreadCount > 0 and user is recipient of last message
    // For mock data, we'll just sum unreadCount if user is involved
    return acc + thread.unreadCount;
  }, 0);
  const getThreadMessages = (threadId: string) => {
    return messages.filter(m => m.threadId === threadId).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  };
  const sendMessage = (threadId: string, content: string) => {
    if (!user) return;
    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      threadId,
      senderId: user.id,
      senderName: user.name,
      senderType: user.type,
      recipientId: 'other',
      content,
      timestamp: new Date().toISOString(),
      read: false
    };
    setMessages(prev => [...prev, newMessage]);
    // Update thread last message
    setThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          lastMessage: content,
          lastMessageTime: newMessage.timestamp,
          unreadCount: 0 // Reset for sender
        };
      }
      return t;
    }));
  };
  const markThreadAsRead = (threadId: string) => {
    setThreads(prev => prev.map(t => t.id === threadId ? {
      ...t,
      unreadCount: 0
    } : t));
  };
  const createThread = (openingId: string, artistId: string, promoterId: string) => {
    // Check if thread exists
    const existing = threads.find(t => t.openingId === openingId && t.artistId === artistId && t.promoterId === promoterId);
    if (existing) return existing.id;
    // Create new thread
    const newThread: MessageThread = {
      id: Math.random().toString(36).substr(2, 9),
      applicationId: 'temp',
      openingId,
      artistId,
      artistName: 'Artist Name',
      promoterId,
      promoterName: 'Promoter Name',
      venueName: 'Venue Name',
      lastMessage: 'Conversation started',
      lastMessageTime: new Date().toISOString(),
      unreadCount: 0
    };
    setThreads(prev => [newThread, ...prev]);
    return newThread.id;
  };
  return <MessagesContext.Provider value={{
    threads,
    messages,
    unreadTotal,
    getThreadMessages,
    sendMessage,
    markThreadAsRead,
    createThread
  }}>
      {children}
    </MessagesContext.Provider>;
}
export function useMessages() {
  const context = useContext(MessagesContext);
  if (context === undefined) {
    throw new Error('useMessages must be used within a MessagesProvider');
  }
  return context;
}