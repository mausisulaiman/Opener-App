import React, { useState } from 'react';
import { Share2, QrCode, Copy, Check, Users, Eye } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Setlist } from '../data/mockSetlists';
interface SetlistSharingProps {
  setlist: Setlist;
}
export function SetlistSharing({
  setlist
}: SetlistSharingProps) {
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeViewers, setActiveViewers] = useState(3); // Mock data
  const shareUrl = `https://opener.com/setlist/${setlist.id}/view`;
  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
            <Share2 className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
            Share Setlist
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Share live setlist with band & crew
          </p>
        </div>
        <div className="flex items-center text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full">
          <Eye className="w-4 h-4 mr-1" />
          {activeViewers} viewing now
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-600 dark:text-gray-300 truncate">
            {shareUrl}
          </div>
          <Button onClick={handleCopy} variant="outline" size="sm">
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </Button>
        </div>

        <div className="flex gap-2">
          <Button onClick={() => setShowQR(!showQR)} variant={showQR ? 'primary' : 'outline'} fullWidth>
            <QrCode className="w-4 h-4 mr-2" />
            {showQR ? 'Hide QR Code' : 'Show QR Code'}
          </Button>
        </div>

        {showQR && <div className="flex justify-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            {/* Placeholder for QR Code */}
            <div className="w-48 h-48 bg-gray-900 flex items-center justify-center text-white rounded-lg">
              <QrCode className="w-16 h-16" />
            </div>
          </div>}

        <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3 flex items-center">
            <Users className="w-4 h-4 mr-2" />
            Band Access
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">
                Alex Turner (Vocals)
              </span>
              <span className="text-green-600 text-xs">Online</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">
                Matt Helders (Drums)
              </span>
              <span className="text-green-600 text-xs">Online</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">
                Jamie Cook (Guitar)
              </span>
              <span className="text-gray-400 text-xs">Offline</span>
            </div>
          </div>
        </div>
      </div>
    </Card>;
}