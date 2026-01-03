import React, { useCallback, useState } from 'react';
import { mockGuestLists, GuestList, GuestEntry, getTotalGuestsCount, getCheckedInCount } from '../data/mockGuestLists';
export function useGuestList() {
  const [guestLists, setGuestLists] = useState<GuestList[]>(mockGuestLists);
  const getGuestListForShow = useCallback((showId: string) => {
    return guestLists.find(gl => gl.showId === showId);
  }, [guestLists]);
  const getGuestListsForArtist = useCallback((artistId: string) => {
    return guestLists.filter(gl => gl.artistId === artistId);
  }, [guestLists]);
  const addGuest = useCallback((guestListId: string, guest: Omit<GuestEntry, 'id' | 'checkedIn'>) => {
    setGuestLists(prev => prev.map(gl => gl.id === guestListId ? {
      ...gl,
      guests: [...gl.guests, {
        ...guest,
        id: `g${Date.now()}`,
        checkedIn: false
      }],
      lastModified: new Date().toISOString()
    } : gl));
  }, []);
  const removeGuest = useCallback((guestListId: string, guestId: string) => {
    setGuestLists(prev => prev.map(gl => gl.id === guestListId ? {
      ...gl,
      guests: gl.guests.filter(g => g.id !== guestId),
      lastModified: new Date().toISOString()
    } : gl));
  }, []);
  const updateGuest = useCallback((guestListId: string, guestId: string, updates: Partial<GuestEntry>) => {
    setGuestLists(prev => prev.map(gl => gl.id === guestListId ? {
      ...gl,
      guests: gl.guests.map(g => g.id === guestId ? {
        ...g,
        ...updates
      } : g),
      lastModified: new Date().toISOString()
    } : gl));
  }, []);
  const checkInGuest = useCallback((guestListId: string, guestId: string) => {
    setGuestLists(prev => prev.map(gl => gl.id === guestListId ? {
      ...gl,
      guests: gl.guests.map(g => g.id === guestId ? {
        ...g,
        checkedIn: true,
        checkedInAt: new Date().toISOString()
      } : g),
      lastModified: new Date().toISOString()
    } : gl));
  }, []);
  const submitGuestList = useCallback((guestListId: string) => {
    setGuestLists(prev => prev.map(gl => gl.id === guestListId ? {
      ...gl,
      status: 'submitted',
      submittedAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    } : gl));
  }, []);
  const approveGuestList = useCallback((guestListId: string) => {
    setGuestLists(prev => prev.map(gl => gl.id === guestListId ? {
      ...gl,
      status: 'approved',
      approvedAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    } : gl));
  }, []);
  const lockGuestList = useCallback((guestListId: string) => {
    setGuestLists(prev => prev.map(gl => gl.id === guestListId ? {
      ...gl,
      status: 'locked',
      lastModified: new Date().toISOString()
    } : gl));
  }, []);
  const getTotalGuests = useCallback((guestList: GuestList) => {
    return getTotalGuestsCount(guestList);
  }, []);
  const getCheckedIn = useCallback((guestList: GuestList) => {
    return getCheckedInCount(guestList);
  }, []);
  return {
    guestLists,
    getGuestListForShow,
    getGuestListsForArtist,
    addGuest,
    removeGuest,
    updateGuest,
    checkInGuest,
    submitGuestList,
    approveGuestList,
    lockGuestList,
    getTotalGuests,
    getCheckedIn
  };
}