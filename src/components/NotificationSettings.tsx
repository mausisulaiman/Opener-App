import React from 'react';
import { Bell, Mail, Clock, MessageSquare, Calendar, Briefcase, Users } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Select } from './ui/Select';
import { useNotificationSettings } from '../hooks/useNotificationSettings';
import { useAuth } from '../hooks/useAuth';
export function NotificationSettings() {
  const {
    settings,
    updateEmailSettings,
    updateFrequency,
    updateQuietHours
  } = useNotificationSettings();
  const {
    user
  } = useAuth();
  return <div className="space-y-6">
      {/* Email Notifications */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Mail className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Email Notifications
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Manage when and how you receive email notifications
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={settings.email.enabled} onChange={e => updateEmailSettings('enabled', e.target.checked)} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        <div className="space-y-4">
          {/* New Openings */}
          {user?.type === 'artist' && <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    New Openings
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Matching your genres and location
                  </div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={settings.email.newOpenings} onChange={e => updateEmailSettings('newOpenings', e.target.checked)} disabled={!settings.email.enabled} className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600 peer-disabled:opacity-50"></div>
              </label>
            </div>}

          {/* Applications */}
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <div className="font-medium text-gray-900 dark:text-white">
                  {user?.type === 'artist' ? 'Application Updates' : 'New Applications'}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {user?.type === 'artist' ? 'When your applications are accepted or denied' : 'When artists apply to your openings'}
                </div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.email.applications} onChange={e => updateEmailSettings('applications', e.target.checked)} disabled={!settings.email.enabled} className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600 peer-disabled:opacity-50"></div>
            </label>
          </div>

          {/* Messages */}
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="font-medium text-gray-900 dark:text-white">
                  New Messages
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Direct messages from promoters and artists
                </div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.email.messages} onChange={e => updateEmailSettings('messages', e.target.checked)} disabled={!settings.email.enabled} className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600 peer-disabled:opacity-50"></div>
            </label>
          </div>

          {/* Show Reminders */}
          {user?.type === 'artist' && <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    Show Reminders
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    24 hours before your scheduled shows
                  </div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={settings.email.showReminders} onChange={e => updateEmailSettings('showReminders', e.target.checked)} disabled={!settings.email.enabled} className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600 peer-disabled:opacity-50"></div>
              </label>
            </div>}
        </div>
      </Card>

      {/* Frequency */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Email Frequency
        </h3>
        <Select value={settings.frequency} onChange={e => updateFrequency(e.target.value as any)} options={[{
        value: 'instant',
        label: 'Instant - Send emails immediately'
      }, {
        value: 'daily',
        label: 'Daily Digest - Once per day summary'
      }, {
        value: 'weekly',
        label: 'Weekly Digest - Once per week summary'
      }]} disabled={!settings.email.enabled} />
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          {settings.frequency === 'instant' && 'Receive emails as events happen in real-time'}
          {settings.frequency === 'daily' && 'Get a single email each morning with all activity from the previous day'}
          {settings.frequency === 'weekly' && 'Receive a weekly summary every Monday morning'}
        </p>
      </Card>

      {/* Quiet Hours */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Quiet Hours
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Pause notifications during specific hours
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={settings.quietHours.enabled} onChange={e => updateQuietHours({
            enabled: e.target.checked
          })} disabled={!settings.email.enabled} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600 peer-disabled:opacity-50"></div>
          </label>
        </div>

        {settings.quietHours.enabled && <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Start Time
              </label>
              <input type="time" value={settings.quietHours.start} onChange={e => updateQuietHours({
            start: e.target.value
          })} className="block w-full rounded-lg border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                End Time
              </label>
              <input type="time" value={settings.quietHours.end} onChange={e => updateQuietHours({
            end: e.target.value
          })} className="block w-full rounded-lg border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white" />
            </div>
          </div>}
      </Card>

      {/* Info Banner */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/50 rounded-xl p-4">
        <p className="text-sm text-indigo-800 dark:text-indigo-200">
          <strong>Note:</strong> Email notifications require a backend email
          service to be configured. These settings will be saved and applied
          once email functionality is enabled.
        </p>
      </div>
    </div>;
}