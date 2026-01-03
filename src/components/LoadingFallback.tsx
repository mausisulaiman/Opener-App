import React from 'react';
import { Loader2 } from 'lucide-react';
interface LoadingFallbackProps {
  message?: string;
}
export function LoadingFallback({
  message = 'Loading...'
}: LoadingFallbackProps) {
  return <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 mb-4">
          <Loader2 className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-spin" />
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">
          {message}
        </p>
      </div>
    </div>;
}
// Skeleton loader for route transitions
export function RouteLoadingSkeleton() {
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 animate-pulse">
      {/* Header Skeleton */}
      <div className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700" />

      {/* Content Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-1/4" />
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/2" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[1, 2, 3].map(i => <div key={i} className="h-64 bg-gray-200 dark:bg-gray-800 rounded-xl" />)}
          </div>
        </div>
      </div>
    </div>;
}