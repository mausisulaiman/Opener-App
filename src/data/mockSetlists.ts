export interface SetlistSong {
  id: string;
  title: string;
  artist?: string; // For covers
  duration: number; // seconds
  isOriginal: boolean;
  position: number; // Order in setlist

  // Performance notes
  crowdReaction?: 'poor' | 'good' | 'great' | 'amazing';
  notes?: string;
}
export interface Setlist {
  id: string;
  showId: string;
  artistId: string;

  // Show details
  venueName: string;
  city: string;
  state: string;
  date: string;

  // Setlist
  songs: SetlistSong[];
  totalDuration: number; // seconds

  // Performance metrics
  crowdSize?: number;
  crowdEngagement?: number; // 1-10 scale
  merchSales?: number;
  socialMentions?: number;

  // Notes
  notes?: string;
  highlights?: string[];

  // Metadata
  createdAt: string;
  lastModified: string;
}
export const mockSetlists: Setlist[] = [{
  id: 'sl1',
  showId: 's1',
  artistId: 'u1',
  venueName: 'The Velvet Lounge',
  city: 'Austin',
  state: 'TX',
  date: '2023-11-15',
  songs: [{
    id: 'song1',
    title: 'Do I Wanna Know?',
    artist: 'Arctic Monkeys',
    duration: 272,
    isOriginal: false,
    position: 1,
    crowdReaction: 'amazing',
    notes: 'Crowd went wild, everyone singing along'
  }, {
    id: 'song2',
    title: 'R U Mine?',
    artist: 'Arctic Monkeys',
    duration: 201,
    isOriginal: false,
    position: 2,
    crowdReaction: 'great'
  }, {
    id: 'song3',
    title: 'Fluorescent Adolescent',
    artist: 'Arctic Monkeys',
    duration: 178,
    isOriginal: false,
    position: 3,
    crowdReaction: 'great'
  }, {
    id: 'song4',
    title: "Why'd You Only Call Me When You're High?",
    artist: 'Arctic Monkeys',
    duration: 161,
    isOriginal: false,
    position: 4,
    crowdReaction: 'good'
  }, {
    id: 'song5',
    title: '505',
    artist: 'Arctic Monkeys',
    duration: 253,
    isOriginal: false,
    position: 5,
    crowdReaction: 'amazing',
    notes: 'Perfect closer, standing ovation'
  }],
  totalDuration: 1065,
  crowdSize: 280,
  crowdEngagement: 9,
  merchSales: 450,
  socialMentions: 23,
  highlights: ['Sold out show', 'Great crowd energy', 'Multiple requests for encore'],
  createdAt: '2023-11-16T10:00:00Z',
  lastModified: '2023-11-16T10:00:00Z'
}, {
  id: 'sl2',
  showId: 's4',
  artistId: 'u1',
  venueName: 'Mohawk Austin',
  city: 'Austin',
  state: 'TX',
  date: '2023-10-20',
  songs: [{
    id: 'song6',
    title: 'Brianstorm',
    artist: 'Arctic Monkeys',
    duration: 170,
    isOriginal: false,
    position: 1,
    crowdReaction: 'great'
  }, {
    id: 'song7',
    title: 'Arabella',
    artist: 'Arctic Monkeys',
    duration: 207,
    isOriginal: false,
    position: 2,
    crowdReaction: 'great'
  }, {
    id: 'song8',
    title: 'I Bet You Look Good on the Dancefloor',
    artist: 'Arctic Monkeys',
    duration: 173,
    isOriginal: false,
    position: 3,
    crowdReaction: 'amazing'
  }, {
    id: 'song9',
    title: 'Snap Out of It',
    artist: 'Arctic Monkeys',
    duration: 193,
    isOriginal: false,
    position: 4,
    crowdReaction: 'good'
  }],
  totalDuration: 743,
  crowdSize: 320,
  crowdEngagement: 8,
  merchSales: 380,
  socialMentions: 18,
  createdAt: '2023-10-21T09:00:00Z',
  lastModified: '2023-10-21T09:00:00Z'
}];
export function getSetlistsForArtist(artistId: string): Setlist[] {
  return mockSetlists.filter(sl => sl.artistId === artistId);
}
export function getSetlistForShow(showId: string): Setlist | undefined {
  return mockSetlists.find(sl => sl.showId === showId);
}
export function getSongPerformanceStats(artistId: string, songTitle: string) {
  const setlists = getSetlistsForArtist(artistId);
  const performances = setlists.flatMap(sl => sl.songs.filter(s => s.title === songTitle));
  if (performances.length === 0) return null;
  const reactionScores = {
    poor: 1,
    good: 2,
    great: 3,
    amazing: 4
  };
  const avgReaction = performances.filter(p => p.crowdReaction).reduce((sum, p) => sum + reactionScores[p.crowdReaction!], 0) / performances.length;
  return {
    timesPlayed: performances.length,
    averageReaction: avgReaction,
    lastPlayed: performances[performances.length - 1]
  };
}
export function getTopSongs(artistId: string, limit: number = 10): Array<{
  title: string;
  timesPlayed: number;
  avgReaction: number;
}> {
  const setlists = getSetlistsForArtist(artistId);
  const songMap = new Map<string, {
    count: number;
    reactions: number[];
  }>();
  setlists.forEach(sl => {
    sl.songs.forEach(song => {
      const existing = songMap.get(song.title) || {
        count: 0,
        reactions: []
      };
      existing.count++;
      if (song.crowdReaction) {
        const reactionScores = {
          poor: 1,
          good: 2,
          great: 3,
          amazing: 4
        };
        existing.reactions.push(reactionScores[song.crowdReaction]);
      }
      songMap.set(song.title, existing);
    });
  });
  return Array.from(songMap.entries()).map(([title, data]) => ({
    title,
    timesPlayed: data.count,
    avgReaction: data.reactions.length > 0 ? data.reactions.reduce((a, b) => a + b, 0) / data.reactions.length : 0
  })).sort((a, b) => b.avgReaction - a.avgReaction || b.timesPlayed - a.timesPlayed).slice(0, limit);
}