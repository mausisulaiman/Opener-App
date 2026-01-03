import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { mockOpenings } from '../data/mockOpenings';
import { Badge } from '../components/ui/Badge';
export function WidgetPage() {
  const {
    promoterId
  } = useParams<{
    promoterId: string;
  }>();
  const [searchParams] = useSearchParams();
  const theme = searchParams.get('theme') || 'light';
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    // Apply theme to widget
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);
  // Filter openings for this promoter
  const promoterOpenings = mockOpenings.filter(o => o.promoterName === 'Sarah Jenkins' || promoterId === 'u2') // Mock filter
  .slice(0, 5);
  if (!mounted) return null;
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Available Opening Slots
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Latest opportunities from our shows
          </p>
        </div>

        <div className="space-y-3">
          {promoterOpenings.map(opening => <a key={opening.id} href={`${window.location.origin}/opening/${opening.id}`} target="_blank" rel="noopener noreferrer" className="block">
              <div className="bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-4 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-modern-lg transition-all duration-200 group">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-1">
                      Opening for {opening.headliner}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <MapPin className="w-3.5 h-3.5 mr-1" />
                        {opening.venue}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1" />
                        {new Date(opening.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    })}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex-shrink-0 ml-2" />
                </div>
                <div className="flex items-center gap-2 mt-3">
                  {opening.genre.slice(0, 2).map(g => <Badge key={g} variant="outline" className="text-xs">
                      {g}
                    </Badge>)}
                  {opening.compensation === 'paid' && opening.amount && <Badge variant="success" className="text-xs">
                      {opening.amount}
                    </Badge>}
                </div>
              </div>
            </a>)}
        </div>

        <div className="mt-4 text-center">
          <a href={`${window.location.origin}/browse`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
            View all openings on Opener
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>;
}