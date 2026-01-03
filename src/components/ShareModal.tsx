import React, { useState, Component } from 'react';
import { X, Copy, Check, Facebook, Twitter, Linkedin, Mail, Link as LinkIcon } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
  description: string;
  type: 'opening' | 'profile';
}
export function ShareModal({
  isOpen,
  onClose,
  url,
  title,
  description,
  type
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  if (!isOpen) return null;
  const shareUrl = `${window.location.origin}${url}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description);
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${encodedUrl}`
  };
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <Card className="relative w-full max-w-md p-6 animate-scale-in">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Share {type === 'opening' ? 'Opening' : 'Profile'}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
        </div>

        {/* Social Share Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1877F2] text-white hover:bg-[#166FE5] transition-all duration-200 font-medium">
            <Facebook className="w-5 h-5" />
            Facebook
          </a>
          <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1DA1F2] text-white hover:bg-[#1A94DA] transition-all duration-200 font-medium">
            <Twitter className="w-5 h-5" />
            Twitter
          </a>
          <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0A66C2] text-white hover:bg-[#095196] transition-all duration-200 font-medium">
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
          <a href={shareLinks.email} className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gray-600 text-white hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 transition-all duration-200 font-medium">
            <Mail className="w-5 h-5" />
            Email
          </a>
        </div>

        {/* Copy Link */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Or copy link
          </label>
          <div className="flex gap-2">
            <input type="text" value={shareUrl} readOnly className="flex-1 px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm" />
            <Button onClick={copyToClipboard} variant={copied ? 'secondary' : 'primary'} className="flex items-center gap-2">
              {copied ? <>
                  <Check className="w-4 h-4" />
                  Copied!
                </> : <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>}
            </Button>
          </div>
        </div>
      </Card>
    </div>;
}