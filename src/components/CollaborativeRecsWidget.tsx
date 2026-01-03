import React from 'react';
import { Users, TrendingUp, Sparkles } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { CollaborativeRecommendation } from '../hooks/useMLMatching';
interface CollaborativeRecsWidgetProps {
  recommendations: CollaborativeRecommendation[];
  onViewOpening: (openingId: string) => void;
}
export function CollaborativeRecsWidget({
  recommendations,
  onViewOpening
}: CollaborativeRecsWidgetProps) {
  if (recommendations.length === 0) return null;
  return <Card className="p-6 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 border-purple-200 dark:border-purple-900/50">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-1">
            Recommended for You
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Based on artists similar to you
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec, i) => <div key={i} className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-purple-200 dark:border-purple-900/50">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {rec.score}% match
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <Users className="w-3 h-3 mr-1" />
                  {rec.similarUsers.length} similar users
                </Badge>
              </div>
            </div>

            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              {rec.reason}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {Math.round(rec.confidence * 100)}% confidence
              </span>
              <Button size="sm" onClick={() => onViewOpening(rec.openingId)} className="bg-purple-600 text-white border-none hover:bg-purple-700">
                View Opening
              </Button>
            </div>
          </div>)}
      </div>
    </Card>;
}