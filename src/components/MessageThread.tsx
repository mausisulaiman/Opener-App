import React from 'react';
import { Message } from '../data/mockMessages';
import { useAuth } from '../hooks/useAuth';
interface MessageThreadProps {
  messages: Message[];
}
export function MessageThread({
  messages
}: MessageThreadProps) {
  const {
    user
  } = useAuth();
  return <div className="space-y-4 p-4">
      {messages.map(message => {
      const isMe = message.senderId === user?.id;
      return <div key={message.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2 shadow-sm ${isMe ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-none border border-gray-100 dark:border-gray-700'}`}>
              <p className="text-sm">{message.content}</p>
              <p className={`text-[10px] mt-1 ${isMe ? 'text-indigo-200' : 'text-gray-400'}`}>
                {new Date(message.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit'
            })}
              </p>
            </div>
          </div>;
    })}
    </div>;
}