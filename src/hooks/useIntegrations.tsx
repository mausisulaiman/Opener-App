import React, { useEffect, useState } from 'react';
export interface Integration {
  id: string;
  name: string;
  type: 'music' | 'social' | 'calendar' | 'accounting' | 'email';
  provider: string;
  icon: string;
  connected: boolean;
  connectedAt?: Date;
  lastSync?: Date;
  autoSync: boolean;
  permissions: string[];
  data?: any;
}
export interface SpotifyData {
  artistId: string;
  artistName: string;
  followers: number;
  topTracks: {
    id: string;
    name: string;
    plays: number;
    previewUrl: string;
  }[];
  monthlyListeners: number;
}
export interface SocialMediaData {
  platform: 'instagram' | 'tiktok' | 'facebook' | 'twitter';
  username: string;
  followers: number;
  posts: number;
  engagement: number;
  lastPost?: Date;
}
export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  location?: string;
  description?: string;
  source: 'google' | 'apple' | 'outlook';
}
export interface AccountingData {
  provider: 'quickbooks' | 'freshbooks' | 'xero';
  income: number;
  expenses: number;
  invoices: {
    id: string;
    amount: number;
    status: 'paid' | 'pending' | 'overdue';
    date: Date;
  }[];
  lastSync: Date;
}
export interface EmailMarketingData {
  provider: 'mailchimp' | 'sendgrid' | 'convertkit';
  subscribers: number;
  lists: {
    id: string;
    name: string;
    subscribers: number;
  }[];
  campaigns: {
    id: string;
    name: string;
    sent: number;
    opens: number;
    clicks: number;
  }[];
}
export const AVAILABLE_INTEGRATIONS = {
  spotify: {
    name: 'Spotify',
    type: 'music' as const,
    provider: 'spotify',
    icon: '🎵',
    description: 'Auto-import your music and artist stats',
    permissions: ['Read artist profile', 'Access top tracks', 'View analytics'],
    features: ['Import music automatically', 'Display monthly listeners', 'Show top tracks', 'Sync artist bio']
  },
  appleMusic: {
    name: 'Apple Music',
    type: 'music' as const,
    provider: 'apple',
    icon: '🍎',
    description: 'Connect your Apple Music artist profile',
    permissions: ['Read artist profile', 'Access music catalog'],
    features: ['Import music catalog', 'Display artist stats', 'Sync album artwork', 'Show streaming data']
  },
  instagram: {
    name: 'Instagram',
    type: 'social' as const,
    provider: 'instagram',
    icon: '📷',
    description: 'Auto-share bookings and updates',
    permissions: ['Post to feed', 'Post to stories', 'Read insights'],
    features: ['Auto-post bookings', 'Share show updates', 'Import follower count', 'Display engagement']
  },
  tiktok: {
    name: 'TikTok',
    type: 'social' as const,
    provider: 'tiktok',
    icon: '🎬',
    description: 'Share your shows with your TikTok audience',
    permissions: ['Post videos', 'Read analytics'],
    features: ['Auto-post show clips', 'Share booking announcements', 'Import follower stats', 'Track video performance']
  },
  googleCalendar: {
    name: 'Google Calendar',
    type: 'calendar' as const,
    provider: 'google',
    icon: '📅',
    description: 'Sync shows to your calendar',
    permissions: ['Read calendar', 'Create events', 'Update events'],
    features: ['Auto-sync show dates', 'Create calendar events', 'Send reminders', 'Block off travel time']
  },
  quickbooks: {
    name: 'QuickBooks',
    type: 'accounting' as const,
    provider: 'quickbooks',
    icon: '💼',
    description: 'Sync income and expenses automatically',
    permissions: ['Read transactions', 'Create invoices', 'View reports'],
    features: ['Auto-categorize income', 'Track expenses', 'Generate invoices', 'Tax reporting']
  },
  freshbooks: {
    name: 'FreshBooks',
    type: 'accounting' as const,
    provider: 'freshbooks',
    icon: '📊',
    description: 'Manage your music business finances',
    permissions: ['Read transactions', 'Create invoices'],
    features: ['Track show income', 'Manage expenses', 'Client invoicing', 'Financial reports']
  },
  mailchimp: {
    name: 'Mailchimp',
    type: 'email' as const,
    provider: 'mailchimp',
    icon: '📧',
    description: 'Email your fans about upcoming shows',
    permissions: ['Send campaigns', 'Manage lists', 'View analytics'],
    features: ['Auto-email show announcements', 'Build fan lists', 'Track email opens', 'Segment audiences']
  }
};
export function useIntegrations() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);
  // Initialize with mock connected integrations
  useEffect(() => {
    const mockIntegrations: Integration[] = [{
      id: '1',
      name: 'Spotify',
      type: 'music',
      provider: 'spotify',
      icon: '🎵',
      connected: true,
      connectedAt: new Date('2024-01-15'),
      lastSync: new Date(),
      autoSync: true,
      permissions: ['Read artist profile', 'Access top tracks'],
      data: {
        artistName: 'Sarah Chen',
        followers: 12500,
        monthlyListeners: 45000
      }
    }];
    setIntegrations(mockIntegrations);
  }, []);
  // Connect integration (OAuth flow)
  const connectIntegration = async (provider: string): Promise<boolean> => {
    setIsConnecting(true);
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000));
    const config = AVAILABLE_INTEGRATIONS[provider as keyof typeof AVAILABLE_INTEGRATIONS];
    const newIntegration: Integration = {
      id: Date.now().toString(),
      name: config.name,
      type: config.type,
      provider: config.provider,
      icon: config.icon,
      connected: true,
      connectedAt: new Date(),
      lastSync: new Date(),
      autoSync: true,
      permissions: config.permissions
    };
    setIntegrations(prev => [...prev, newIntegration]);
    setIsConnecting(false);
    return true;
  };
  // Disconnect integration
  const disconnectIntegration = async (integrationId: string): Promise<boolean> => {
    setIntegrations(prev => prev.map(i => i.id === integrationId ? {
      ...i,
      connected: false,
      lastSync: undefined
    } : i));
    return true;
  };
  // Toggle auto-sync
  const toggleAutoSync = (integrationId: string) => {
    setIntegrations(prev => prev.map(i => i.id === integrationId ? {
      ...i,
      autoSync: !i.autoSync
    } : i));
  };
  // Sync integration data
  const syncIntegration = async (integrationId: string): Promise<boolean> => {
    const integration = integrations.find(i => i.id === integrationId);
    if (!integration) return false;
    // Simulate sync
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIntegrations(prev => prev.map(i => i.id === integrationId ? {
      ...i,
      lastSync: new Date()
    } : i));
    return true;
  };
  // Get integration by provider
  const getIntegration = (provider: string): Integration | undefined => {
    return integrations.find(i => i.provider === provider);
  };
  // Check if integration is connected
  const isConnected = (provider: string): boolean => {
    const integration = getIntegration(provider);
    return integration?.connected || false;
  };
  // Import Spotify data
  const importSpotifyData = async (): Promise<SpotifyData | null> => {
    const spotify = getIntegration('spotify');
    if (!spotify?.connected) return null;
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      artistId: 'artist-123',
      artistName: 'Sarah Chen',
      followers: 12500,
      topTracks: [{
        id: '1',
        name: 'Midnight Drive',
        plays: 125000,
        previewUrl: 'https://...'
      }, {
        id: '2',
        name: 'City Lights',
        plays: 98000,
        previewUrl: 'https://...'
      }, {
        id: '3',
        name: 'Summer Nights',
        plays: 87000,
        previewUrl: 'https://...'
      }],
      monthlyListeners: 45000
    };
  };
  // Share to social media
  const shareToSocial = async (platform: 'instagram' | 'tiktok', content: {
    text: string;
    image?: string;
    link?: string;
  }): Promise<boolean> => {
    const integration = getIntegration(platform);
    if (!integration?.connected) return false;
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    return true;
  };
  // Sync to calendar
  const syncToCalendar = async (event: Omit<CalendarEvent, 'id' | 'source'>): Promise<boolean> => {
    const calendar = getIntegration('google');
    if (!calendar?.connected) return false;
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  };
  // Create accounting invoice
  const createInvoice = async (provider: 'quickbooks' | 'freshbooks', invoice: {
    clientName: string;
    amount: number;
    description: string;
    dueDate: Date;
  }): Promise<boolean> => {
    const accounting = getIntegration(provider);
    if (!accounting?.connected) return false;
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    return true;
  };
  // Send email campaign
  const sendEmailCampaign = async (campaign: {
    subject: string;
    content: string;
    listId: string;
  }): Promise<boolean> => {
    const email = getIntegration('mailchimp');
    if (!email?.connected) return false;
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    return true;
  };
  return {
    integrations,
    isConnecting,
    connectIntegration,
    disconnectIntegration,
    toggleAutoSync,
    syncIntegration,
    getIntegration,
    isConnected,
    importSpotifyData,
    shareToSocial,
    syncToCalendar,
    createInvoice,
    sendEmailCampaign,
    AVAILABLE_INTEGRATIONS
  };
}