import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Music, TrendingUp, Bookmark, Check, Disc, Mic2, Guitar, Radio, Sparkles, Zap } from 'lucide-react';
import { Badge } from './ui/Badge';
import { Card } from './ui/Card';
import { Opening } from '../data/mockOpenings';
import { useFavorites } from '../hooks/useFavorites';
import { useAuth } from '../hooks/useAuth';
import { MatchScoreBadge } from './MatchScoreBadge';
import { useSmartMatching } from '../hooks/useSmartMatching';
interface OpeningCardProps {
  opening: Opening;
  distance?: number;
  isFeatured?: boolean;
}
export function OpeningCard({
  opening,
  distance,
  isFeatured = false
}: OpeningCardProps) {
  const {
    user
  } = useAuth();
  const {
    calculateMatchScore
  } = useSmartMatching();
  // Calculate match score if user is logged in
  const matchScore = user?.type === 'artist' ? calculateMatchScore(user, opening) : null;
  const {
    isOpeningSaved,
    toggleSaveOpening
  } = useFavorites();
  const isSaved = isOpeningSaved(opening.id);
  const isPaid = opening.compensation === 'paid';
  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveOpening(opening.id);
  };
  // Determine genre theme
  const getGenreTheme = (genres: string[]) => {
    const mainGenre = genres[0]?.toLowerCase() || 'other';
    if (mainGenre.includes('punk') || mainGenre.includes('metal')) {
      return {
        style: 'border-punk-primary bg-stone-900',
        accent: 'bg-punk-primary',
        text: 'text-punk-primary',
        gradient: 'from-punk-primary to-punk-secondary',
        icon: <Guitar className="w-4 h-4" />,
        pattern: 'bg-[url("https://www.transparenttextures.com/patterns/grunge-wall.png")]'
      };
    } else if (mainGenre.includes('jazz') || mainGenre.includes('blues')) {
      return {
        style: 'border-jazz-primary bg-stone-900',
        accent: 'bg-jazz-primary',
        text: 'text-jazz-accent',
        gradient: 'from-jazz-primary to-jazz-secondary',
        icon: <Music className="w-4 h-4" />,
        pattern: 'bg-[url("https://www.transparenttextures.com/patterns/wood-pattern.png")]'
      };
    } else if (mainGenre.includes('electronic') || mainGenre.includes('dance')) {
      return {
        style: 'border-electronic-primary bg-gray-900',
        accent: 'bg-electronic-primary',
        text: 'text-electronic-accent',
        gradient: 'from-electronic-primary to-electronic-secondary',
        icon: <Disc className="w-4 h-4" />,
        pattern: 'waveform-bg'
      };
    } else if (mainGenre.includes('hip hop') || mainGenre.includes('rap')) {
      return {
        style: 'border-hiphop-primary bg-gray-900',
        accent: 'bg-hiphop-primary',
        text: 'text-hiphop-accent',
        gradient: 'from-hiphop-primary to-hiphop-secondary',
        icon: <Mic2 className="w-4 h-4" />,
        pattern: 'bg-[url("https://www.transparenttextures.com/patterns/carbon-fibre.png")]'
      };
    } else if (mainGenre.includes('indie') || mainGenre.includes('folk')) {
      return {
        style: 'border-indie-primary bg-stone-50',
        accent: 'bg-indie-primary',
        text: 'text-indie-primary',
        gradient: 'from-indie-primary to-indie-secondary',
        icon: <Radio className="w-4 h-4" />,
        pattern: 'bg-[url("https://www.transparenttextures.com/patterns/paper.png")]'
      };
    } else {
      // Default Rock/General
      return {
        style: 'border-rock-primary bg-white dark:bg-gray-800',
        accent: 'bg-rock-primary',
        text: 'text-rock-primary',
        gradient: 'from-rock-primary to-rock-secondary',
        icon: <Music className="w-4 h-4" />,
        pattern: ''
      };
    }
  };
  const theme = getGenreTheme(opening.genre);
  return <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-indigo-500/20 dark:hover:border-indigo-600/20">
      <Link to={`/opening/${opening.id}`} className="block">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0">
              {/* Match Score Badge */}
              {matchScore && <div className="mb-3">
                  <MatchScoreBadge score={matchScore.overallScore} isPerfectMatch={matchScore.isPerfectMatch} size="sm" />
                </div>}

              {/* Genre Badge */}
              <div className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider mb-2 ${theme.accent} text-white`}>
                {theme.icon}
                <span className="ml-1">{opening.genre[0]}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {opening.headliner}
              </h3>

              <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm mb-1">
                <MapPin className="w-4 h-4 mr-1.5 flex-shrink-0" />
                <span className="font-medium">{opening.venue}</span>
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-500">
                {opening.city}, {opening.state}
              </div>
            </div>

            {isPaid && opening.amount && <div className="flex-shrink-0 ml-4">
                <div className={`px-3 py-2 rounded-xl bg-gradient-to-br ${theme.gradient} text-white font-bold text-lg shadow-lg transform group-hover:scale-105 transition-transform`}>
                  {opening.amount}
                </div>
              </div>}
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {opening.genre.slice(1, 3).map(genre => <Badge key={genre} variant="outline" className="border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-black/20 backdrop-blur-sm">
                {genre}
              </Badge>)}
            {distance !== undefined && <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                <TrendingUp className="w-3 h-3 mr-1" />
                {distance.toFixed(1)} mi
              </Badge>}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Calendar className="w-4 h-4 mr-1.5" />
              {new Date(opening.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
            </div>
            <Badge variant={isPaid ? 'success' : opening.compensation === 'door-split' ? 'secondary' : 'default'} className="font-medium shadow-sm">
              {isPaid ? 'Paid' : opening.compensation === 'door-split' ? 'Door Split' : 'Exposure'}
            </Badge>
          </div>
        </div>
      </Link>
    </Card>;
}