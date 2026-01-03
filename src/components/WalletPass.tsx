import React from 'react';
import { QrCode, Download, Share2 } from 'lucide-react';
import { Button } from './ui/Button';
import { useWalletPass } from '../hooks/useWalletPass';
interface WalletPassProps {
  show: {
    id: string;
    title: string;
    venue: string;
    date: string;
    time: string;
    address: string;
  };
  user: {
    id: string;
    name: string;
  };
}
export function WalletPass({
  show,
  user
}: WalletPassProps) {
  const {
    addToAppleWallet,
    addToGoogleWallet,
    isGenerating,
    platform
  } = useWalletPass();
  const handleAddToWallet = () => {
    const data = {
      eventName: show.title,
      venueName: show.venue,
      date: show.date,
      time: show.time,
      address: show.address,
      ticketId: `${show.id}-${user.id}`
    };
    if (platform === 'apple') {
      addToAppleWallet(data);
    } else if (platform === 'google') {
      addToGoogleWallet(data);
    } else {
      // Desktop or unknown - show both or default
      addToAppleWallet(data);
    }
  };
  return <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 max-w-sm mx-auto">
      {/* Pass Header */}
      <div className="bg-indigo-600 p-4 text-white">
        <div className="flex justify-between items-start mb-4">
          <span className="font-bold tracking-wider text-indigo-200 text-xs">
            OPENER PASS
          </span>
          <span className="font-bold text-lg">VIP ACCESS</span>
        </div>
        <h2 className="text-2xl font-bold leading-tight mb-1">{show.title}</h2>
        <p className="text-indigo-100">{show.venue}</p>
      </div>

      {/* Pass Body */}
      <div className="p-6 relative">
        {/* Cutout circles */}
        <div className="absolute top-0 left-0 w-6 h-6 bg-gray-50 dark:bg-gray-900 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-0 right-0 w-6 h-6 bg-gray-50 dark:bg-gray-900 rounded-full translate-x-1/2 -translate-y-1/2"></div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              Date
            </p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {new Date(show.date).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              Time
            </p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {show.time}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              Load In
            </p>
            <p className="font-semibold text-gray-900 dark:text-white">
              6:00 PM
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              Artist
            </p>
            <p className="font-semibold text-gray-900 dark:text-white truncate">
              {user.name}
            </p>
          </div>
        </div>

        {/* QR Code Area */}
        <div className="flex flex-col items-center justify-center py-4 border-t border-dashed border-gray-200 dark:border-gray-700">
          <div className="bg-white p-2 rounded-lg mb-2">
            <QrCode className="w-32 h-32 text-black" />
          </div>
          <p className="text-xs text-gray-400 font-mono">{`TICKET-${show.id}-${user.id}`}</p>
        </div>

        {/* Add to Wallet Button */}
        <div className="mt-6">
          <Button fullWidth onClick={handleAddToWallet} disabled={isGenerating} className="bg-black hover:bg-gray-900 text-white flex items-center justify-center gap-2">
            {isGenerating ? 'Generating Pass...' : <>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M19.6 10.2c-.6.6-1 .8-1.5.8s-.9-.2-1.5-.8c-1.1-1.1-2.2-2.2-3.3-3.3-.6-.6-.8-1-.8-1.5s.2-.9.8-1.5c1.1-1.1 2.2-2.2 3.3-3.3.6-.6 1-.8 1.5-.8s.9.2 1.5.8c1.1 1.1 2.2 2.2 3.3 3.3.6.6.8 1 .8 1.5s-.2.9-.8 1.5c-1.1 1.1-2.2 2.2-3.3 3.3zM6 16c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2v-4zm-2 0V8c0-1.1.9-2 2-2h.5c-.3.6-.5 1.3-.5 2v8h-2zm-2 0V4c0-1.1.9-2 2-2h4.5c-.3.6-.5 1.3-.5 2v12H2z" />
                </svg>
                Add to{' '}
                {platform === 'apple' ? 'Apple Wallet' : platform === 'google' ? 'Google Wallet' : 'Wallet'}
              </>}
          </Button>
        </div>
      </div>
    </div>;
}