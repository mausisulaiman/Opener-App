import React, { useState } from 'react';
import { Sparkles, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { FeaturedListingModal } from './FeaturedListingModal';
import { useFeaturedListings } from '../hooks/useFeaturedListings';
interface FeaturedListingCTAProps {
  userId: string;
  type: 'artist_profile' | 'show_listing';
  variant?: 'compact' | 'full';
}
export function FeaturedListingCTA({
  userId,
  type,
  variant = 'full'
}: FeaturedListingCTAProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    hasActiveFeaturedListing
  } = useFeaturedListings();
  const hasActive = hasActiveFeaturedListing(userId, type);
  if (hasActive) return null; // Don't show if already featured
  const isArtist = type === 'artist_profile';
  const title = isArtist ? 'Get Discovered Faster' : 'Fill Your Show Faster';
  const description = isArtist ? '10x more profile views. Top of search results. More booking opportunities.' : '3x more applications. Top of browse page. Better quality artists.';
  const cta = isArtist ? 'Feature My Profile' : 'Promote This Show';
  const price = isArtist ? 'Starting at $49' : 'Starting at $29';
  if (variant === 'compact') {
    return <>
        <button onClick={() => setIsModalOpen(true)} className="w-full p-4 bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-950/20 dark:to-amber-950/20 border-2 border-yellow-200 dark:border-yellow-900/50 rounded-xl hover:shadow-lg transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900 dark:text-white text-sm">
                  {title}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {price}
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors" />
          </div>
        </button>

        <FeaturedListingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} type={type} userId={userId} />
      </>;
  }
  return <>
      <Card className="p-6 bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-yellow-950/20 dark:via-amber-950/20 dark:to-orange-950/20 border-2 border-yellow-200 dark:border-yellow-900/50 relative overflow-hidden">
        {/* Animated sparkles background */}
        <div className="absolute inset-0 opacity-30">
          <Sparkles className="absolute top-4 right-4 w-6 h-6 text-yellow-400 animate-pulse" />
          <Zap className="absolute bottom-4 left-4 w-5 h-5 text-amber-400 animate-pulse" style={{
          animationDelay: '0.5s'
        }} />
          <TrendingUp className="absolute top-1/2 left-1/2 w-8 h-8 text-orange-400 animate-pulse" style={{
          animationDelay: '1s'
        }} />
        </div>

        <div className="relative z-10">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                {title}
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {description}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {price}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Limited time offer
              </p>
            </div>
            <Button onClick={() => setIsModalOpen(true)} className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-gray-900 border-none shadow-lg">
              {cta}
              <Sparkles className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </Card>

      <FeaturedListingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} type={type} userId={userId} />
    </>;
}