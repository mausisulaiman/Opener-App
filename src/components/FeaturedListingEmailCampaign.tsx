import React, { useState } from 'react';
import { Mail, Send, Users, TrendingUp, CheckCircle, X } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
interface EmailCampaign {
  id: string;
  name: string;
  subject: string;
  targetAudience: 'all_artists' | 'all_promoters' | 'inactive_users' | 'high_activity';
  status: 'draft' | 'scheduled' | 'sent';
  sentCount?: number;
  openRate?: number;
  clickRate?: number;
  conversions?: number;
}
const MOCK_CAMPAIGNS: EmailCampaign[] = [{
  id: '1',
  name: 'Artist Profile Boost - Spring Campaign',
  subject: '🎸 Get Discovered: Feature Your Profile for 30 Days',
  targetAudience: 'all_artists',
  status: 'sent',
  sentCount: 1250,
  openRate: 34.2,
  clickRate: 12.8,
  conversions: 47
}, {
  id: '2',
  name: 'Promoter Show Boost - Weekend Special',
  subject: '🎤 Fill Your Show Faster: 3x More Applications',
  targetAudience: 'all_promoters',
  status: 'sent',
  sentCount: 380,
  openRate: 42.1,
  clickRate: 18.5,
  conversions: 23
}, {
  id: '3',
  name: 'Re-engagement - Inactive Artists',
  subject: '✨ Special Offer: 50% Off Featured Listings',
  targetAudience: 'inactive_users',
  status: 'scheduled',
  sentCount: 0,
  openRate: 0,
  clickRate: 0,
  conversions: 0
}];
export function FeaturedListingEmailCampaign() {
  const [campaigns] = useState<EmailCampaign[]>(MOCK_CAMPAIGNS);
  const [selectedCampaign, setSelectedCampaign] = useState<EmailCampaign | null>(null);
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'sent':
        return <Badge variant="success">
            <CheckCircle className="w-3 h-3 mr-1" />
            Sent
          </Badge>;
      case 'scheduled':
        return <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            Scheduled
          </Badge>;
      case 'draft':
        return <Badge variant="outline">Draft</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };
  const getAudienceLabel = (audience: string) => {
    const labels: Record<string, string> = {
      all_artists: 'All Artists',
      all_promoters: 'All Promoters',
      inactive_users: 'Inactive Users',
      high_activity: 'High Activity Users'
    };
    return labels[audience] || audience;
  };
  return <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
            <Mail className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
            Featured Listing Campaigns
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Email campaigns promoting featured listings
          </p>
        </div>
        <Button size="sm">
          <Send className="w-4 h-4 mr-2" />
          New Campaign
        </Button>
      </div>

      {/* Campaign Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            Total Sent
          </p>
          <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {campaigns.reduce((sum, c) => sum + (c.sentCount || 0), 0).toLocaleString()}
          </p>
        </div>
        <div className="p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            Avg Open Rate
          </p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {(campaigns.reduce((sum, c) => sum + (c.openRate || 0), 0) / campaigns.filter(c => c.status === 'sent').length).toFixed(1)}
            %
          </p>
        </div>
        <div className="p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            Avg Click Rate
          </p>
          <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {(campaigns.reduce((sum, c) => sum + (c.clickRate || 0), 0) / campaigns.filter(c => c.status === 'sent').length).toFixed(1)}
            %
          </p>
        </div>
        <div className="p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            Conversions
          </p>
          <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            {campaigns.reduce((sum, c) => sum + (c.conversions || 0), 0)}
          </p>
        </div>
      </div>

      {/* Campaign List */}
      <div className="space-y-3">
        {campaigns.map(campaign => <div key={campaign.id} onClick={() => setSelectedCampaign(campaign)} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                  {campaign.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {campaign.subject}
                </p>
                <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <Users className="w-3 h-3 mr-1" />
                    {getAudienceLabel(campaign.targetAudience)}
                  </div>
                  {campaign.sentCount && campaign.sentCount > 0 && <>
                      <span>•</span>
                      <span>{campaign.sentCount.toLocaleString()} sent</span>
                    </>}
                </div>
              </div>
              {getStatusBadge(campaign.status)}
            </div>

            {campaign.status === 'sent' && <div className="grid grid-cols-3 gap-4 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Open Rate
                  </p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {campaign.openRate}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Click Rate
                  </p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {campaign.clickRate}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Conversions
                  </p>
                  <p className="text-sm font-bold text-green-600 dark:text-green-400">
                    {campaign.conversions}
                  </p>
                </div>
              </div>}
          </div>)}
      </div>

      {/* Campaign Detail Modal */}
      {selectedCampaign && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedCampaign(null)}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-2xl w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {selectedCampaign.name}
                </h3>
                {getStatusBadge(selectedCampaign.status)}
              </div>
              <button onClick={() => setSelectedCampaign(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Subject Line
                </p>
                <p className="text-gray-900 dark:text-white">
                  {selectedCampaign.subject}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Target Audience
                </p>
                <p className="text-gray-900 dark:text-white">
                  {getAudienceLabel(selectedCampaign.targetAudience)}
                </p>
              </div>

              {selectedCampaign.status === 'sent' && <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Revenue Generated
                    </p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      $
                      {((selectedCampaign.conversions || 0) * 149).toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Estimated from {selectedCampaign.conversions} conversions
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Conversion Rate
                    </p>
                    <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      {((selectedCampaign.conversions || 0) / (selectedCampaign.sentCount || 1) * 100).toFixed(2)}
                      %
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {selectedCampaign.conversions} /{' '}
                      {selectedCampaign.sentCount} recipients
                    </p>
                  </div>
                </div>}
            </div>
          </div>
        </div>}
    </Card>;
}