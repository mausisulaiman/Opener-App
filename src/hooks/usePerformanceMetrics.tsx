import React, { useCallback, useState } from 'react';
import { mockPerformanceMetrics, ShowMetrics, getMetricsForArtist, getMetricsForShow, calculateAverageMetrics, getBestPerformingShow, getMostProfitableShow } from '../data/mockPerformanceMetrics';
export function usePerformanceMetrics() {
  const [metrics, setMetrics] = useState<ShowMetrics[]>(mockPerformanceMetrics);
  const getMetrics = useCallback((artistId: string) => {
    return metrics.filter(m => m.artistId === artistId);
  }, [metrics]);
  const getShowMetrics = useCallback((showId: string) => {
    return metrics.find(m => m.showId === showId);
  }, [metrics]);
  const recordMetrics = useCallback((showMetrics: Omit<ShowMetrics, 'id' | 'recordedAt'>) => {
    const newMetrics: ShowMetrics = {
      ...showMetrics,
      id: `pm${Date.now()}`,
      recordedAt: new Date().toISOString()
    };
    setMetrics(prev => [...prev, newMetrics]);
    return newMetrics;
  }, []);
  const updateMetrics = useCallback((metricsId: string, updates: Partial<ShowMetrics>) => {
    setMetrics(prev => prev.map(m => m.id === metricsId ? {
      ...m,
      ...updates
    } : m));
  }, []);
  const getAverages = useCallback((artistId: string) => {
    return calculateAverageMetrics(artistId);
  }, []);
  const getBestShow = useCallback((artistId: string) => {
    return getBestPerformingShow(artistId);
  }, []);
  const getMostProfitable = useCallback((artistId: string) => {
    return getMostProfitableShow(artistId);
  }, []);
  const getEngagementTrend = useCallback((artistId: string) => {
    const artistMetrics = getMetrics(artistId).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return artistMetrics.map(m => ({
      date: m.date,
      engagement: m.crowdEngagement,
      attendanceRate: m.attendanceRate,
      socialMentions: m.socialMentions
    }));
  }, [getMetrics]);
  const getRevenueTrend = useCallback((artistId: string) => {
    const artistMetrics = getMetrics(artistId).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return artistMetrics.map(m => ({
      date: m.date,
      payout: m.actualPayout,
      merchSales: m.merchSales,
      totalRevenue: m.totalRevenue
    }));
  }, [getMetrics]);
  const getMerchPerformance = useCallback((artistId: string) => {
    const artistMetrics = getMetrics(artistId);
    const totalMerch = artistMetrics.reduce((acc, m) => {
      if (m.merchBreakdown) {
        acc.tshirts += m.merchBreakdown.tshirts;
        acc.vinyl += m.merchBreakdown.vinyl;
        acc.cds += m.merchBreakdown.cds;
        acc.posters += m.merchBreakdown.posters;
        acc.other += m.merchBreakdown.other;
      }
      return acc;
    }, {
      tshirts: 0,
      vinyl: 0,
      cds: 0,
      posters: 0,
      other: 0
    });
    const totalSales = artistMetrics.reduce((sum, m) => sum + m.merchSales, 0);
    return {
      breakdown: totalMerch,
      totalSales,
      avgPerShow: artistMetrics.length > 0 ? totalSales / artistMetrics.length : 0
    };
  }, [getMetrics]);
  const getSocialGrowth = useCallback((artistId: string) => {
    const artistMetrics = getMetrics(artistId).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    let cumulativeFollowers = 0;
    return artistMetrics.map(m => {
      cumulativeFollowers += m.newFollowers;
      return {
        date: m.date,
        newFollowers: m.newFollowers,
        totalFollowers: cumulativeFollowers,
        socialMentions: m.socialMentions,
        instagramTags: m.instagramTags,
        twitterMentions: m.twitterMentions
      };
    });
  }, [getMetrics]);
  const getPeakPerformanceTimes = useCallback((artistId: string) => {
    const artistMetrics = getMetrics(artistId);
    // Analyze by day of week
    const byDayOfWeek = artistMetrics.reduce((acc, m) => {
      const day = new Date(m.date).getDay();
      if (!acc[day]) {
        acc[day] = {
          count: 0,
          totalEngagement: 0,
          totalRevenue: 0
        };
      }
      acc[day].count++;
      acc[day].totalEngagement += m.crowdEngagement;
      acc[day].totalRevenue += m.totalRevenue;
      return acc;
    }, {} as Record<number, {
      count: number;
      totalEngagement: number;
      totalRevenue: number;
    }>);
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayAnalysis = Object.entries(byDayOfWeek).map(([day, data]) => ({
      day: dayNames[parseInt(day)],
      avgEngagement: data.totalEngagement / data.count,
      avgRevenue: data.totalRevenue / data.count,
      showCount: data.count
    }));
    // Analyze by month
    const byMonth = artistMetrics.reduce((acc, m) => {
      const month = new Date(m.date).getMonth();
      if (!acc[month]) {
        acc[month] = {
          count: 0,
          totalEngagement: 0,
          totalRevenue: 0
        };
      }
      acc[month].count++;
      acc[month].totalEngagement += m.crowdEngagement;
      acc[month].totalRevenue += m.totalRevenue;
      return acc;
    }, {} as Record<number, {
      count: number;
      totalEngagement: number;
      totalRevenue: number;
    }>);
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthAnalysis = Object.entries(byMonth).map(([month, data]) => ({
      month: monthNames[parseInt(month)],
      avgEngagement: data.totalEngagement / data.count,
      avgRevenue: data.totalRevenue / data.count,
      showCount: data.count
    }));
    return {
      byDayOfWeek: dayAnalysis,
      byMonth: monthAnalysis,
      bestDay: dayAnalysis.reduce((best, current) => current.avgEngagement > best.avgEngagement ? current : best),
      bestMonth: monthAnalysis.reduce((best, current) => current.avgEngagement > best.avgEngagement ? current : best)
    };
  }, [getMetrics]);
  return {
    metrics,
    getMetrics,
    getShowMetrics,
    recordMetrics,
    updateMetrics,
    getAverages,
    getBestShow,
    getMostProfitable,
    getEngagementTrend,
    getRevenueTrend,
    getMerchPerformance,
    getSocialGrowth,
    getPeakPerformanceTimes
  };
}