import React, { useCallback, useState } from 'react';
import { mockReminders, Reminder, ReminderStatus } from '../data/mockReminders';
export function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>(mockReminders);
  const getRemindersForUser = useCallback((userId: string) => {
    return reminders.filter(r => r.userId === userId);
  }, [reminders]);
  const getPendingReminders = useCallback((userId: string) => {
    return reminders.filter(r => r.userId === userId && r.status === 'pending');
  }, [reminders]);
  const getRemindersForShow = useCallback((showId: string) => {
    return reminders.filter(r => r.showId === showId);
  }, [reminders]);
  const updateReminderStatus = useCallback((reminderId: string, status: ReminderStatus) => {
    setReminders(prev => prev.map(r => r.id === reminderId ? {
      ...r,
      status,
      ...(status === 'sent' && {
        sentAt: new Date().toISOString()
      }),
      ...(status === 'dismissed' && {
        dismissedAt: new Date().toISOString()
      })
    } : r));
  }, []);
  const snoozeReminder = useCallback((reminderId: string, hours: number) => {
    const snoozedUntil = new Date();
    snoozedUntil.setHours(snoozedUntil.getHours() + hours);
    setReminders(prev => prev.map(r => r.id === reminderId ? {
      ...r,
      status: 'snoozed',
      snoozedUntil: snoozedUntil.toISOString()
    } : r));
  }, []);
  const createReminder = useCallback((reminderData: Omit<Reminder, 'id' | 'status'>) => {
    const newReminder: Reminder = {
      ...reminderData,
      id: `rem${Date.now()}`,
      status: 'pending'
    };
    setReminders(prev => [...prev, newReminder]);
    return newReminder;
  }, []);
  const dismissReminder = useCallback((reminderId: string) => {
    updateReminderStatus(reminderId, 'dismissed');
  }, [updateReminderStatus]);
  return {
    reminders,
    getRemindersForUser,
    getPendingReminders,
    getRemindersForShow,
    updateReminderStatus,
    snoozeReminder,
    createReminder,
    dismissReminder
  };
}