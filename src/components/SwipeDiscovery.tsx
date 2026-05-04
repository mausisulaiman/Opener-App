import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Star, MapPin, Calendar, DollarSign, Music } from 'lucide-react';
import { useSwipeGestures } from '../hooks/useSwipeGestures';
import { Opening } from '../data/mockOpenings';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
interface SwipeDiscoveryProps {
  openings: Opening[];
  onLike: (opening: Opening) => void;
  onPass: (opening: Opening) => void;
  onSuperLike?: (opening: Opening) => void;
}
export function SwipeDiscovery({
  openings,
  onLike,
  onPass,
  onSuperLike
}: SwipeDiscoveryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stack, setStack] = useState(openings.slice(0, 3));
  // Only show top card gestures
  const currentOpening = stack[0];
  const handleLike = () => {
    if (!currentOpening) return;
    onLike(currentOpening);
    removeTopCard();
  };
  const handlePass = () => {
    if (!currentOpening) return;
    onPass(currentOpening);
    removeTopCard();
  };
  const handleSuperLike = () => {
    if (!currentOpening || !onSuperLike) return;
    onSuperLike(currentOpening);
    removeTopCard();
  };
  const removeTopCard = () => {
    setTimeout(() => {
      setStack(prev => {
        const next = prev.slice(1);
        // Add next card from original list if available
        if (currentIndex + 3 < openings.length) {
          next.push(openings[currentIndex + 3]);
        }
        return next;
      });
      setCurrentIndex(prev => prev + 1);
      resetPosition();
    }, 200);
  };
  const {
    x,
    y,
    rotate,
    controls,
    handleDragEnd,
    likeOpacity,
    nopeOpacity,
    superLikeOpacity,
    resetPosition
  } = useSwipeGestures({
    onSwipeLeft: handlePass,
    onSwipeRight: handleLike,
    onSwipeUp: handleSuperLike
  });
  if (!currentOpening) {
    return <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
        <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <Music className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          That's all for now!
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Check back later for more opportunities.
        </p>
        <Button onClick={() => window.location.reload()}>Refresh</Button>
      </div>;
  }
  return <div className="relative w-full h-[70vh] max-w-md mx-auto flex flex-col">
      <div className="relative flex-1 w-full mb-6">
        <AnimatePresence>
          {stack.map((opening, index) => {
          const isTop = index === 0;
          // Stack effect styles
          const style = isTop ? {
            x,
            y,
            rotate,
            zIndex: 10
          } : {
            scale: 1 - index * 0.05,
            y: index * 10,
            zIndex: 10 - index,
            opacity: 1 - index * 0.2
          };
          return <motion.div key={opening.id} style={style as any} animate={controls} drag={isTop ? true : false} dragConstraints={{
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
          }} onDragEnd={isTop ? handleDragEnd : undefined} className="absolute inset-0 w-full h-full bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden cursor-grab active:cursor-grabbing">
                {/* Overlay Indicators */}
                {isTop && <>
                    <motion.div style={{
                opacity: likeOpacity
              }} className="absolute top-8 left-8 z-20 transform -rotate-12 border-4 border-green-500 rounded-lg px-4 py-2">
                      <span className="text-4xl font-bold text-green-500 uppercase tracking-widest">
                        LIKE
                      </span>
                    </motion.div>
                    <motion.div style={{
                opacity: nopeOpacity
              }} className="absolute top-8 right-8 z-20 transform rotate-12 border-4 border-red-500 rounded-lg px-4 py-2">
                      <span className="text-4xl font-bold text-red-500 uppercase tracking-widest">
                        NOPE
                      </span>
                    </motion.div>
                    {onSuperLike && <motion.div style={{
                opacity: superLikeOpacity
              }} className="absolute bottom-32 left-0 right-0 z-20 flex justify-center">
                        <div className="border-4 border-blue-500 rounded-lg px-4 py-2 transform -rotate-6">
                          <span className="text-4xl font-bold text-blue-500 uppercase tracking-widest">
                            APPLY
                          </span>
                        </div>
                      </motion.div>}
                  </>}

                {/* Card Content */}
                <div className="h-full flex flex-col">
                  {/* Header / Image Area */}
                  <div className="h-2/5 bg-gradient-to-br from-indigo-500 to-purple-600 p-6 flex flex-col justify-end text-white relative">
                    <div className="absolute top-0 left-0 w-full h-full bg-black/10" />
                    <div className="relative z-10">
                      <h2 className="text-3xl font-bold mb-1">
                        {opening.headliner}
                      </h2>
                      <div className="flex items-center text-indigo-100">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="font-medium">{opening.venue}</span>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 p-6 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {opening.genre.map(g => <Badge key={g} variant="secondary">
                          {g}
                        </Badge>)}
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="flex items-center text-gray-700 dark:text-gray-300">
                        <Calendar className="w-5 h-5 mr-3 text-gray-400" />
                        <span>
                          {new Date(opening.date).toLocaleDateString(undefined, {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric'
                      })}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-700 dark:text-gray-300">
                        <DollarSign className="w-5 h-5 mr-3 text-gray-400" />
                        <span>
                          {opening.compensation === 'paid' ? opening.amount : 'Door Split / Exposure'}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 line-clamp-4 flex-1">
                      {opening.description}
                    </p>
                  </div>
                </div>
              </motion.div>;
        })}
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center items-center gap-6 mb-4">
        <button onClick={handlePass} className="w-14 h-14 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors border border-gray-200 dark:border-gray-700">
          <X className="w-6 h-6" />
        </button>

        {onSuperLike && <button onClick={handleSuperLike} className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors border border-gray-200 dark:border-gray-700">
            <Star className="w-5 h-5" />
          </button>}

        <button onClick={handleLike} className="w-14 h-14 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors border border-gray-200 dark:border-gray-700">
          <Heart className="w-6 h-6" />
        </button>
      </div>
    </div>;
}