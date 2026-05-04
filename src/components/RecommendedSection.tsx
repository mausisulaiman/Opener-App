import React from 'react';
import { Sparkles, TrendingUp } from 'lucide-react';
import { OpeningCard } from './OpeningCard';
import { Opening } from '../data/mockOpenings';
interface RecommendedSectionProps {
  openings: Opening[];
  title: string;
  subtitle: string;
  icon?: 'sparkles' | 'trending';
}
export function RecommendedSection({
  openings,
  title,
  subtitle,
  icon = 'sparkles'
}: RecommendedSectionProps) {
  if (openings.length === 0) return null;
  return <section className="mb-12">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mr-3">
          {icon === 'sparkles' ? <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> : <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {title}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {openings.map(opening => <OpeningCard key={opening.id} opening={opening} />)}
      </div>
    </section>;
}