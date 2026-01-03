import React, { useCallback, useState } from 'react';
import { mockSavedFilters, SavedFilter, getSavedFiltersForUser, getDefaultFilter } from '../data/mockSavedFilters';
export function useSavedFilters() {
  const [savedFilters, setSavedFilters] = useState<SavedFilter[]>(mockSavedFilters);
  const getFiltersForUser = useCallback((userId: string) => {
    return savedFilters.filter(sf => sf.userId === userId);
  }, [savedFilters]);
  const getDefaultFilterForUser = useCallback((userId: string) => {
    return savedFilters.find(sf => sf.userId === userId && sf.isDefault);
  }, [savedFilters]);
  const saveFilter = useCallback((userId: string, name: string, filters: SavedFilter['filters'], isDefault: boolean = false) => {
    const newFilter: SavedFilter = {
      id: `sf${Date.now()}`,
      userId,
      name,
      isDefault,
      filters,
      createdAt: new Date().toISOString(),
      useCount: 0
    };
    setSavedFilters(prev => {
      // If setting as default, unset other defaults for this user
      if (isDefault) {
        return [...prev.map(f => f.userId === userId ? {
          ...f,
          isDefault: false
        } : f), newFilter];
      }
      return [...prev, newFilter];
    });
    return newFilter;
  }, []);
  const updateFilter = useCallback((filterId: string, updates: Partial<SavedFilter>) => {
    setSavedFilters(prev => prev.map(f => {
      if (f.id === filterId) {
        // If setting as default, unset other defaults for this user
        if (updates.isDefault) {
          return {
            ...f,
            ...updates
          };
        }
        return {
          ...f,
          ...updates
        };
      }
      // Unset default for other filters if this one is being set as default
      if (updates.isDefault && f.userId === prev.find(pf => pf.id === filterId)?.userId) {
        return {
          ...f,
          isDefault: false
        };
      }
      return f;
    }));
  }, []);
  const deleteFilter = useCallback((filterId: string) => {
    setSavedFilters(prev => prev.filter(f => f.id !== filterId));
  }, []);
  const useFilter = useCallback((filterId: string) => {
    setSavedFilters(prev => prev.map(f => f.id === filterId ? {
      ...f,
      lastUsed: new Date().toISOString(),
      useCount: f.useCount + 1
    } : f));
  }, []);
  const setDefaultFilter = useCallback((userId: string, filterId: string) => {
    setSavedFilters(prev => prev.map(f => ({
      ...f,
      isDefault: f.id === filterId && f.userId === userId
    })));
  }, []);
  return {
    savedFilters,
    getFiltersForUser,
    getDefaultFilterForUser,
    saveFilter,
    updateFilter,
    deleteFilter,
    useFilter,
    setDefaultFilter
  };
}