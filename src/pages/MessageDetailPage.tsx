import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { Header } from '../components/Header';
import { MessageThread } from '../components/MessageThread';
import { Button } from '../components/ui/Button';
import { useMessages } from '../hooks/useMessages';
import { useAuth } from '../hooks/useAuth';
export function MessageDetailPage() {
  const {
    threadId
  } = useParams<{
    threadId: string;
  }>();
  const {
    threads,
    getThreadMessages,
    sendMessage,
    markThreadAsRead
  } = useMessages();
  const {
    user
  } = useAuth();
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const thread = threads.find(t => t.id === threadId);
  const messages = threadId ? getThreadMessages(threadId) : [];
  useEffect(() => {
    if (threadId) {
      markThreadAsRead(threadId);
    }
  }, [threadId]);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages]);
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && threadId) {
      sendMessage(threadId, newMessage);
      setNewMessage('');
    }
  };
  if (!thread) return <div>Thread not found</div>;
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col h-[calc(100vh-64px)]">
        <div className="flex items-center mb-6">
          <Link to="/messages" className="mr-4 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              {user?.type === 'artist' ? thread.promoterName : thread.artistName}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {thread.venueName} •{' '}
              {thread.openingId ? 'Opening Act' : 'General Inquiry'}
            </p>
          </div>
        </div>

        <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900/50">
            <MessageThread messages={messages} />
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <form onSubmit={handleSend} className="flex gap-2">
              <input type="text" value={newMessage} onChange={e => setNewMessage(e.target.value)} placeholder="Type a message..." className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500" />
              <Button type="submit" disabled={!newMessage.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>;
}