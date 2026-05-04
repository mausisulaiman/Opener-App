import React, { useCallback, useState } from 'react';
import { mockSetlists, Setlist, SetlistSong, getSetlistsForArtist, getSetlistForShow, getSongPerformanceStats, getTopSongs } from '../data/mockSetlists';
export function useSetlistTracking() {
  const [setlists, setSetlists] = useState<Setlist[]>(mockSetlists);
  const getSetlists = useCallback((artistId: string) => {
    return setlists.filter(sl => sl.artistId === artistId);
  }, [setlists]);
  const getSetlist = useCallback((showId: string) => {
    return setlists.find(sl => sl.showId === showId);
  }, [setlists]);
  const createSetlist = useCallback((showId: string, artistId: string, venueName: string, city: string, state: string, date: string) => {
    const newSetlist: Setlist = {
      id: `sl${Date.now()}`,
      showId,
      artistId,
      venueName,
      city,
      state,
      date,
      songs: [],
      totalDuration: 0,
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    };
    setSetlists(prev => [...prev, newSetlist]);
    return newSetlist;
  }, []);
  const addSongToSetlist = useCallback((setlistId: string, song: Omit<SetlistSong, 'id' | 'position'>) => {
    setSetlists(prev => prev.map(sl => {
      if (sl.id !== setlistId) return sl;
      const newSong: SetlistSong = {
        ...song,
        id: `song${Date.now()}`,
        position: sl.songs.length + 1
      };
      const newTotalDuration = sl.totalDuration + song.duration;
      return {
        ...sl,
        songs: [...sl.songs, newSong],
        totalDuration: newTotalDuration,
        lastModified: new Date().toISOString()
      };
    }));
  }, []);
  const updateSong = useCallback((setlistId: string, songId: string, updates: Partial<SetlistSong>) => {
    setSetlists(prev => prev.map(sl => {
      if (sl.id !== setlistId) return sl;
      const updatedSongs = sl.songs.map(s => s.id === songId ? {
        ...s,
        ...updates
      } : s);
      const newTotalDuration = updatedSongs.reduce((sum, s) => sum + s.duration, 0);
      return {
        ...sl,
        songs: updatedSongs,
        totalDuration: newTotalDuration,
        lastModified: new Date().toISOString()
      };
    }));
  }, []);
  const removeSong = useCallback((setlistId: string, songId: string) => {
    setSetlists(prev => prev.map(sl => {
      if (sl.id !== setlistId) return sl;
      const filteredSongs = sl.songs.filter(s => s.id !== songId).map((s, index) => ({
        ...s,
        position: index + 1
      }));
      const newTotalDuration = filteredSongs.reduce((sum, s) => sum + s.duration, 0);
      return {
        ...sl,
        songs: filteredSongs,
        totalDuration: newTotalDuration,
        lastModified: new Date().toISOString()
      };
    }));
  }, []);
  const reorderSongs = useCallback((setlistId: string, songIds: string[]) => {
    setSetlists(prev => prev.map(sl => {
      if (sl.id !== setlistId) return sl;
      const reordered = songIds.map(id => sl.songs.find(s => s.id === id)).filter(Boolean).map((song, index) => ({
        ...song!,
        position: index + 1
      }));
      return {
        ...sl,
        songs: reordered,
        lastModified: new Date().toISOString()
      };
    }));
  }, []);
  const updateSetlistMetrics = useCallback((setlistId: string, metrics: {
    crowdSize?: number;
    crowdEngagement?: number;
    merchSales?: number;
    socialMentions?: number;
    notes?: string;
    highlights?: string[];
  }) => {
    setSetlists(prev => prev.map(sl => sl.id === setlistId ? {
      ...sl,
      ...metrics,
      lastModified: new Date().toISOString()
    } : sl));
  }, []);
  const getSongStats = useCallback((artistId: string, songTitle: string) => {
    return getSongPerformanceStats(artistId, songTitle);
  }, []);
  const getTopPerformingSongs = useCallback((artistId: string, limit: number = 10) => {
    return getTopSongs(artistId, limit);
  }, []);
  return {
    setlists,
    getSetlists,
    getSetlist,
    createSetlist,
    addSongToSetlist,
    updateSong,
    removeSong,
    reorderSongs,
    updateSetlistMetrics,
    getSongStats,
    getTopPerformingSongs
  };
}