import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Filter } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { DisputeCard } from '../components/DisputeCard';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { useAuth } from '../hooks/useAuth';
import { useDisputes } from '../hooks/useDisputes';
export function DisputesPage() {
  const {
    user
  } = useAuth();
  const {
    getDisputesForUser
  } = useDisputes();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'oldest' | 'priority'>('recent');
  if (!user) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400">
            Please log in to view disputes
          </p>
        </div>
      </div>;
  }
  const allDisputes = getDisputesForUser(user.id);
  // Filter disputes
  let filteredDisputes = allDisputes;
  if (filterStatus !== 'all') {
    filteredDisputes = filteredDisputes.filter(d => d.status === filterStatus);
  }
  // Sort disputes
  const sortedDisputes = [...filteredDisputes].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.filedAt).getTime() - new Date(a.filedAt).getTime();
      case 'oldest':
        return new Date(a.filedAt).getTime() - new Date(b.filedAt).getTime();
      case 'priority':
        const priorityOrder = {
          high: 3,
          medium: 2,
          low: 1
        };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      default:
        return 0;
    }
  });
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Disputes
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            View and manage your dispute cases
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800 dark:text-blue-200">
              <p className="font-semibold mb-1">Dispute Resolution Process</p>
              <p>
                Our team reviews all disputes within 24-48 hours. Both parties
                can communicate through the dispute thread. We aim to mediate
                fairly and reach a resolution that respects our community
                guidelines.
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1">
            <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} options={[{
            value: 'all',
            label: 'All Disputes'
          }, {
            value: 'open',
            label: 'Open'
          }, {
            value: 'under_review',
            label: 'Under Review'
          }, {
            value: 'resolved',
            label: 'Resolved'
          }, {
            value: 'closed',
            label: 'Closed'
          }]} />
          </div>
          <div className="flex-1">
            <Select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)} options={[{
            value: 'recent',
            label: 'Most Recent'
          }, {
            value: 'oldest',
            label: 'Oldest First'
          }, {
            value: 'priority',
            label: 'Priority'
          }]} />
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing {sortedDisputes.length} of {allDisputes.length} disputes
          </p>
        </div>

        {/* Disputes List */}
        {sortedDisputes.length > 0 ? <div className="space-y-4">
            {sortedDisputes.map(dispute => <DisputeCard key={dispute.id} dispute={dispute} currentUserId={user.id} />)}
          </div> : <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
            <AlertCircle className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              {filterStatus === 'all' ? 'No disputes filed' : `No ${filterStatus} disputes`}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              {filterStatus === 'all' ? "You haven't filed any disputes yet. We hope it stays that way!" : 'Try adjusting your filters to see more results.'}
            </p>
            {filterStatus !== 'all' && <Button variant="outline" onClick={() => setFilterStatus('all')}>
                Show All Disputes
              </Button>}
          </div>}
      </main>

      <Footer />
    </div>;
}