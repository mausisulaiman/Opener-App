import React from 'react';
interface TypingIndicatorProps {
  userName: string;
}
export function TypingIndicator({
  userName
}: TypingIndicatorProps) {
  return <div className="flex items-center gap-2 px-4 py-2">
      <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {userName} is typing
        </span>
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{
          animationDelay: '0ms'
        }} />
          <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{
          animationDelay: '150ms'
        }} />
          <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{
          animationDelay: '300ms'
        }} />
        </div>
      </div>
    </div>;
}