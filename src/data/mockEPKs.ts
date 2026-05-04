export interface PressPhoto {
  id: string;
  url: string;
  caption?: string;
  photographer?: string;
  isHero: boolean;
}
export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon?: string;
}
export interface SocialLinks {
  website?: string;
  instagram?: string;
  facebook?: string;
  twitter?: string;
  spotify?: string;
  appleMusic?: string;
  bandcamp?: string;
  soundcloud?: string;
  youtube?: string;
}
export interface EPK {
  id: string;
  artistId: string;
  artistName: string;

  // Bio
  shortBio: string; // 2-3 sentences
  fullBio: string; // Full story

  // Press Photos
  pressPhotos: PressPhoto[];

  // Achievements
  achievements: Achievement[];

  // Social Links
  socialLinks: SocialLinks;

  // Tech Info
  techRiderId?: string;

  // Contact
  bookingEmail: string;
  managementContact?: string;

  // Stats
  views: number;
  downloads: number;

  // Metadata
  createdAt: string;
  lastModified: string;
  isPublic: boolean;
}
export const mockEPKs: EPK[] = [{
  id: 'epk1',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Cover Band',
  shortBio: 'High-energy Arctic Monkeys tribute band from Austin, TX. Delivering authentic performances of AM classics with precision and passion.',
  fullBio: `Arctic Monkeys Cover Band is a five-piece tribute act dedicated to recreating the raw energy and indie rock brilliance of Arctic Monkeys. Formed in 2019 in Austin, Texas, the band has quickly become a favorite on the local circuit, known for their faithful renditions and electric stage presence.

Our setlist spans the entire Arctic Monkeys catalog, from early hits like "I Bet You Look Good on the Dancefloor" to recent favorites from "Tranquility Base Hotel & Casino." Each member brings years of performance experience and a deep appreciation for the source material, resulting in shows that capture both the sound and spirit of the original band.

We've performed at major venues across Texas including Stubb's BBQ, The Mohawk, and Emo's, consistently drawing crowds of 200-500 fans. Our attention to detail extends beyond the music—from Alex Turner's signature vocal delivery to the band's iconic stage aesthetic, we deliver an authentic Arctic Monkeys experience.

Whether you're booking a festival, club show, or private event, we bring professional-grade equipment, a polished performance, and an enthusiastic fanbase ready to sing along to every word.`,
  pressPhotos: [{
    id: 'pp1',
    url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
    caption: "Live at Stubb's BBQ, Austin TX",
    photographer: 'Sarah Martinez',
    isHero: true
  }, {
    id: 'pp2',
    url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    caption: 'Performing at The Mohawk',
    isHero: false
  }, {
    id: 'pp3',
    url: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800',
    caption: 'Band promo shot',
    photographer: 'Mike Chen',
    isHero: false
  }],
  achievements: [{
    id: 'ach1',
    title: 'Austin Music Awards Nominee',
    description: 'Nominated for Best Tribute Band 2023',
    date: '2023-06-15'
  }, {
    id: 'ach2',
    title: "Sold Out Emo's",
    description: "First tribute band to sell out Emo's main room (500 capacity)",
    date: '2023-03-20'
  }, {
    id: 'ach3',
    title: '100+ Shows Performed',
    description: 'Milestone reached across Texas venues',
    date: '2023-09-01'
  }],
  socialLinks: {
    website: 'https://arcticmonkeyscoverband.com',
    instagram: 'https://instagram.com/amcoverbandatx',
    facebook: 'https://facebook.com/amcoverbandatx',
    spotify: 'https://open.spotify.com/artist/example',
    youtube: 'https://youtube.com/@amcoverbandatx'
  },
  techRiderId: 'tr1',
  bookingEmail: 'booking@amcoverband.com',
  managementContact: 'Sarah Johnson - sarah@amcoverband.com',
  views: 1247,
  downloads: 89,
  createdAt: '2023-01-15T10:00:00Z',
  lastModified: '2023-11-01T14:30:00Z',
  isPublic: true
}];
export function getEPKForArtist(artistId: string): EPK | undefined {
  return mockEPKs.find(epk => epk.artistId === artistId);
}
export function getPublicEPK(epkId: string): EPK | undefined {
  const epk = mockEPKs.find(e => e.id === epkId);
  return epk?.isPublic ? epk : undefined;
}