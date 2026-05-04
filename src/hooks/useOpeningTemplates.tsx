import React, { useCallback, useState } from 'react';
import { mockOpeningTemplates, OpeningTemplate, getTemplatesForPromoter, getFavoriteTemplates, getMostUsedTemplates } from '../data/mockOpeningTemplates';
export function useOpeningTemplates() {
  const [templates, setTemplates] = useState<OpeningTemplate[]>(mockOpeningTemplates);
  const getTemplates = useCallback((promoterId: string) => {
    return templates.filter(t => t.promoterId === promoterId);
  }, [templates]);
  const getFavorites = useCallback((promoterId: string) => {
    return templates.filter(t => t.promoterId === promoterId && t.isFavorite);
  }, [templates]);
  const getMostUsed = useCallback((promoterId: string, limit: number = 5) => {
    return templates.filter(t => t.promoterId === promoterId).sort((a, b) => b.timesUsed - a.timesUsed).slice(0, limit);
  }, [templates]);
  const createTemplate = useCallback((templateData: Omit<OpeningTemplate, 'id' | 'timesUsed' | 'createdAt' | 'lastModified'>) => {
    const newTemplate: OpeningTemplate = {
      ...templateData,
      id: `ot${Date.now()}`,
      timesUsed: 0,
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    };
    setTemplates(prev => [...prev, newTemplate]);
    return newTemplate;
  }, []);
  const updateTemplate = useCallback((templateId: string, updates: Partial<OpeningTemplate>) => {
    setTemplates(prev => prev.map(t => t.id === templateId ? {
      ...t,
      ...updates,
      lastModified: new Date().toISOString()
    } : t));
  }, []);
  const deleteTemplate = useCallback((templateId: string) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
  }, []);
  const toggleFavorite = useCallback((templateId: string) => {
    setTemplates(prev => prev.map(t => t.id === templateId ? {
      ...t,
      isFavorite: !t.isFavorite,
      lastModified: new Date().toISOString()
    } : t));
  }, []);
  const recordTemplateUse = useCallback((templateId: string) => {
    setTemplates(prev => prev.map(t => t.id === templateId ? {
      ...t,
      timesUsed: t.timesUsed + 1,
      lastUsed: new Date().toISOString()
    } : t));
  }, []);
  return {
    templates,
    getTemplates,
    getFavorites,
    getMostUsed,
    createTemplate,
    updateTemplate,
    deleteTemplate,
    toggleFavorite,
    recordTemplateUse
  };
}