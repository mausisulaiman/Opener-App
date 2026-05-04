import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { SimilarOpening } from '../hooks/useSmartMatching';
interface SimilarOpeningsSectionProps {
  similarOpenings: SimilarOpening[];
  allOpenings: any[];
}
export function SimilarOpeningsSection({
  similarOpenings,
  allOpenings
}: SimilarOpeningsSectionProps) {
  if (similarOpenings.length === 0) return null;
  return <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Artists who applied here also applied to...
        </h3>
      </div>

      <div className="space-y-3">
        {similarOpenings.map(similar => {
        const opening = allOpenings.find(o => o.id === similar.openingId);
        if (!opening) return null;
        return <Link key={similar.openingId} to={`/opening/${similar.openingId}`} className="block p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-600 transition-colors group">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                      {opening.headliner}
                    </h4>
                    <Badge variant="outline" className="text-xs flex-shrink-0">
                      {similar.similarity}% match
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {opening.venue} • {opening.location}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    {similar.reason}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex-shrink-0" />
              </div>
            </Link>;
      })}
      </div>
    </Card>;
}