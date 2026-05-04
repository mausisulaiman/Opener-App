import React, { useState } from 'react';
import { Ban, CheckCircle, XCircle, Eye, MessageSquare, AlertTriangle } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useBanSystem, BanRecord, UnbanRequest } from '../hooks/useBanSystem';
export function AdminBanManagement() {
  const {
    bans,
    unbanRequests,
    liftBan,
    reviewUnbanRequest,
    getActiveBans,
    getPendingUnbanRequests
  } = useBanSystem();
  const [activeTab, setActiveTab] = useState<'bans' | 'appeals'>('bans');
  const [selectedBan, setSelectedBan] = useState<BanRecord | null>(null);
  const [selectedAppeal, setSelectedAppeal] = useState<UnbanRequest | null>(null);
  const activeBans = getActiveBans();
  const pendingAppeals = getPendingUnbanRequests();
  const handleLiftBan = async (banId: string) => {
    if (confirm('Are you sure you want to lift this ban?')) {
      const reason = prompt('Reason for lifting ban:');
      if (reason) {
        await liftBan(banId, 'admin-1', reason);
        alert('Ban lifted successfully');
        setSelectedBan(null);
      }
    }
  };
  const handleReviewAppeal = async (requestId: string, approved: boolean) => {
    const notes = prompt(`${approved ? 'Approval' : 'Rejection'} notes:`);
    if (notes) {
      await reviewUnbanRequest(requestId, approved, 'admin-1', notes);
      alert(`Appeal ${approved ? 'approved' : 'rejected'} successfully`);
      setSelectedAppeal(null);
    }
  };
  return <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Active Bans
            </p>
            <Ban className="w-5 h-5 text-red-600 dark:text-red-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {activeBans.length}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Pending Appeals
            </p>
            <MessageSquare className="w-5 h-5 text-orange-600 dark:text-orange-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {pendingAppeals.length}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Bans
            </p>
            <AlertTriangle className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {bans.length}
          </p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex gap-6">
          <button onClick={() => setActiveTab('bans')} className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'bans' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}>
            Active Bans ({activeBans.length})
          </button>
          <button onClick={() => setActiveTab('appeals')} className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'appeals' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}>
            Unban Appeals ({pendingAppeals.length})
          </button>
        </div>
      </div>

      {/* Active Bans Tab */}
      {activeTab === 'bans' && <div className="space-y-4">
          {activeBans.map(ban => <Card key={ban.id} className="p-6 border-2 border-red-500">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {ban.userName}
                    </h3>
                    <Badge className={ban.banType === 'permanent' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'}>
                      {ban.banType}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {ban.reason.replace('_', ' ')}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {ban.userEmail} • {ban.userType} • Banned:{' '}
                    {ban.bannedAt.toLocaleDateString()}
                    {ban.expiresAt && ` • Expires: ${ban.expiresAt.toLocaleDateString()}`}
                  </p>
                  <p className="text-sm text-gray-900 dark:text-white mb-3">
                    {ban.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                    <span>{ban.totalViolations} violations</span>
                    {ban.appealStatus && <>
                        <span>•</span>
                        <span className="capitalize">
                          Appeal: {ban.appealStatus}
                        </span>
                      </>}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button size="sm" variant="outline" onClick={() => setSelectedBan(ban)}>
                    <Eye className="w-4 h-4 mr-2" />
                    Details
                  </Button>
                  <Button size="sm" onClick={() => handleLiftBan(ban.id)} className="bg-green-600 hover:bg-green-700 text-white">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Lift Ban
                  </Button>
                </div>
              </div>
            </Card>)}
          {activeBans.length === 0 && <Card className="p-12 text-center">
              <Ban className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No Active Bans
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                All users are in good standing
              </p>
            </Card>}
        </div>}

      {/* Appeals Tab */}
      {activeTab === 'appeals' && <div className="space-y-4">
          {pendingAppeals.map(appeal => {
        const ban = bans.find(b => b.id === appeal.banId);
        return <Card key={appeal.id} className="p-6 border-2 border-orange-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {appeal.userName}
                      </h3>
                      <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                        Pending Review
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Submitted: {appeal.submittedAt.toLocaleDateString()}
                    </p>
                    {ban && <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg mb-3">
                        <p className="text-sm font-medium text-red-900 dark:text-red-100 mb-1">
                          Original Ban: {ban.reason.replace('_', ' ')}
                        </p>
                        <p className="text-sm text-red-800 dark:text-red-200">
                          {ban.description}
                        </p>
                      </div>}
                    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg mb-3">
                      <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                        Appeal Reason:
                      </p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {appeal.reason}
                      </p>
                    </div>
                    {appeal.additionalInfo && <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                        <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                          Additional Information:
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          {appeal.additionalInfo}
                        </p>
                      </div>}
                  </div>
                  <div className="flex flex-col gap-2 ml-4">
                    <Button size="sm" onClick={() => handleReviewAppeal(appeal.id, true)} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button size="sm" onClick={() => handleReviewAppeal(appeal.id, false)} className="bg-red-600 hover:bg-red-700 text-white">
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              </Card>;
      })}
          {pendingAppeals.length === 0 && <Card className="p-12 text-center">
              <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No Pending Appeals
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                All appeals have been reviewed
              </p>
            </Card>}
        </div>}
    </div>;
}