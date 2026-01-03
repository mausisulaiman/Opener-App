import React from 'react';
import { X, Plus, Eye, EyeOff } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { UserPreferences } from '../hooks/useMLMatching';
interface MatchPreferencesPanelProps {
  preferences: UserPreferences;
  onAddToBlacklist: (openingId: string) => void;
  onRemoveFromBlacklist: (openingId: string) => void;
  onAddToWhitelist: (promoterId: string) => void;
  onHideGenre: (genre: string) => void;
  onUnhideGenre: (genre: string) => void;
}
export function MatchPreferencesPanel({
  preferences,
  onRemoveFromBlacklist,
  onHideGenre,
  onUnhideGenre
}: MatchPreferencesPanelProps) {
  return <div className="space-y-6">
      {/* Blacklisted Openings */}
      <Card className="p-6">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <EyeOff className="w-5 h-5" />
          Hidden Openings
        </h3>
        {preferences.blacklist.length === 0 ? <p className="text-sm text-gray-600 dark:text-gray-400">
            No hidden openings
          </p> : <div className="space-y-2">
            {preferences.blacklist.map(openingId => <div key={openingId} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {openingId}
                </span>
                <button onClick={() => onRemoveFromBlacklist(openingId)} className="text-red-600 hover:text-red-700 dark:text-red-400">
                  <X className="w-4 h-4" />
                </button>
              </div>)}
          </div>}
      </Card>

      {/* Preferred Promoters */}
      <Card className="p-6">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Preferred Promoters
        </h3>
        {preferences.whitelist.length === 0 ? <p className="text-sm text-gray-600 dark:text-gray-400">
            No preferred promoters yet
          </p> : <div className="flex flex-wrap gap-2">
            {preferences.whitelist.map(promoterId => <Badge key={promoterId} className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                {promoterId}
              </Badge>)}
          </div>}
      </Card>

      {/* Hidden Genres */}
      <Card className="p-6">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <EyeOff className="w-5 h-5" />
          Hidden Genres
        </h3>
        {preferences.hiddenGenres.length === 0 ? <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            No hidden genres
          </p> : <div className="flex flex-wrap gap-2 mb-4">
            {preferences.hiddenGenres.map(genre => <Badge key={genre} className="bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700" onClick={() => onUnhideGenre(genre)}>
                {genre}
                <X className="w-3 h-3 ml-1" />
              </Badge>)}
          </div>}

        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
            Available genres:
          </p>
          <div className="flex flex-wrap gap-2">
            {['Rock', 'Hip Hop', 'Jazz', 'Country', 'Electronic', 'Classical', 'Folk', 'R&B'].filter(g => !preferences.hiddenGenres.includes(g)).map(genre => <Badge key={genre} variant="outline" className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => onHideGenre(genre)}>
                  {genre}
                  <EyeOff className="w-3 h-3 ml-1" />
                </Badge>)}
          </div>
        </div>
      </Card>

      {/* Preferred Days */}
      <Card className="p-6">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4">
          Preferred Days
        </h3>
        <div className="flex flex-wrap gap-2">
          {preferences.preferredDays.map(day => <Badge key={day} className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
              {day}
            </Badge>)}
        </div>
      </Card>
    </div>;
}