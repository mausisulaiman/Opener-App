import React, { useEffect, useState } from 'react';
import { mockApplications, Application } from '../data/mockApplications';
import { mockOpenings } from '../data/mockOpenings';
export function useApplicationTracking() {
  const [applications, setApplications] = useState<Application[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('opener_applications');
      if (saved) {
        return JSON.parse(saved);
      }
    }
    return mockApplications;
  });
  // Check for expired applications on mount
  useEffect(() => {
    const checkExpiry = () => {
      const now = new Date();
      let hasChanges = false;
      const updatedApps = applications.map(app => {
        // Skip if already final state
        if (['accepted', 'denied', 'expired'].includes(app.status)) return app;
        const opening = mockOpenings.find(o => o.id === app.openingId);
        if (!opening) return app;
        const showDate = new Date(opening.date);
        // If show date has passed and status is still pending/under_review
        if (showDate < now) {
          hasChanges = true;
          return {
            ...app,
            status: 'expired' as const,
            statusHistory: [...app.statusHistory, {
              status: 'expired' as const,
              timestamp: now.toISOString()
            }]
          };
        }
        return app;
      });
      if (hasChanges) {
        setApplications(updatedApps);
      }
    };
    checkExpiry();
  }, []); // Run once on mount
  // Persist changes
  useEffect(() => {
    localStorage.setItem('opener_applications', JSON.stringify(applications));
  }, [applications]);
  const markAsViewed = (applicationId: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id !== applicationId) return app;
      // If already viewed or in final state, don't update
      if (app.viewedAt || ['accepted', 'denied', 'expired'].includes(app.status)) return app;
      const now = new Date().toISOString();
      return {
        ...app,
        status: 'under_review',
        viewedAt: now,
        statusHistory: [...app.statusHistory, {
          status: 'under_review',
          timestamp: now
        }]
      };
    }));
  };
  const updateStatus = (applicationId: string, newStatus: Application['status']) => {
    setApplications(prev => prev.map(app => {
      if (app.id !== applicationId) return app;
      const now = new Date().toISOString();
      return {
        ...app,
        status: newStatus,
        statusHistory: [...app.statusHistory, {
          status: newStatus,
          timestamp: now
        }]
      };
    }));
  };
  const getApplication = (id: string) => applications.find(a => a.id === id);
  const getArtistApplications = (artistId: string) => applications.filter(a => a.artistId === artistId);
  const getOpeningApplications = (openingId: string) => applications.filter(a => a.openingId === openingId);
  return {
    applications,
    markAsViewed,
    updateStatus,
    getApplication,
    getArtistApplications,
    getOpeningApplications
  };
}