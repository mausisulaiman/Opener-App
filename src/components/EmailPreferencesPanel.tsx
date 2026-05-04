import React from 'react';
import { Mail, Bell, Users, Calendar, TrendingUp } from 'lucide-react';
import { EmailPreferences } from '../data/mockEmailPreferences';
import { Card } from './ui/Card';
import { Select } from './ui/Select';
interface EmailPreferencesPanelProps {
  preferences: EmailPreferences;
  onUpdate: (updates: Partial<EmailPreferences>) => void;
}
export function EmailPreferencesPanel({
  preferences,
  onUpdate
}: EmailPreferencesPanelProps) {
  return <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Email Notifications
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Manage how and when you receive email notifications
        </p>
      </div>

      {/* New Opportunities */}
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              New Opportunities
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get notified about new gig opportunities that match your
              preferences
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={preferences.newOpportunities.enabled} onChange={e => onUpdate({
            newOpportunities: {
              ...preferences.newOpportunities,
              enabled: e.target.checked
            }
          })} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        {preferences.newOpportunities.enabled && <div className="ml-13 space-y-4 pl-6 border-l-2 border-gray-200 dark:border-gray-700">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Notification Frequency
              </label>
              <Select value={preferences.newOpportunities.frequency} onChange={e => onUpdate({
            newOpportunities: {
              ...preferences.newOpportunities,
              frequency: e.target.value as 'instant' | 'daily' | 'weekly'
            }
          })} options={[{
            value: 'instant',
            label: "Instant (as they're posted)"
          }, {
            value: 'daily',
            label: 'Daily Digest'
          }, {
            value: 'weekly',
            label: 'Weekly Summary'
          }]} />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={preferences.newOpportunities.matchingGenres} onChange={e => onUpdate({
              newOpportunities: {
                ...preferences.newOpportunities,
                matchingGenres: e.target.checked
              }
            })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Only matching my genres
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={preferences.newOpportunities.matchingLocation} onChange={e => onUpdate({
              newOpportunities: {
                ...preferences.newOpportunities,
                matchingLocation: e.target.checked
              }
            })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Only in my location
                </span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Minimum Compensation
              </label>
              <Select value={preferences.newOpportunities.minCompensation || 'any'} onChange={e => onUpdate({
            newOpportunities: {
              ...preferences.newOpportunities,
              minCompensation: e.target.value === 'any' ? undefined : e.target.value as 'paid' | 'door-split'
            }
          })} options={[{
            value: 'any',
            label: 'Any compensation type'
          }, {
            value: 'paid',
            label: 'Paid gigs only'
          }, {
            value: 'door-split',
            label: 'Paid or door split'
          }]} />
            </div>
          </div>}
      </Card>

      {/* Application Updates */}
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
            <Bell className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              Application Updates
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Stay informed about your application status and messages
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={preferences.applicationUpdates.enabled} onChange={e => onUpdate({
            applicationUpdates: {
              ...preferences.applicationUpdates,
              enabled: e.target.checked
            }
          })} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        {preferences.applicationUpdates.enabled && <div className="ml-13 space-y-2 pl-6 border-l-2 border-gray-200 dark:border-gray-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={preferences.applicationUpdates.statusChanges} onChange={e => onUpdate({
            applicationUpdates: {
              ...preferences.applicationUpdates,
              statusChanges: e.target.checked
            }
          })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Application status changes
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={preferences.applicationUpdates.newMessages} onChange={e => onUpdate({
            applicationUpdates: {
              ...preferences.applicationUpdates,
              newMessages: e.target.checked
            }
          })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                New messages from promoters
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={preferences.applicationUpdates.deadlineReminders} onChange={e => onUpdate({
            applicationUpdates: {
              ...preferences.applicationUpdates,
              deadlineReminders: e.target.checked
            }
          })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Application deadline reminders
              </span>
            </label>
          </div>}
      </Card>

      {/* Follower Activity */}
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
            <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              Follower Activity
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get updates about your followers and accounts you follow
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={preferences.followerActivity.enabled} onChange={e => onUpdate({
            followerActivity: {
              ...preferences.followerActivity,
              enabled: e.target.checked
            }
          })} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        {preferences.followerActivity.enabled && <div className="ml-13 space-y-2 pl-6 border-l-2 border-gray-200 dark:border-gray-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={preferences.followerActivity.newFollowers} onChange={e => onUpdate({
            followerActivity: {
              ...preferences.followerActivity,
              newFollowers: e.target.checked
            }
          })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                New followers
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={preferences.followerActivity.followingActivity} onChange={e => onUpdate({
            followerActivity: {
              ...preferences.followerActivity,
              followingActivity: e.target.checked
            }
          })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Activity from accounts I follow
              </span>
            </label>
          </div>}
      </Card>

      {/* Show Reminders */}
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
            <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              Show Reminders
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Receive reminders before your upcoming shows
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={preferences.showReminders.enabled} onChange={e => onUpdate({
            showReminders: {
              ...preferences.showReminders,
              enabled: e.target.checked
            }
          })} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        {preferences.showReminders.enabled && <div className="ml-13 space-y-4 pl-6 border-l-2 border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                Send reminders:
              </p>
              <div className="space-y-2">
                {[7, 3, 1].map(days => <label key={days} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={preferences.showReminders.daysBefore.includes(days)} onChange={e => {
                const newDays = e.target.checked ? [...preferences.showReminders.daysBefore, days].sort((a, b) => b - a) : preferences.showReminders.daysBefore.filter(d => d !== days);
                onUpdate({
                  showReminders: {
                    ...preferences.showReminders,
                    daysBefore: newDays
                  }
                });
              }} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {days} {days === 1 ? 'day' : 'days'} before
                    </span>
                  </label>)}
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={preferences.showReminders.includeLogistics} onChange={e => onUpdate({
            showReminders: {
              ...preferences.showReminders,
              includeLogistics: e.target.checked
            }
          })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Include logistics details (load-in time, contacts, etc.)
              </span>
            </label>
          </div>}
      </Card>

      {/* Marketing */}
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
            <Mail className="w-5 h-5 text-orange-600 dark:text-orange-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              Marketing & Updates
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Platform updates, tips, and promotional content
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={preferences.marketing.enabled} onChange={e => onUpdate({
            marketing: {
              ...preferences.marketing,
              enabled: e.target.checked
            }
          })} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        {preferences.marketing.enabled && <div className="ml-13 space-y-2 pl-6 border-l-2 border-gray-200 dark:border-gray-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={preferences.marketing.newsletter} onChange={e => onUpdate({
            marketing: {
              ...preferences.marketing,
              newsletter: e.target.checked
            }
          })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Monthly newsletter
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={preferences.marketing.productUpdates} onChange={e => onUpdate({
            marketing: {
              ...preferences.marketing,
              productUpdates: e.target.checked
            }
          })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Product updates and new features
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={preferences.marketing.tips} onChange={e => onUpdate({
            marketing: {
              ...preferences.marketing,
              tips: e.target.checked
            }
          })} className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Tips for getting more gigs
              </span>
            </label>
          </div>}
      </Card>
    </div>;
}