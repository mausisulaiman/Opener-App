import React, { useState } from 'react';
import { X, Instagram, Music2, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShare: (platform: 'instagram' | 'tiktok', content: any) => Promise<boolean>;
  showData: {
    venue: string;
    date: string;
    headliner: string;
  };
}
export function SocialShareModal({
  isOpen,
  onClose,
  onShare,
  showData
}: SocialShareModalProps) {
  const [selectedPlatforms, setSelectedPlatforms] = useState<('instagram' | 'tiktok')[]>([]);
  const [caption, setCaption] = useState(`Excited to announce I'll be opening for ${showData.headliner} at ${showData.venue} on ${showData.date}! 🎸✨\n\n#livemusic #concert #opener`);
  const [isSharing, setIsSharing] = useState(false);
  const [shared, setShared] = useState(false);
  const togglePlatform = (platform: 'instagram' | 'tiktok') => {
    setSelectedPlatforms(prev => prev.includes(platform) ? prev.filter(p => p !== platform) : [...prev, platform]);
  };
  const handleShare = async () => {
    if (selectedPlatforms.length === 0) return;
    setIsSharing(true);
    for (const platform of selectedPlatforms) {
      await onShare(platform, {
        text: caption
      });
    }
    setIsSharing(false);
    setShared(true);
  };
  if (!isOpen) return null;
  if (shared) {
    return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Posted Successfully!
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your show announcement has been shared to{' '}
            {selectedPlatforms.join(' and ')}
          </p>
          <Button onClick={onClose} fullWidth>
            Done
          </Button>
        </Card>
      </div>;
  }
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                Share to Social Media
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Announce your upcoming show
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Platform Selection */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">
              Select Platforms
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => togglePlatform('instagram')} className={`p-4 border-2 rounded-xl transition-all ${selectedPlatforms.includes('instagram') ? 'border-pink-500 bg-pink-50 dark:bg-pink-950/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <Instagram className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900 dark:text-white">
                      Instagram
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Feed + Story
                    </p>
                  </div>
                  {selectedPlatforms.includes('instagram') && <CheckCircle2 className="w-5 h-5 text-pink-500 ml-auto" />}
                </div>
              </button>

              <button onClick={() => togglePlatform('tiktok')} className={`p-4 border-2 rounded-xl transition-all ${selectedPlatforms.includes('tiktok') ? 'border-black dark:border-white bg-gray-50 dark:bg-gray-800' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black dark:bg-white rounded-xl flex items-center justify-center">
                    <Music2 className="w-5 h-5 text-white dark:text-black" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900 dark:text-white">
                      TikTok
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Video post
                    </p>
                  </div>
                  {selectedPlatforms.includes('tiktok') && <CheckCircle2 className="w-5 h-5 text-black dark:text-white ml-auto" />}
                </div>
              </button>
            </div>
          </div>

          {/* Caption */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Caption
            </label>
            <textarea value={caption} onChange={e => setCaption(e.target.value)} rows={6} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="Write your caption..." />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {caption.length} characters
            </p>
          </div>

          {/* Preview */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              Preview
            </h4>
            <div className="aspect-square bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white p-8">
              <div className="text-center">
                <p className="text-2xl font-bold mb-2">{showData.headliner}</p>
                <p className="text-lg">{showData.venue}</p>
                <p className="text-sm opacity-90 mt-2">{showData.date}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} fullWidth>
              Cancel
            </Button>
            <Button onClick={handleShare} disabled={selectedPlatforms.length === 0 || isSharing} fullWidth className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none">
              {isSharing ? 'Sharing...' : `Share to ${selectedPlatforms.length} platform${selectedPlatforms.length !== 1 ? 's' : ''}`}
            </Button>
          </div>
        </div>
      </Card>
    </div>;
}