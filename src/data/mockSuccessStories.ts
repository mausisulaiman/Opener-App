export interface SuccessStory {
  id: string;
  artistId: string;
  artistName: string;
  bandName?: string;
  genre: string[];
  location: string;

  // Journey
  startDate: string;
  milestones: {
    date: string;
    title: string;
    description: string;
  }[];

  // Metrics
  metrics: {
    showsBooked: number;
    venuesPlayed: number;
    fansGained: number;
    revenueGrowth: number; // percentage
  };

  // Story
  challenge: string;
  solution: string;
  result: string;
  quote: string;

  // Media
  profileImage?: string;
  coverImage?: string;
  featured: boolean;
  publishedAt: string;
}
export const mockSuccessStories: SuccessStory[] = [{
  id: 'story1',
  artistId: 'u1',
  artistName: 'Alex Turner',
  bandName: 'Arctic Monkeys Cover Band',
  genre: ['Rock', 'Indie'],
  location: 'Austin, TX',
  startDate: '2023-01-15',
  milestones: [{
    date: '2023-01-15',
    title: 'Joined Opener',
    description: 'Started with Bronze tier, booking local shows'
  }, {
    date: '2023-03-01',
    title: 'First Regional Tour',
    description: 'Booked 8-show Texas tour using platform'
  }, {
    date: '2023-06-15',
    title: 'Upgraded to Silver',
    description: 'Needed more applications and analytics'
  }, {
    date: '2023-09-01',
    title: 'Opened for National Act',
    description: 'Landed opening slot for touring band at 9:30 Club'
  }, {
    date: '2023-11-15',
    title: 'Sustainable Income',
    description: 'Now booking 12-15 shows per month profitably'
  }],
  metrics: {
    showsBooked: 87,
    venuesPlayed: 34,
    fansGained: 2400,
    revenueGrowth: 340
  },
  challenge: "We were struggling to break out of our local scene. Cold emailing venues got us nowhere, and we didn't know how to find the right opportunities.",
  solution: "Opener gave us direct access to promoters actively looking for bands like us. The platform's filters helped us find shows that matched our sound and draw. We used the analytics to improve our pitch.",
  result: "In 10 months, we went from playing 2 shows a month locally to touring regionally 3 weeks per month. Our average guarantee tripled, and we're now making sustainable income from music.",
  quote: 'Opener transformed our career. We went from hobbyists to professional touring musicians in less than a year.',
  featured: true,
  publishedAt: '2023-11-20T10:00:00Z'
}, {
  id: 'story2',
  artistId: 'u8',
  artistName: 'Maya Rodriguez',
  bandName: 'The Midnight Collective',
  genre: ['Electronic', 'Indie'],
  location: 'Brooklyn, NY',
  startDate: '2023-02-01',
  milestones: [{
    date: '2023-02-01',
    title: 'Platform Discovery',
    description: 'Found Opener through Reddit recommendation'
  }, {
    date: '2023-04-15',
    title: 'First Festival Slot',
    description: 'Booked through platform connection'
  }, {
    date: '2023-07-01',
    title: 'Mentor Match',
    description: 'Connected with experienced electronic artist'
  }, {
    date: '2023-10-01',
    title: 'East Coast Tour',
    description: 'Successfully routed 15-show tour'
  }],
  metrics: {
    showsBooked: 62,
    venuesPlayed: 28,
    fansGained: 3200,
    revenueGrowth: 280
  },
  challenge: "As an electronic artist, I struggled to find venues that understood my setup and sound. Traditional booking channels weren't working.",
  solution: "Opener's genre-specific filters and tech rider features made it easy to find venues equipped for electronic acts. The mentor program connected me with someone who'd been through it.",
  result: 'Built a sustainable touring circuit across the East Coast. Now booking 10-12 shows monthly with proper technical support.',
  quote: 'The mentor program alone was worth it. Having someone who understood the electronic scene was invaluable.',
  featured: true,
  publishedAt: '2023-11-18T10:00:00Z'
}];
export function getFeaturedStories(): SuccessStory[] {
  return mockSuccessStories.filter(s => s.featured);
}
export function getStoriesByGenre(genre: string): SuccessStory[] {
  return mockSuccessStories.filter(s => s.genre.includes(genre));
}