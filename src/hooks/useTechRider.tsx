import React, { useCallback, useState } from 'react';
import { mockTechRiders, TechRider } from '../data/mockTechRiders';
export function useTechRider() {
  const [techRiders, setTechRiders] = useState<TechRider[]>(mockTechRiders);
  const getTechRiderForShow = useCallback((showId: string) => {
    return techRiders.find(tr => tr.showId === showId);
  }, [techRiders]);
  const getTechRidersForArtist = useCallback((artistId: string) => {
    return techRiders.filter(tr => tr.artistId === artistId);
  }, [techRiders]);
  const createTechRider = useCallback((techRiderData: Omit<TechRider, 'id' | 'createdAt' | 'lastModified' | 'version' | 'status'>) => {
    const newTechRider: TechRider = {
      ...techRiderData,
      id: `tr${Date.now()}`,
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      version: 1,
      status: 'draft'
    };
    setTechRiders(prev => [...prev, newTechRider]);
    return newTechRider;
  }, []);
  const updateTechRider = useCallback((techRiderId: string, updates: Partial<TechRider>) => {
    setTechRiders(prev => prev.map(tr => tr.id === techRiderId ? {
      ...tr,
      ...updates,
      lastModified: new Date().toISOString(),
      version: tr.version + 1
    } : tr));
  }, []);
  const submitTechRider = useCallback((techRiderId: string) => {
    setTechRiders(prev => prev.map(tr => tr.id === techRiderId ? {
      ...tr,
      status: 'submitted',
      lastModified: new Date().toISOString()
    } : tr));
  }, []);
  const approveTechRider = useCallback((techRiderId: string) => {
    setTechRiders(prev => prev.map(tr => tr.id === techRiderId ? {
      ...tr,
      status: 'approved',
      lastModified: new Date().toISOString()
    } : tr));
  }, []);
  return {
    techRiders,
    getTechRiderForShow,
    getTechRidersForArtist,
    createTechRider,
    updateTechRider,
    submitTechRider,
    approveTechRider
  };
}