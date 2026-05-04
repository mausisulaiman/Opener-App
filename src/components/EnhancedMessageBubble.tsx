import React from 'react';
import { Check, CheckCheck, Download, FileText, Image, File } from 'lucide-react';
import { Message, MessageAttachment } from '../hooks/useEnhancedMessaging';
interface EnhancedMessageBubbleProps {
  message: Message;
  isOwn: boolean;
  onDownloadAttachment?: (attachment: MessageAttachment) => void;
}
export function EnhancedMessageBubble({
  message,
  isOwn,
  onDownloadAttachment
}: EnhancedMessageBubbleProps) {
  const getAttachmentIcon = (type: MessageAttachment['type']) => {
    switch (type) {
      case 'photo':
        return Image;
      case 'contract':
      case 'rider':
      case 'document':
        return FileText;
      default:
        return File;
    }
  };
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };
  return <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[70%] ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
        {!isOwn && <span className="text-xs text-gray-500 dark:text-gray-400 mb-1 px-3">
            {message.senderName}
          </span>}

        <div className={`rounded-2xl px-4 py-2 ${isOwn ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-sm'}`}>
          {message.content && <p className="text-sm whitespace-pre-wrap break-words">
              {message.content}
            </p>}

          {/* Attachments */}
          {message.attachments && message.attachments.length > 0 && <div className={`space-y-2 ${message.content ? 'mt-3' : ''}`}>
              {message.attachments.map(attachment => {
            const Icon = getAttachmentIcon(attachment.type);
            return <div key={attachment.id} className={`flex items-center gap-3 p-3 rounded-lg ${isOwn ? 'bg-indigo-700/50' : 'bg-white dark:bg-gray-700'}`}>
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {attachment.name}
                      </p>
                      <p className="text-xs opacity-75">
                        {formatFileSize(attachment.size)}
                      </p>
                    </div>
                    <button onClick={() => onDownloadAttachment?.(attachment)} className="hover:opacity-75 transition-opacity">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>;
          })}
            </div>}
        </div>

        {/* Timestamp and Read Receipt */}
        <div className="flex items-center gap-2 mt-1 px-3">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {formatTime(message.timestamp)}
          </span>
          {isOwn && <span className="text-gray-500 dark:text-gray-400">
              {message.read ? <CheckCheck className="w-4 h-4 text-blue-500" title={`Read ${message.readAt ? formatTime(message.readAt) : ''}`} /> : <Check className="w-4 h-4" title="Sent" />}
            </span>}
        </div>
      </div>
    </div>;
}