export interface ShowClip {
  id: string;
  showId: string;

  // Clip details
  videoUrl: string;
  thumbnailUrl: string;
  duration: number; // seconds
  timestamp: string; // When in show this occurred

  // Content
  songTitle?: string;
  description: string;

  // Quality metrics
  crowdReaction: 'good' | 'great' | 'amazing';
  audioQuality: 'low' | 'medium' | 'high';
  videoQuality: 'low' | 'medium' | 'high';

  // Metadata
  uploadedAt: string;
  uploadedBy: string; // artistId or fan
}
export interface HighlightReel {
  id: string;
  artistId: string;

  // Reel details
  title: string;
  description: string;
  duration: number; // total seconds

  // Clips
  clips: ShowClip[];

  // Video details
  videoUrl: string;
  thumbnailUrl: string;

  // Compilation settings
  transitionStyle: 'cut' | 'fade' | 'dissolve';
  musicTrack?: string;
  includeText: boolean;

  // Status
  status: 'draft' | 'processing' | 'ready' | 'published';
  processingProgress?: number; // 0-100

  // Engagement
  viewCount: number;
  shareCount: number;

  // Metadata
  createdAt: string;
  publishedAt?: string;
  lastModified: string;
}
export interface ReelTemplate {
  id: string;
  name: string;
  description: string;
  duration: number;

  // Template settings
  clipCount: number;
  transitionStyle: 'cut' | 'fade' | 'dissolve';
  includeIntro: boolean;
  includeOutro: boolean;

  // Style
  theme: 'energetic' | 'professional' | 'artistic' | 'minimal';

  // Preview
  previewUrl: string;
}
export const mockShowClips: ShowClip[] = [{
  id: 'sc1',
  showId: 's1',
  videoUrl: 'https://example.com/clip1.mp4',
  thumbnailUrl: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800',
  duration: 15,
  timestamp: '00:23:45',
  songTitle: 'Do I Wanna Know?',
  description: 'Crowd singing along to opening riff',
  crowdReaction: 'amazing',
  audioQuality: 'high',
  videoQuality: 'high',
  uploadedAt: '2023-11-16T10:00:00Z',
  uploadedBy: 'u1'
}, {
  id: 'sc2',
  showId: 's1',
  videoUrl: 'https://example.com/clip2.mp4',
  thumbnailUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
  duration: 12,
  timestamp: '00:45:20',
  songTitle: '505',
  description: 'Guitar solo with crowd reaction',
  crowdReaction: 'amazing',
  audioQuality: 'high',
  videoQuality: 'medium',
  uploadedAt: '2023-11-16T10:15:00Z',
  uploadedBy: 'u1'
}, {
  id: 'sc3',
  showId: 's4',
  videoUrl: 'https://example.com/clip3.mp4',
  thumbnailUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
  duration: 18,
  timestamp: '00:15:30',
  songTitle: 'I Bet You Look Good on the Dancefloor',
  description: 'Full crowd jumping and dancing',
  crowdReaction: 'amazing',
  audioQuality: 'medium',
  videoQuality: 'high',
  uploadedAt: '2023-10-21T11:00:00Z',
  uploadedBy: 'u1'
}, {
  id: 'sc4',
  showId: 's4',
  videoUrl: 'https://example.com/clip4.mp4',
  thumbnailUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
  duration: 10,
  timestamp: '00:38:15',
  description: 'Crowd cheering between songs',
  crowdReaction: 'great',
  audioQuality: 'medium',
  videoQuality: 'medium',
  uploadedAt: '2023-10-21T11:30:00Z',
  uploadedBy: 'fan123'
}];
export const mockHighlightReels: HighlightReel[] = [{
  id: 'hr1',
  artistId: 'u1',
  title: 'Fall 2023 Tour Highlights',
  description: 'Best moments from our Texas tour - sold out shows and incredible crowds',
  duration: 90,
  clips: mockShowClips.slice(0, 3),
  videoUrl: 'https://example.com/reel1.mp4',
  thumbnailUrl: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800',
  transitionStyle: 'fade',
  includeText: true,
  status: 'published',
  viewCount: 1247,
  shareCount: 89,
  createdAt: '2023-11-18T14:00:00Z',
  publishedAt: '2023-11-19T10:00:00Z',
  lastModified: '2023-11-19T10:00:00Z'
}];
export const mockReelTemplates: ReelTemplate[] = [{
  id: 'rt1',
  name: 'Quick Highlights',
  description: '30-second rapid-fire compilation of your best moments',
  duration: 30,
  clipCount: 5,
  transitionStyle: 'cut',
  includeIntro: false,
  includeOutro: true,
  theme: 'energetic',
  previewUrl: 'https://example.com/template1-preview.mp4'
}, {
  id: 'rt2',
  name: 'Professional Showcase',
  description: '2-minute polished reel perfect for booking submissions',
  duration: 120,
  clipCount: 8,
  transitionStyle: 'fade',
  includeIntro: true,
  includeOutro: true,
  theme: 'professional',
  previewUrl: 'https://example.com/template2-preview.mp4'
}, {
  id: 'rt3',
  name: 'Social Media Teaser',
  description: '15-second attention-grabbing clip for Instagram/TikTok',
  duration: 15,
  clipCount: 3,
  transitionStyle: 'cut',
  includeIntro: false,
  includeOutro: false,
  theme: 'energetic',
  previewUrl: 'https://example.com/template3-preview.mp4'
}];
export function getClipsForArtist(artistId: string): ShowClip[] {
  // In real app, would filter by shows belonging to artist
  return mockShowClips;
}
export function getHighlightReels(artistId: string): HighlightReel[] {
  return mockHighlightReels.filter(hr => hr.artistId === artistId);
}
export function getReelTemplates(): ReelTemplate[] {
  return mockReelTemplates;
}
export function selectBestClips(clips: ShowClip[], count: number, criteria: 'quality' | 'reaction' | 'recent' = 'reaction'): ShowClip[] {
  let sorted = [...clips];
  if (criteria === 'quality') {
    sorted = sorted.sort((a, b) => {
      const aScore = (a.audioQuality === 'high' ? 3 : a.audioQuality === 'medium' ? 2 : 1) + (a.videoQuality === 'high' ? 3 : a.videoQuality === 'medium' ? 2 : 1);
      const bScore = (b.audioQuality === 'high' ? 3 : b.audioQuality === 'medium' ? 2 : 1) + (b.videoQuality === 'high' ? 3 : b.videoQuality === 'medium' ? 2 : 1);
      return bScore - aScore;
    });
  } else if (criteria === 'reaction') {
    const reactionScores = {
      amazing: 3,
      great: 2,
      good: 1
    };
    sorted = sorted.sort((a, b) => reactionScores[b.crowdReaction] - reactionScores[a.crowdReaction]);
  } else {
    sorted = sorted.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
  }
  return sorted.slice(0, count);
}
export function estimateReelProcessingTime(clipCount: number, totalDuration: number): number {
  // Estimate in minutes
  return Math.ceil(clipCount * 2 + totalDuration / 30);
}