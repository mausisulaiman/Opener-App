export type UserType = 'artist' | 'promoter';
export type SubscriptionTier = 'bronze' | 'silver' | 'gold' | 'platinum';
export type BillingCycle = 'monthly' | 'annual';
export type SubscriptionStatus = 'active' | 'canceled' | 'expired';
export interface SocialLinks {
  spotify?: string;
  soundcloud?: string;
  bandcamp?: string;
  instagram?: string;
  youtube?: string;
  website?: string;
}
export interface AudioFile {
  id: string;
  title: string;
  url: string;
  duration: string;
  uploadedAt: string;
}
export interface User {
  id: string;
  email: string;
  name: string;
  type: UserType;
  bandName?: string;
  avatar?: string;
  genres?: string[];
  location?: string;
  bio?: string;
  socialLinks?: SocialLinks;
  audioFiles?: AudioFile[];

  // Subscription fields
  subscriptionTier?: SubscriptionTier;
  subscriptionBilling?: BillingCycle;
  subscriptionStatus?: SubscriptionStatus;
  subscriptionStartDate?: string;
  subscriptionEndDate?: string;

  // Verification and review fields
  isVerified?: boolean;
  isPremium?: boolean;
  isTopRated?: boolean;
  responseTime?: string; // e.g., "< 24 hours", "< 1 hour"
}
export const mockUsers: User[] = [{
  id: 'u1',
  email: 'artist@example.com',
  name: 'Alex Turner',
  type: 'artist',
  bandName: 'Arctic Monkeys Cover Band',
  genres: ['Indie Rock', 'Alternative'],
  location: 'Austin, TX',
  bio: 'High-energy indie rock band covering Arctic Monkeys classics and original material. 5+ years of live experience playing venues across Texas.',
  avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  socialLinks: {
    spotify: 'https://open.spotify.com/artist/example',
    soundcloud: 'https://soundcloud.com/arcticmonkeyscover',
    bandcamp: 'https://arcticmonkeyscover.bandcamp.com',
    instagram: 'https://instagram.com/arcticmonkeyscover',
    youtube: 'https://youtube.com/@arcticmonkeyscover',
    website: 'https://arcticmonkeyscover.com'
  },
  audioFiles: [{
    id: 'audio-1',
    title: 'Do I Wanna Know (Cover)',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '3:42',
    uploadedAt: '2024-01-15'
  }, {
    id: 'audio-2',
    title: 'R U Mine (Live Recording)',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '4:18',
    uploadedAt: '2024-01-10'
  }],
  subscriptionTier: 'bronze',
  subscriptionStatus: 'active',
  subscriptionStartDate: '2023-01-01',
  isVerified: true,
  isTopRated: true,
  responseTime: '< 24 hours'
}, {
  id: 'u2',
  email: 'promoter@example.com',
  name: 'Sarah Jenkins',
  type: 'promoter',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  subscriptionTier: 'gold',
  subscriptionBilling: 'monthly',
  subscriptionStatus: 'active',
  subscriptionStartDate: '2023-06-15',
  subscriptionEndDate: '2024-06-15',
  isVerified: true,
  isPremium: true,
  responseTime: '< 1 hour'
}, {
  id: 'u3',
  email: 'booking@redriver.com',
  name: 'Red River Productions',
  type: 'promoter',
  subscriptionTier: 'platinum',
  subscriptionBilling: 'annual',
  subscriptionStatus: 'active',
  subscriptionStartDate: '2023-01-01',
  subscriptionEndDate: '2024-01-01',
  isVerified: true,
  isPremium: true,
  isTopRated: true,
  responseTime: '< 1 hour'
}, {
  id: 'u4',
  email: 'johnny@punk.com',
  name: 'Johnny Rotten',
  type: 'artist',
  bandName: 'The Pistols Tribute',
  genres: ['Punk', 'Rock'],
  location: 'Washington, DC',
  bio: 'Raw punk energy with a modern edge. We bring the chaos and the crowd goes wild.',
  socialLinks: {
    spotify: 'https://open.spotify.com/artist/pistolstribute',
    instagram: 'https://instagram.com/pistolstribute',
    youtube: 'https://youtube.com/@pistolstribute'
  },
  audioFiles: [{
    id: 'audio-3',
    title: 'Anarchy in the UK (Live)',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '3:15',
    uploadedAt: '2024-01-20'
  }],
  subscriptionTier: 'bronze',
  subscriptionStatus: 'active',
  isVerified: true,
  isTopRated: true,
  responseTime: '< 24 hours'
}];