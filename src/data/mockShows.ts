export interface Show {
  id: string;
  openingId: string;
  artistId: string;
  artistName: string;
  promoterId?: string;
  venue: string;
  location: string;
  date: string;
  loadInTime: string;
  soundCheckTime: string;
  doorsTime: string;
  setTime: string;
  setLength: number; // in minutes
  headliner: string;
  compensation: string;
  amount?: string;
  status: 'confirmed' | 'pending' | 'completed';
  technicalRequirements: {
    backline: string[];
    inputs: number;
    monitors: number;
    specialRequests?: string;
  };
  notes?: string;
  // Review tracking
  artistReviewed?: boolean;
  promoterReviewed?: boolean;
}
export interface SetlistSong {
  id: string;
  title: string;
  duration: number; // in minutes
  notes?: string;
}
export interface Setlist {
  id: string;
  showId: string;
  songs: SetlistSong[];
  totalDuration: number;
}
export const mockShows: Show[] = [{
  id: 's1',
  openingId: '1',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Cover Band',
  promoterId: 'u3',
  venue: 'The Velvet Lounge',
  location: 'Austin, TX',
  date: '2023-11-15',
  loadInTime: '18:00',
  soundCheckTime: '18:30',
  doorsTime: '20:00',
  setTime: '20:30',
  setLength: 45,
  headliner: 'Neon Trees',
  compensation: 'paid',
  amount: '$250',
  status: 'completed',
  technicalRequirements: {
    backline: ['Drum kit', 'Bass amp', 'Guitar amp'],
    inputs: 8,
    monitors: 4,
    specialRequests: 'Need two vocal mics with stands'
  },
  notes: 'Parking available in back lot. Load in through rear entrance.',
  artistReviewed: true,
  promoterReviewed: true
}, {
  id: 's2',
  openingId: '3',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Cover Band',
  promoterId: 'u2',
  venue: '9:30 Club',
  location: 'Washington, DC',
  date: '2023-12-01',
  loadInTime: '17:00',
  soundCheckTime: '17:45',
  doorsTime: '19:30',
  setTime: '20:00',
  setLength: 40,
  headliner: 'IDLES',
  compensation: 'paid',
  amount: '$500',
  status: 'completed',
  technicalRequirements: {
    backline: ['Full backline provided'],
    inputs: 10,
    monitors: 6,
    specialRequests: 'Wireless system for vocals preferred'
  },
  notes: 'Green room on second floor. Catering provided.',
  artistReviewed: true,
  promoterReviewed: true
}, {
  id: 's3',
  openingId: '5',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Cover Band',
  promoterId: 'u2',
  venue: 'Empty Bottle',
  location: 'Chicago, IL',
  date: '2023-11-25',
  loadInTime: '19:00',
  soundCheckTime: '19:30',
  doorsTime: '21:00',
  setTime: '21:30',
  setLength: 30,
  headliner: 'Ty Segall',
  compensation: 'paid',
  amount: '$400',
  status: 'pending',
  technicalRequirements: {
    backline: ['Drum kit', 'Amps available'],
    inputs: 6,
    monitors: 3
  }
}, {
  id: 's4',
  openingId: '2',
  artistId: 'u4',
  artistName: 'The Pistols Tribute',
  promoterId: 'u2',
  venue: 'Basement East',
  location: 'Nashville, TN',
  date: '2023-11-20',
  loadInTime: '18:00',
  soundCheckTime: '18:45',
  doorsTime: '20:00',
  setTime: '20:30',
  setLength: 30,
  headliner: 'The Lone Bellow',
  compensation: 'door-split',
  status: 'completed',
  technicalRequirements: {
    backline: ['Acoustic setup'],
    inputs: 4,
    monitors: 2
  },
  notes: 'Intimate venue. Keep volume moderate during soundcheck.',
  artistReviewed: true,
  promoterReviewed: true
}];
export const mockSetlists: Setlist[] = [{
  id: 'set1',
  showId: 's1',
  songs: [{
    id: 'song1',
    title: 'Do I Wanna Know?',
    duration: 4
  }, {
    id: 'song2',
    title: 'R U Mine?',
    duration: 3,
    notes: 'High energy opener'
  }, {
    id: 'song3',
    title: 'Fluorescent Adolescent',
    duration: 3
  }, {
    id: 'song4',
    title: 'Crying Lightning',
    duration: 4
  }, {
    id: 'song5',
    title: 'Arabella',
    duration: 3
  }, {
    id: 'song6',
    title: "Why'd You Only Call Me When You're High?",
    duration: 3
  }, {
    id: 'song7',
    title: '505',
    duration: 4,
    notes: 'Slow down, emotional'
  }, {
    id: 'song8',
    title: 'I Bet You Look Good on the Dancefloor',
    duration: 3
  }, {
    id: 'song9',
    title: 'When the Sun Goes Down',
    duration: 3
  }],
  totalDuration: 30
}, {
  id: 'set2',
  showId: 's2',
  songs: [{
    id: 'song10',
    title: 'Brianstorm',
    duration: 3
  }, {
    id: 'song11',
    title: 'Teddy Picker',
    duration: 3
  }, {
    id: 'song12',
    title: 'The View from the Afternoon',
    duration: 4
  }, {
    id: 'song13',
    title: 'Dancing Shoes',
    duration: 2
  }, {
    id: 'song14',
    title: 'Fake Tales of San Francisco',
    duration: 3
  }, {
    id: 'song15',
    title: 'From the Ritz to the Rubble',
    duration: 3
  }, {
    id: 'song16',
    title: 'A Certain Romance',
    duration: 5,
    notes: 'Closer - big finish'
  }],
  totalDuration: 23
}];