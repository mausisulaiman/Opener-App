import React, { useEffect, useState } from 'react';
import { Music, Disc, Mic2 } from 'lucide-react';
interface SplashScreenProps {
  onComplete: () => void;
}
export function SplashScreen({
  onComplete
}: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  useEffect(() => {
    // Check if splash has been shown in this session
    const hasShownSplash = sessionStorage.getItem('splashShown');
    // Check if dark mode is enabled
    const savedTheme = localStorage.getItem('theme');
    setIsDarkMode(savedTheme === 'dark');
    if (hasShownSplash) {
      // Skip splash if already shown this session
      onComplete();
      return;
    }
    // Mark splash as shown
    sessionStorage.setItem('splashShown', 'true');
    // Start fade out after animation completes
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);
    // Call onComplete after fade out
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3000);
    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);
  if (!isVisible) {
    return <div className={`fixed inset-0 z-50 animate-fade-out pointer-events-none ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`} />;
  }
  return <div className="fixed inset-0 bg-white z-50 flex items-center justify-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="waveform-bg absolute inset-0 opacity-30" />
      </div>

      {/* Floating music notes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 text-indigo-500/30 music-note-float" style={{
        animationDelay: '0s'
      }}>
          <Music className="w-12 h-12" />
        </div>
        <div className="absolute bottom-1/3 right-1/4 text-purple-500/30 music-note-float" style={{
        animationDelay: '2s'
      }}>
          <Mic2 className="w-16 h-16" />
        </div>
        <div className="absolute top-1/3 right-1/3 text-pink-500/30 music-note-float" style={{
        animationDelay: '4s'
      }}>
          <Disc className="w-10 h-10" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Spinning Vinyl Logo */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-2xl animate-pulse-slow" />
          <div className="w-40 h-40 relative animate-scale-in">
            {/* Vinyl Record */}
            <div className="w-full h-full rounded-full bg-gray-100 border-4 border-gray-200 shadow-2xl flex items-center justify-center animate-spin-slow relative overflow-hidden">
              {/* Vinyl grooves */}
              <div className="absolute inset-0 vinyl-texture opacity-30" />
              <div className="absolute inset-2 border border-gray-300/50 rounded-full" />
              <div className="absolute inset-4 border border-gray-300/50 rounded-full" />
              <div className="absolute inset-6 border border-gray-300/50 rounded-full" />

              {/* Label/Logo */}
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-inner relative z-10">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Brand Name */}
        <div className="animate-slide-up text-center">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-2">
            Opener
          </h1>
          <p className="text-indigo-600 text-sm font-medium tracking-widest uppercase">
            Connect. Perform. Grow.
          </p>
        </div>

        {/* Audio Visualizer Loading Indicator */}
        <div className="mt-12 animate-fade-in" style={{
        animationDelay: '0.5s'
      }}>
          <div className="audio-bars">
            <div className="audio-bar bg-indigo-500" />
            <div className="audio-bar bg-indigo-500" />
            <div className="audio-bar bg-indigo-500" />
            <div className="audio-bar bg-indigo-500" />
            <div className="audio-bar bg-indigo-500" />
          </div>
        </div>
      </div>
    </div>;
}