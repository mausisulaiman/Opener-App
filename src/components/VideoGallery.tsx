import React, { useState } from 'react';
import { Play, ExternalLink, Calendar, MapPin, Eye } from 'lucide-react';
import { Video, getVideoEmbedUrl } from '../data/mockVideos';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
interface VideoGalleryProps {
  videos: Video[];
  columns?: 1 | 2 | 3;
}
export function VideoGallery({
  videos,
  columns = 2
}: VideoGalleryProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  if (videos.length === 0) {
    return <div className="text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
        <Play className="w-12 h-12 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-600 dark:text-gray-400">No videos yet</p>
      </div>;
  }
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
  };
  return <>
      <div className={`grid ${gridCols[columns]} gap-6`}>
        {videos.map(video => <VideoCard key={video.id} video={video} onClick={() => setSelectedVideo(video)} />)}
      </div>

      {/* Video Modal */}
      {selectedVideo && <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />}
    </>;
}
function VideoCard({
  video,
  onClick
}: {
  video: Video;
  onClick: () => void;
}) {
  const getCategoryBadge = () => {
    const categories = {
      'live-performance': {
        label: 'Live',
        color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
      },
      'music-video': {
        label: 'Music Video',
        color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
      },
      'behind-the-scenes': {
        label: 'BTS',
        color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
      },
      interview: {
        label: 'Interview',
        color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
      },
      other: {
        label: 'Other',
        color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
      }
    };
    const cat = categories[video.category];
    return <Badge variant="default" className={cat.color}>
        {cat.label}
      </Badge>;
  };
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  return <Card className="overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02]" onClick={onClick}>
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-900">
        <img src={video.thumbnailUrl || `https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`} alt={video.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
          <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 text-gray-900 ml-1" />
          </div>
        </div>
        {video.duration && <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs rounded">
            {formatDuration(video.duration)}
          </div>}
        {video.isFeatured && <div className="absolute top-2 left-2">
            <Badge variant="default" className="bg-yellow-500 text-white border-none">
              Featured
            </Badge>
          </div>}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start gap-2 mb-2">{getCategoryBadge()}</div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {video.title}
        </h3>
        {video.description && <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
            {video.description}
          </p>}
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
          {video.venue && <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{video.venue}</span>
            </div>}
          {video.date && <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{new Date(video.date).toLocaleDateString()}</span>
            </div>}
          <div className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            <span>{video.views.toLocaleString()} views</span>
          </div>
        </div>
      </div>
    </Card>;
}
function VideoModal({
  video,
  onClose
}: {
  video: Video;
  onClose: () => void;
}) {
  const embedUrl = getVideoEmbedUrl(video);
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        {/* Video Player */}
        <div className="aspect-video bg-black">
          <iframe src={embedUrl} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full" />
        </div>

        {/* Video Info */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {video.title}
              </h2>
              {video.description && <p className="text-gray-600 dark:text-gray-400">
                  {video.description}
                </p>}
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <span className="text-2xl text-gray-500 dark:text-gray-400">
                ×
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            {video.venue && <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{video.venue}</span>
              </div>}
            {video.date && <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(video.date).toLocaleDateString()}</span>
              </div>}
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{video.views.toLocaleString()} views</span>
            </div>
            <a href={video.provider === 'youtube' ? `https://www.youtube.com/watch?v=${video.videoId}` : `https://vimeo.com/${video.videoId}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline">
              <ExternalLink className="w-4 h-4" />
              <span>
                Watch on {video.provider === 'youtube' ? 'YouTube' : 'Vimeo'}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>;
}