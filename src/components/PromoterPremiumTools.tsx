import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, DollarSign, Share2, Handshake, Building2, ChevronRight, Users, Target, Zap, Lock } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useAuth } from '../hooks/useAuth';
import { useSubscription } from '../hooks/useSubscription';
import { mockAttendancePredictions, mockPricingRecommendations, mockCrossPromotionCampaigns, mockSponsorMatches, mockVenueManagement } from '../data/mockPromoterTools';
export function PromoterPremiumTools() {
  const {
    user
  } = useAuth();
  const {
    checkFeatureAccess
  } = useSubscription();
  const [activeTab, setActiveTab] = useState<'attendance' | 'pricing' | 'promotion' | 'sponsors' | 'venues'>('attendance');
  const hasBasic = checkFeatureAccess('silver');
  const hasPro = checkFeatureAccess('gold');
  const hasEnterprise = checkFeatureAccess('platinum');
  const tools = [{
    id: 'attendance',
    name: 'Attendance Predictions',
    icon: Users,
    description: 'ML-based crowd size forecasting',
    requiredTier: 'silver',
    badge: 'Basic+'
  }, {
    id: 'pricing',
    name: 'Dynamic Pricing',
    description: 'AI-powered ticket pricing',
    icon: DollarSign,
    requiredTier: 'gold',
    badge: 'Pro+'
  }, {
    id: 'promotion',
    name: 'Cross-Promotion',
    description: 'Automated social & email',
    icon: Share2,
    requiredTier: 'silver',
    badge: 'Basic+'
  }, {
    id: 'sponsors',
    name: 'Sponsor Matching',
    description: 'Connect with local businesses',
    icon: Handshake,
    requiredTier: 'gold',
    badge: 'Pro+'
  }, {
    id: 'venues',
    name: 'Multi-Venue',
    description: 'Manage multiple locations',
    icon: Building2,
    requiredTier: 'gold',
    badge: 'Pro+'
  }];
  return <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <Zap className="w-6 h-6 mr-2 text-indigo-600 dark:text-indigo-400" />
            Premium Promoter Tools
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Advanced features to optimize your shows and revenue
          </p>
        </div>
        {!hasPro && <Link to="/pricing">
            <Button size="sm" variant="outline">
              Upgrade to Unlock
            </Button>
          </Link>}
      </div>

      {/* Tool Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tools.map(tool => {
        const hasAccess = checkFeatureAccess(tool.requiredTier as any);
        const Icon = tool.icon;
        return <button key={tool.id} onClick={() => hasAccess && setActiveTab(tool.id as any)} disabled={!hasAccess} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === tool.id ? 'bg-indigo-600 text-white shadow-lg' : hasAccess ? 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700' : 'bg-gray-100 dark:bg-gray-800/50 text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-60'}`}>
              <Icon className="w-4 h-4" />
              {tool.name}
              {!hasAccess && <Lock className="w-3 h-3" />}
            </button>;
      })}
      </div>

      {/* Tool Content */}
      {activeTab === 'attendance' && <AttendancePredictionView hasAccess={hasBasic} />}
      {activeTab === 'pricing' && <DynamicPricingView hasAccess={hasPro} />}
      {activeTab === 'promotion' && <CrossPromotionView hasAccess={hasBasic} />}
      {activeTab === 'sponsors' && <SponsorMatchingView hasAccess={hasPro} />}
      {activeTab === 'venues' && <MultiVenueView hasAccess={hasPro} />}
    </div>;
}
function AttendancePredictionView({
  hasAccess
}: {
  hasAccess: boolean;
}) {
  if (!hasAccess) {
    return <LockedFeatureCard feature="Attendance Predictions" tier="Basic" />;
  }
  const prediction = mockAttendancePredictions[0];
  return <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {prediction.headliner}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {prediction.venue} •{' '}
              {new Date(prediction.showDate).toLocaleDateString()}
            </p>
          </div>
          <Badge variant="success">
            {prediction.confidenceLevel}% Confidence
          </Badge>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 mb-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Predicted Attendance
            </p>
            <p className="text-5xl font-bold text-indigo-600 dark:text-indigo-400">
              {prediction.predictedAttendance}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Based on {prediction.historicalComparison.similarShows} similar
              shows
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-medium text-gray-900 dark:text-white text-sm">
            Key Factors
          </h4>
          {prediction.factors.map((factor, i) => <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className={`w-2 h-2 rounded-full mt-1.5 ${factor.impact === 'positive' ? 'bg-green-500' : factor.impact === 'negative' ? 'bg-red-500' : 'bg-gray-400'}`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {factor.name}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {factor.description}
                </p>
              </div>
            </div>)}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Recommendations
        </h3>
        <div className="space-y-3">
          {prediction.recommendations.map((rec, i) => <div key={i} className="flex items-start gap-3 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700 dark:text-gray-300">{rec}</p>
            </div>)}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-3">
            Historical Comparison
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {prediction.historicalComparison.similarShows}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Similar Shows
              </p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {prediction.historicalComparison.averageAttendance}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Avg Attendance
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>;
}
function DynamicPricingView({
  hasAccess
}: {
  hasAccess: boolean;
}) {
  if (!hasAccess) {
    return <LockedFeatureCard feature="Dynamic Pricing" tier="Pro" />;
  }
  const pricing = mockPricingRecommendations[0];
  return <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
          Pricing Recommendation
        </h3>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Current Price
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${pricing.currentPrice}
              </p>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Recommended
              </p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${pricing.recommendedPrice}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
              Optimal Price Range
            </p>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="h-2 bg-gradient-to-r from-yellow-400 via-green-500 to-yellow-400 rounded-full" />
                <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">
                  <span>${pricing.priceRange.min}</span>
                  <span>${pricing.recommendedPrice}</span>
                  <span>${pricing.priceRange.max}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-3">
              Reasoning
            </h4>
            <ul className="space-y-2">
              {pricing.reasoning.map((reason, i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="text-green-500 mt-0.5">✓</span>
                  {reason}
                </li>)}
            </ul>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
          Demand Indicators
        </h3>

        <div className="space-y-4 mb-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Social Buzz
              </span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {pricing.demandIndicators.socialBuzz}%
              </span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{
              width: `${pricing.demandIndicators.socialBuzz}%`
            }} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {pricing.demandIndicators.ticketInquiries}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Ticket Inquiries
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {pricing.demandIndicators.competingEvents}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Competing Events
              </p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-3">
            Dynamic Adjustments
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Early Bird
              </span>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                ${pricing.dynamicAdjustments.earlyBird}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Last Minute
              </span>
              <span className="text-sm font-bold text-orange-600 dark:text-orange-400">
                ${pricing.dynamicAdjustments.lastMinute}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Group (4+)
              </span>
              <span className="text-sm font-bold text-green-600 dark:text-green-400">
                ${pricing.dynamicAdjustments.groupDiscount}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </div>;
}
function CrossPromotionView({
  hasAccess
}: {
  hasAccess: boolean;
}) {
  if (!hasAccess) {
    return <LockedFeatureCard feature="Cross-Promotion Automation" tier="Basic" />;
  }
  const campaign = mockCrossPromotionCampaigns[0];
  return <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Active Campaign
        </h3>
        <Badge variant="success">{campaign.status}</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
          <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {campaign.totalReach.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Total Reach
          </p>
        </div>
        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {campaign.conversions}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Conversions
          </p>
        </div>
        <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
          <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {campaign.scheduledPosts.length}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Posts</p>
        </div>
        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {campaign.emailCampaign?.openRate}%
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Email Open Rate
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium text-gray-900 dark:text-white text-sm">
          Scheduled Posts
        </h4>
        {campaign.scheduledPosts.map((post, i) => <div key={i} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <div className="flex items-start justify-between mb-2">
              <Badge variant="outline" className="capitalize">
                {post.platform}
              </Badge>
              <Badge variant="success">{post.status}</Badge>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              {post.content}
            </p>
            {post.engagement && <div className="flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                <span>❤️ {post.engagement.likes}</span>
                <span>🔄 {post.engagement.shares}</span>
                <span>🔗 {post.engagement.clicks}</span>
              </div>}
          </div>)}
      </div>
    </Card>;
}
function SponsorMatchingView({
  hasAccess
}: {
  hasAccess: boolean;
}) {
  if (!hasAccess) {
    return <LockedFeatureCard feature="Sponsor Matching" tier="Pro" />;
  }
  return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {mockSponsorMatches.map(sponsor => <Card key={sponsor.id} className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">
                {sponsor.businessName}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {sponsor.businessType}
              </p>
            </div>
            <Badge variant="success">{sponsor.matchScore}% Match</Badge>
          </div>

          <div className="space-y-3 mb-4">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                Budget Range
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                ${sponsor.sponsorshipBudget.min.toLocaleString()} - $
                {sponsor.sponsorshipBudget.max.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                Sponsorship Types
              </p>
              <div className="flex flex-wrap gap-1">
                {sponsor.sponsorshipTypes.map(type => <Badge key={type} variant="outline" className="text-xs">
                    {type.replace('_', ' ')}
                  </Badge>)}
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Previous: {sponsor.previousSponsored} events
              </p>
            </div>
          </div>

          <Button fullWidth size="sm">
            Contact Sponsor
          </Button>
        </Card>)}
    </div>;
}
function MultiVenueView({
  hasAccess
}: {
  hasAccess: boolean;
}) {
  if (!hasAccess) {
    return <LockedFeatureCard feature="Multi-Venue Management" tier="Pro" />;
  }
  return <div className="space-y-4">
      {mockVenueManagement.map(venue => <Card key={venue.id} className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {venue.venueName}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {venue.location} • Capacity: {venue.capacity}
              </p>
            </div>
            <Badge variant="success">{venue.status}</Badge>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {venue.activeShows}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Active
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {venue.upcomingShows}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Upcoming
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                ${(venue.totalRevenue / 1000).toFixed(1)}k
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Revenue
              </p>
            </div>
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {venue.averageAttendance}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Avg Attend
              </p>
            </div>
            <div className="flex items-center justify-center">
              <Button variant="outline" size="sm" fullWidth>
                Manage
              </Button>
            </div>
          </div>
        </Card>)}
    </div>;
}
function LockedFeatureCard({
  feature,
  tier
}: {
  feature: string;
  tier: string;
}) {
  return <Card className="p-12 text-center">
      <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        {feature}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
        Upgrade to {tier} tier or higher to unlock this premium feature.
      </p>
      <Link to="/pricing">
        <Button size="lg">Upgrade Now</Button>
      </Link>
    </Card>;
}