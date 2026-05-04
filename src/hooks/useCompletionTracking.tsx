import React, { useCallback, useState } from 'react';
import { mockCompletionRecords, mockCompletionStats, CompletionRecord, CompletionStats, CompletionStatus, getCompletionStats, getCompletionRecordsForUser, getReliabilityBadge, needsCompletionConfirmation } from '../data/mockCompletionTracking';
export function useCompletionTracking() {
  const [records, setRecords] = useState<CompletionRecord[]>(mockCompletionRecords);
  const [stats, setStats] = useState<CompletionStats[]>(mockCompletionStats);
  const getStats = useCallback((userId: string) => {
    return stats.find(s => s.userId === userId);
  }, [stats]);
  const getRecords = useCallback((userId: string) => {
    return records.filter(r => r.artistId === userId || r.promoterId === userId);
  }, [records]);
  const confirmCompletion = useCallback((showId: string, userId: string, isArtist: boolean) => {
    setRecords(prev => {
      const existing = prev.find(r => r.showId === showId);
      if (existing) {
        return prev.map(r => r.showId === showId ? {
          ...r,
          ...(isArtist ? {
            artistConfirmed: true,
            artistConfirmedAt: new Date().toISOString()
          } : {
            promoterConfirmed: true,
            promoterConfirmedAt: new Date().toISOString()
          }),
          status: isArtist && r.promoterConfirmed || !isArtist && r.artistConfirmed ? 'completed' : r.status
        } : r);
      }
      // Create new record if doesn't exist
      return prev;
    });
    // Update stats
    updateStatsAfterCompletion(userId, 'completed');
  }, []);
  const reportNoShow = useCallback((showId: string, reporterId: string, noShowUserId: string, isArtistNoShow: boolean, notes?: string) => {
    const newRecord: CompletionRecord = {
      id: `cr${Date.now()}`,
      showId,
      artistId: isArtistNoShow ? noShowUserId : reporterId,
      promoterId: isArtistNoShow ? reporterId : noShowUserId,
      status: isArtistNoShow ? 'no-show-artist' : 'no-show-promoter',
      artistConfirmed: !isArtistNoShow,
      promoterConfirmed: isArtistNoShow,
      ...(isArtistNoShow ? {
        promoterConfirmedAt: new Date().toISOString()
      } : {
        artistConfirmedAt: new Date().toISOString()
      }),
      notes,
      showDate: new Date().toISOString(),
      recordedAt: new Date().toISOString()
    };
    setRecords(prev => [...prev, newRecord]);
    updateStatsAfterCompletion(noShowUserId, 'no-show');
  }, []);
  const updateStatsAfterCompletion = useCallback((userId: string, outcome: 'completed' | 'no-show' | 'cancelled') => {
    setStats(prev => prev.map(s => {
      if (s.userId !== userId) return s;
      const newStats = {
        ...s
      };
      newStats.totalShows += 1;
      if (outcome === 'completed') {
        newStats.completed += 1;
        newStats.currentStreak += 1;
        newStats.longestStreak = Math.max(newStats.longestStreak, newStats.currentStreak);
      } else if (outcome === 'no-show') {
        newStats.noShows += 1;
        newStats.currentStreak = 0;
      } else if (outcome === 'cancelled') {
        newStats.cancelled += 1;
        newStats.currentStreak = 0;
      }
      newStats.completionRate = newStats.completed / newStats.totalShows * 100;
      newStats.noShowRate = newStats.noShows / newStats.totalShows * 100;
      // Calculate reliability score
      newStats.reliabilityScore = Math.round(newStats.completionRate * 0.7 + (100 - newStats.noShowRate) * 0.3);
      newStats.lastUpdated = new Date().toISOString();
      return newStats;
    }));
  }, []);
  const getBadge = useCallback((score: number) => {
    return getReliabilityBadge(score);
  }, []);
  const needsConfirmation = useCallback((showDate: string) => {
    return needsCompletionConfirmation(showDate);
  }, []);
  return {
    records,
    stats,
    getStats,
    getRecords,
    confirmCompletion,
    reportNoShow,
    getBadge,
    needsConfirmation
  };
}