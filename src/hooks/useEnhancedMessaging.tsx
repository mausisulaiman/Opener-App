import React, { useCallback, useEffect, useState, createElement } from 'react';
export interface MessageAttachment {
  id: string;
  type: 'contract' | 'rider' | 'photo' | 'document' | 'other';
  name: string;
  url: string;
  size: number;
  uploadedAt: Date;
  uploadedBy: string;
}
export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: Date;
  read: boolean;
  readAt?: Date;
  attachments?: MessageAttachment[];
}
export interface MessageThread {
  id: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
  typing?: {
    userId: string;
    userName: string;
  };
}
export interface MessageTemplate {
  id: string;
  name: string;
  content: string;
  category: 'booking' | 'logistics' | 'payment' | 'general';
  usageCount: number;
}
export function useEnhancedMessaging(userId: string, threadId?: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [threads, setThreads] = useState<MessageThread[]>([]);
  const [templates, setTemplates] = useState<MessageTemplate[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [otherUserTyping, setOtherUserTyping] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  // Load messages and templates
  useEffect(() => {
    loadMessages();
    loadTemplates();
    // Simulate real-time updates
    const interval = setInterval(() => {
      checkForNewMessages();
      checkTypingStatus();
    }, 2000);
    return () => clearInterval(interval);
  }, [threadId]);
  // Load messages for thread
  const loadMessages = () => {
    if (!threadId) return;
    const mockMessages: Message[] = [{
      id: '1',
      threadId,
      senderId: 'user-123',
      senderName: 'Sarah Chen',
      content: "Hi! I'm interested in the opening slot. Can you share the tech rider?",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      read: true,
      readAt: new Date(Date.now() - 1000 * 60 * 60)
    }, {
      id: '2',
      threadId,
      senderId: userId,
      senderName: 'You',
      content: "Sure! Here's our tech rider and stage plot.",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      read: true,
      readAt: new Date(Date.now() - 1000 * 60 * 15),
      attachments: [{
        id: 'att-1',
        type: 'rider',
        name: 'tech-rider-2024.pdf',
        url: '/files/tech-rider.pdf',
        size: 245000,
        uploadedAt: new Date(Date.now() - 1000 * 60 * 30),
        uploadedBy: userId
      }]
    }];
    setMessages(mockMessages);
  };
  // Load message templates
  const loadTemplates = () => {
    const mockTemplates: MessageTemplate[] = [{
      id: '1',
      name: 'Booking Confirmation',
      content: "Thanks for applying! We'd love to have you open for us. The show is confirmed for [DATE] at [VENUE]. Load-in is at [TIME].",
      category: 'booking',
      usageCount: 45
    }, {
      id: '2',
      name: 'Tech Rider Request',
      content: 'Could you please send over your tech rider and stage plot? We want to make sure we have everything you need.',
      category: 'logistics',
      usageCount: 32
    }, {
      id: '3',
      name: 'Payment Confirmation',
      content: 'Payment of $[AMOUNT] has been sent via [METHOD]. You should receive it within 1-3 business days. Let me know when it arrives!',
      category: 'payment',
      usageCount: 28
    }, {
      id: '4',
      name: 'Show Details',
      content: 'Here are the show details:\n\nDate: [DATE]\nVenue: [VENUE]\nLoad-in: [TIME]\nSoundcheck: [TIME]\nDoors: [TIME]\nSet time: [TIME]\n\nLooking forward to it!',
      category: 'logistics',
      usageCount: 52
    }, {
      id: '5',
      name: 'Thank You',
      content: "Thanks so much for an amazing performance! The crowd loved you. Let's definitely work together again soon.",
      category: 'general',
      usageCount: 67
    }];
    setTemplates(mockTemplates);
  };
  // Send message
  const sendMessage = async (content: string, attachments?: File[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      threadId: threadId || 'new',
      senderId: userId,
      senderName: 'You',
      content,
      timestamp: new Date(),
      read: false,
      attachments: attachments ? await uploadAttachments(attachments) : undefined
    };
    setMessages(prev => [...prev, newMessage]);
    stopTyping();
    // Simulate sending to backend
    await new Promise(resolve => setTimeout(resolve, 500));
    return newMessage;
  };
  // Upload attachments
  const uploadAttachments = async (files: File[]): Promise<MessageAttachment[]> => {
    const attachments: MessageAttachment[] = [];
    for (const file of files) {
      const attachmentId = `att-${Date.now()}-${Math.random()}`;
      // Simulate upload progress
      setUploadProgress(prev => ({
        ...prev,
        [attachmentId]: 0
      }));
      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setUploadProgress(prev => ({
          ...prev,
          [attachmentId]: progress
        }));
      }
      const attachment: MessageAttachment = {
        id: attachmentId,
        type: getFileType(file.name),
        name: file.name,
        url: URL.createObjectURL(file),
        size: file.size,
        uploadedAt: new Date(),
        uploadedBy: userId
      };
      attachments.push(attachment);
      setUploadProgress(prev => {
        const newProgress = {
          ...prev
        };
        delete newProgress[attachmentId];
        return newProgress;
      });
    }
    return attachments;
  };
  // Get file type from name
  const getFileType = (fileName: string): MessageAttachment['type'] => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (ext === 'pdf' && fileName.toLowerCase().includes('contract')) return 'contract';
    if (ext === 'pdf' && fileName.toLowerCase().includes('rider')) return 'rider';
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext || '')) return 'photo';
    if (['pdf', 'doc', 'docx'].includes(ext || '')) return 'document';
    return 'other';
  };
  // Mark message as read
  const markAsRead = async (messageId: string) => {
    setMessages(prev => prev.map(m => m.id === messageId ? {
      ...m,
      read: true,
      readAt: new Date()
    } : m));
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));
  };
  // Mark all messages as read
  const markAllAsRead = async () => {
    setMessages(prev => prev.map(m => ({
      ...m,
      read: true,
      readAt: new Date()
    })));
  };
  // Start typing indicator
  const startTyping = useCallback(() => {
    setIsTyping(true);
    // Broadcast typing status to other user
    // In production: socket.emit('typing', { threadId, userId })
  }, [threadId, userId]);
  // Stop typing indicator
  const stopTyping = useCallback(() => {
    setIsTyping(false);
    // Broadcast stop typing to other user
    // In production: socket.emit('stop-typing', { threadId, userId })
  }, [threadId, userId]);
  // Check for new messages (simulate real-time)
  const checkForNewMessages = () => {
    // In production: This would be handled by WebSocket
    // For demo, we'll simulate occasional new messages
    if (Math.random() > 0.95 && messages.length < 10) {
      const newMessage: Message = {
        id: Date.now().toString(),
        threadId: threadId || 'new',
        senderId: 'other-user',
        senderName: 'Sarah Chen',
        content: 'Sounds great! What time should I arrive for soundcheck?',
        timestamp: new Date(),
        read: false
      };
      setMessages(prev => [...prev, newMessage]);
    }
  };
  // Check typing status (simulate real-time)
  const checkTypingStatus = () => {
    // In production: This would be handled by WebSocket
    // For demo, we'll simulate occasional typing
    if (Math.random() > 0.97) {
      setOtherUserTyping('Sarah Chen');
      setTimeout(() => setOtherUserTyping(null), 3000);
    }
  };
  // Use template
  const useTemplate = (templateId: string, variables?: Record<string, string>) => {
    const template = templates.find(t => t.id === templateId);
    if (!template) return '';
    let content = template.content;
    // Replace variables
    if (variables) {
      Object.entries(variables).forEach(([key, value]) => {
        content = content.replace(`[${key.toUpperCase()}]`, value);
      });
    }
    // Update usage count
    setTemplates(prev => prev.map(t => t.id === templateId ? {
      ...t,
      usageCount: t.usageCount + 1
    } : t));
    return content;
  };
  // Create custom template
  const createTemplate = (name: string, content: string, category: MessageTemplate['category']) => {
    const newTemplate: MessageTemplate = {
      id: Date.now().toString(),
      name,
      content,
      category,
      usageCount: 0
    };
    setTemplates(prev => [...prev, newTemplate]);
    return newTemplate;
  };
  // Delete template
  const deleteTemplate = (templateId: string) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
  };
  // Get unread count
  const getUnreadCount = () => {
    return messages.filter(m => !m.read && m.senderId !== userId).length;
  };
  // Download attachment
  const downloadAttachment = (attachment: MessageAttachment) => {
    // In production: fetch from server
    const link = document.createElement('a');
    link.href = attachment.url;
    link.download = attachment.name;
    link.click();
  };
  return {
    messages,
    threads,
    templates,
    isTyping,
    otherUserTyping,
    uploadProgress,
    sendMessage,
    markAsRead,
    markAllAsRead,
    startTyping,
    stopTyping,
    useTemplate,
    createTemplate,
    deleteTemplate,
    getUnreadCount,
    downloadAttachment
  };
}