export interface PressKit {
  id: string;
  artistId: string;

  // Basic info
  artistName: string;
  genre: string[];
  location: string;

  // Bio
  shortBio: string; // 50-100 words
  mediumBio: string; // 150-250 words
  longBio: string; // 400-600 words

  // Key facts
  keyFacts: string[];
  achievements: string[];

  // One-sheet
  oneSheet: {
    headline: string;
    tagline: string;
    highlights: string[];
    stats: {
      label: string;
      value: string;
    }[];
    quotes: {
      text: string;
      source: string;
    }[];
  };

  // Media
  photos: {
    url: string;
    caption: string;
    credit?: string;
    resolution: string;
  }[];
  videos: {
    url: string;
    title: string;
    type: 'live' | 'music-video' | 'interview' | 'behind-scenes';
  }[];

  // Audio
  tracks: {
    title: string;
    url: string;
    duration: number;
    featured: boolean;
  }[];

  // Contact
  contact: {
    booking: string;
    press: string;
    management?: string;
    website: string;
    social: {
      instagram?: string;
      facebook?: string;
      twitter?: string;
      spotify?: string;
      youtube?: string;
    };
  };

  // Design
  template: 'modern' | 'classic' | 'minimal' | 'bold';
  primaryColor: string;

  // Status
  status: 'draft' | 'published';
  lastUpdated: string;
  version: number;
}
export interface BioSuggestion {
  id: string;
  version: 'short' | 'medium' | 'long';
  tone: 'professional' | 'casual' | 'edgy' | 'poetic';
  content: string;
  strengths: string[];
  useCase: string;
}
export interface OneSheetTemplate {
  id: string;
  name: string;
  description: string;
  style: 'modern' | 'classic' | 'minimal' | 'bold';
  previewUrl: string;
  sections: string[];
}
export const mockPressKit: PressKit = {
  id: 'pk1',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Tribute',
  genre: ['rock', 'indie'],
  location: 'Austin, TX',
  shortBio: "Austin's premier Arctic Monkeys tribute band, delivering high-energy performances that capture the raw intensity and infectious energy of the Sheffield legends. With sold-out shows across Texas and a dedicated following, we bring the AM experience to life.",
  mediumBio: 'Arctic Monkeys Tribute is Austin\'s most authentic recreation of the Sheffield rock legends. Formed in 2021, the band has quickly become a fixture in the Texas music scene, selling out venues across the state and building a passionate fanbase. With meticulous attention to detail in both sound and performance, the band captures everything that makes Arctic Monkeys special - from the driving riffs of "R U Mine?" to the atmospheric beauty of "505." The four-piece lineup features seasoned musicians who share a deep love for AM\'s catalog, delivering performances that are both technically precise and emotionally powerful. Having played over 40 shows in the past year, including multiple sold-out performances at The Velvet Lounge and Mohawk Austin, the band has proven their ability to draw crowds and create unforgettable live experiences.',
  longBio: "Arctic Monkeys Tribute emerged from Austin's vibrant music scene in 2021 with a singular mission: to bring the electrifying energy and musical brilliance of Arctic Monkeys to fans across Texas and beyond. What started as a passion project among four seasoned musicians has evolved into one of the region's most sought-after tribute acts, consistently selling out venues and earning rave reviews from fans and promoters alike.\n\nThe band's success stems from their unwavering commitment to authenticity. Every guitar tone, every vocal inflection, every stage move is carefully studied and recreated to capture the essence of an Arctic Monkeys performance. But this isn't mere imitation - it's a celebration of the music that has defined a generation. The band members bring their own artistry and energy to each performance, creating shows that feel both familiar and fresh.\n\nOver the past two years, Arctic Monkeys Tribute has played more than 40 shows across Texas, including multiple sold-out performances at prestigious venues like The Velvet Lounge, Mohawk Austin, and Deep Ellum Art Company. Their shows consistently draw 280+ attendees, with fans traveling from across the state to experience their performances. The band has built a reputation for professionalism, reliability, and most importantly, delivering shows that leave audiences wanting more.\n\nThe setlist spans Arctic Monkeys' entire catalog, from the raw energy of early hits like \"I Bet You Look Good on the Dancefloor\" to the sophisticated rock of AM-era tracks like \"Do I Wanna Know?\" Each show is carefully crafted to take audiences on a journey through the band's evolution, with dynamic pacing that keeps energy high throughout the night.",
  keyFacts: ['Based in Austin, TX', 'Formed in 2021', '40+ shows in past year', 'Consistent 280+ attendance', 'Multiple sold-out performances', '8 shows at The Velvet Lounge', 'Featured on local radio (KUTX)'],
  achievements: ['Sold out The Velvet Lounge (300 capacity) - November 2023', 'Featured on KUTX Local Music Spotlight', 'Named "Best Tribute Band" by Austin Chronicle readers', 'Played Austin City Limits Festival pre-party', '1,500+ Instagram followers in 18 months'],
  oneSheet: {
    headline: "Austin's Premier Arctic Monkeys Tribute",
    tagline: 'Bringing the Sheffield sound to Texas',
    highlights: ['Sold-out shows across Texas', '280+ average attendance', 'Professional, reliable, high-energy', 'Full AM catalog from debut to latest', 'Proven draw in 300-500 capacity venues'],
    stats: [{
      label: 'Shows Played',
      value: '42'
    }, {
      label: 'Average Attendance',
      value: '280'
    }, {
      label: 'Sold-Out Shows',
      value: '8'
    }, {
      label: 'Social Followers',
      value: '1,500+'
    }],
    quotes: [{
      text: "This band consistently delivers incredible performances. They're professional, reliable, and always draw a great crowd.",
      source: 'Sarah Jenkins, The Velvet Lounge'
    }, {
      text: 'One of the most professional acts we work with. Their shows are always well-attended and the audience loves them.',
      source: 'Alex Thompson, Deep Ellum Art Company'
    }]
  },
  photos: [{
    url: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1200',
    caption: 'Live at The Velvet Lounge',
    credit: 'Photo by Jane Smith',
    resolution: '1200x800'
  }, {
    url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200',
    caption: 'Sold-out crowd at Mohawk Austin',
    resolution: '1200x800'
  }],
  videos: [{
    url: 'https://example.com/live-reel.mp4',
    title: 'Fall 2023 Tour Highlights',
    type: 'live'
  }],
  tracks: [{
    title: 'Do I Wanna Know? (Live)',
    url: 'https://example.com/track1.mp3',
    duration: 272,
    featured: true
  }, {
    title: 'R U Mine? (Live)',
    url: 'https://example.com/track2.mp3',
    duration: 201,
    featured: true
  }],
  contact: {
    booking: 'booking@amtribute.com',
    press: 'press@amtribute.com',
    website: 'https://amtribute.com',
    social: {
      instagram: '@amtributeband',
      facebook: 'AMTributeBand',
      spotify: 'arctic-monkeys-tribute'
    }
  },
  template: 'modern',
  primaryColor: '#1a1a1a',
  status: 'published',
  lastUpdated: '2023-11-20T10:00:00Z',
  version: 3
};
export const mockBioSuggestions: BioSuggestion[] = [{
  id: 'bs1',
  version: 'short',
  tone: 'professional',
  content: "Austin's premier Arctic Monkeys tribute band, delivering high-energy performances that capture the raw intensity and infectious energy of the Sheffield legends. With sold-out shows across Texas and a dedicated following, we bring the AM experience to life.",
  strengths: ['Concise', 'Professional', 'Highlights key achievements'],
  useCase: 'Perfect for social media bios, event listings, and quick introductions'
}, {
  id: 'bs2',
  version: 'short',
  tone: 'edgy',
  content: 'Four musicians. One mission: Bring the Arctic Monkeys experience to Texas. Loud guitars. Sold-out shows. No compromises. This is how tribute should sound.',
  strengths: ['Punchy', 'Memorable', 'Captures attitude'],
  useCase: 'Great for rock-focused venues and younger audiences'
}, {
  id: 'bs3',
  version: 'medium',
  tone: 'professional',
  content: 'Arctic Monkeys Tribute is Austin\'s most authentic recreation of the Sheffield rock legends. Formed in 2021, the band has quickly become a fixture in the Texas music scene, selling out venues across the state and building a passionate fanbase. With meticulous attention to detail in both sound and performance, the band captures everything that makes Arctic Monkeys special - from the driving riffs of "R U Mine?" to the atmospheric beauty of "505."',
  strengths: ['Detailed', 'Credible', 'Shows expertise'],
  useCase: 'Ideal for press releases, booking submissions, and venue websites'
}];
export const mockOneSheetTemplates: OneSheetTemplate[] = [{
  id: 'ost1',
  name: 'Modern Professional',
  description: 'Clean, contemporary design with bold typography and striking photos',
  style: 'modern',
  previewUrl: 'https://example.com/template1.jpg',
  sections: ['Header', 'Bio', 'Stats', 'Testimonials', 'Photos', 'Contact']
}, {
  id: 'ost2',
  name: 'Classic Rock',
  description: 'Vintage-inspired design with gritty textures and bold colors',
  style: 'bold',
  previewUrl: 'https://example.com/template2.jpg',
  sections: ['Header', 'Bio', 'Highlights', 'Press Quotes', 'Photos', 'Contact']
}, {
  id: 'ost3',
  name: 'Minimal Clean',
  description: 'Minimalist design focusing on content with plenty of white space',
  style: 'minimal',
  previewUrl: 'https://example.com/template3.jpg',
  sections: ['Header', 'Bio', 'Key Facts', 'Photos', 'Contact']
}];
export function getPressKit(artistId: string): PressKit | null {
  if (artistId === 'u1') return mockPressKit;
  return null;
}
export function generateBioSuggestions(artistData: {
  name: string;
  genre: string[];
  location: string;
  achievements: string[];
  stats: any;
}, tone: 'professional' | 'casual' | 'edgy' | 'poetic' = 'professional'): BioSuggestion[] {
  // In real app, this would use AI to generate suggestions
  return mockBioSuggestions.filter(bs => bs.tone === tone);
}
export function getOneSheetTemplates(): OneSheetTemplate[] {
  return mockOneSheetTemplates;
}