import React, { useCallback, useState } from 'react';
import { mockLogistics, ShowLogistics, ChecklistItem, getCompletedTasksCount, getTotalTasksCount } from '../data/mockLogistics';
export function useShowLogistics() {
  const [logistics, setLogistics] = useState<ShowLogistics[]>(mockLogistics);
  const getLogisticsForShow = useCallback((showId: string) => {
    return logistics.find(l => l.showId === showId);
  }, [logistics]);
  const updateChecklistItem = useCallback((logisticsId: string, itemId: string, completed: boolean) => {
    setLogistics(prev => prev.map(l => l.id === logisticsId ? {
      ...l,
      checklist: l.checklist.map(item => item.id === itemId ? {
        ...item,
        completed,
        completedAt: completed ? new Date().toISOString() : undefined
      } : item),
      lastModified: new Date().toISOString()
    } : l));
  }, []);
  const addStatusUpdate = useCallback((logisticsId: string, message: string, author: string) => {
    setLogistics(prev => prev.map(l => l.id === logisticsId ? {
      ...l,
      statusUpdates: [...l.statusUpdates, {
        id: `su${Date.now()}`,
        timestamp: new Date().toISOString(),
        message,
        author
      }],
      lastModified: new Date().toISOString()
    } : l));
  }, []);
  const getProgress = useCallback((showLogistics: ShowLogistics) => {
    const completed = getCompletedTasksCount(showLogistics);
    const total = getTotalTasksCount(showLogistics);
    return {
      completed,
      total,
      percentage: total > 0 ? Math.round(completed / total * 100) : 0
    };
  }, []);
  return {
    logistics,
    getLogisticsForShow,
    updateChecklistItem,
    addStatusUpdate,
    getProgress
  };
}