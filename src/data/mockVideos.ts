export type VideoProvider = 'youtube' | 'vimeo';
export interface Video {
  id: string;
  artistId: string;

  // Video Info
  title: string;
  description?: string;
  provider: VideoProvider;
  videoId: string; // YouTube video ID or Vimeo video ID
  thumbnailUrl?: string;

  // Metadata
  duration?: number; // in seconds
  views: number;
  isFeatured: boolean;

  // Categorization
  category: 'live-performance' | 'music-video' | 'behind-the-scenes' | 'interview' | 'other';
  venue?: string;
  date?: string;

  // Timestamps
  createdAt: string;
  lastModified: string;
}
export const mockVideos: Video[] = [{
  id: 'vid1',
  artistId: 'u1',
  title: "Do I Wanna Know? - Live at Stubb's BBQ",
  description: 'Full performance of Arctic Monkeys\' "Do I Wanna Know?" at our sold-out show at Stubb\'s BBQ in Austin, TX.',
  provider: 'youtube',
  videoId: 'bpOSxM0rNPM',
  // Example YouTube video ID
  thumbnailUrl: 'https://img.youtube.com/vi/bpOSxM0rNPM/maxresdefault.jpg',
  duration: 285,
  views: 12453,
  isFeatured: true,
  category: 'live-performance',
  venue: "Stubb's BBQ",
  date: '2023-10-15',
  createdAt: '2023-10-16T10:00:00Z',
  lastModified: '2023-10-16T10:00:00Z'
}, {
  id: 'vid2',
  artistId: 'u1',
  title: 'R U Mine? - The Mohawk Austin',
  description: 'High-energy performance of "R U Mine?" at The Mohawk.',
  provider: 'youtube',
  videoId: 'ngzC_8zqInk',
  thumbnailUrl: 'https://img.youtube.com/vi/ngzC_8zqInk/maxresdefault.jpg',
  duration: 203,
  views: 8721,
  isFeatured: false,
  category: 'live-performance',
  venue: 'The Mohawk',
  date: '2023-09-22',
  createdAt: '2023-09-23T12:00:00Z',
  lastModified: '2023-09-23T12:00:00Z'
}, {
  id: 'vid3',
  artistId: 'u1',
  title: "Full Set - Emo's Austin (Sold Out Show)",
  description: "Complete 90-minute set from our sold-out show at Emo's. Includes fan favorites and deep cuts.",
  provider: 'youtube',
  videoId: 'QkubQCI4Fxo',
  thumbnailUrl: 'https://img.youtube.com/vi/QkubQCI4Fxo/maxresdefault.jpg',
  duration: 5400,
  views: 25678,
  isFeatured: true,
  category: 'live-performance',
  venue: "Emo's",
  date: '2023-03-20',
  createdAt: '2023-03-21T09:00:00Z',
  lastModified: '2023-03-21T09:00:00Z'
}, {
  id: 'vid4',
  artistId: 'u1',
  title: 'Behind the Scenes - Sound Check',
  description: 'A look at our pre-show sound check process and band dynamics.',
  provider: 'youtube',
  videoId: 'Ijk4j-r7qPA',
  duration: 420,
  views: 3421,
  isFeatured: false,
  category: 'behind-the-scenes',
  date: '2023-08-10',
  createdAt: '2023-08-11T15:00:00Z',
  lastModified: '2023-08-11T15:00:00Z'
}];
export function getVideosForArtist(artistId: string): Video[] {
  return mockVideos.filter(v => v.artistId === artistId);
}
export function getFeaturedVideos(artistId: string): Video[] {
  return mockVideos.filter(v => v.artistId === artistId && v.isFeatured);
}
export function getVideoEmbedUrl(video: Video): string {
  if (video.provider === 'youtube') {
    return `https://www.youtube.com/embed/${video.videoId}`;
  } else if (video.provider === 'vimeo') {
    return `https://player.vimeo.com/video/${video.videoId}`;
  }
  return '';
}