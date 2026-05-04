import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Circle } from 'lucide-react';
import { Header } from '../components/Header';
import { useMessages } from '../hooks/useMessages';
import { useAuth } from '../hooks/useAuth';
import { Footer } from '../components/Footer';
export function MessagesPage() {
  const {
    threads
  } = useMessages();
  const {
    user
  } = useAuth();
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Messages
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Your conversations with{' '}
            {user?.type === 'artist' ? 'promoters' : 'artists'}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
          {threads.length > 0 ? <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {threads.map(thread => <Link key={thread.id} to={`/messages/${thread.id}`} className="block p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-lg">
                        {user?.type === 'artist' ? thread.promoterName[0] : thread.artistName[0]}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                          {user?.type === 'artist' ? thread.promoterName : thread.artistName}
                          <span className="ml-2 text-xs font-normal text-gray-500 dark:text-gray-400">
                            • {thread.venueName}
                          </span>
                        </h3>
                        <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap ml-2">
                          {new Date(thread.lastMessageTime).toLocaleDateString()}
                        </span>
                      </div>
                      <p className={`text-sm mt-1 truncate ${thread.unreadCount > 0 ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                        {thread.lastMessage}
                      </p>
                    </div>
                    {thread.unreadCount > 0 && <div className="flex-shrink-0">
                        <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-indigo-600 rounded-full">
                          {thread.unreadCount}
                        </span>
                      </div>}
                  </div>
                </Link>)}
            </div> : <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No messages yet
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Start a conversation by applying to an opening or accepting an
                applicant.
              </p>
            </div>}
        </div>
      </main>

      <Footer />
    </div>;
}