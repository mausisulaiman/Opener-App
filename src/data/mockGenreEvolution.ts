export interface GenreSnapshot {
  date: string;
  primaryGenre: string;
  subGenres: string[];
  confidence: number; // 0-100

  // Evidence
  basedOn: {
    setlists: number;
    venuesPlayed: number;
    audienceReception: number;
  };
}
export interface GenreEvolution {
  artistId: string;

  // Timeline
  snapshots: GenreSnapshot[];

  // Current state
  currentGenres: string[];
  emergingGenres: string[];

  // Evolution metrics
  evolutionRate: 'stable' | 'gradual' | 'rapid';
  direction: 'narrowing' | 'expanding' | 'shifting';

  // Predictions
  predictedGenres: string[];
  confidence: number;

  // Recommendations
  crossoverVenues: Array<{
    venueId: string;
    venueName: string;
    city: string;
    reason: string;
    matchScore: number;
  }>;
}
export interface CrossoverOpportunity {
  id: string;
  venueId: string;
  venueName: string;
  city: string;
  capacity: number;

  // Genre alignment
  primaryGenres: string[];
  crossoverGenres: string[];

  // Why it's a crossover opportunity
  reason: string;
  matchScore: number;

  // Success indicators
  similarArtistsSuccessRate: number;
  averageAttendance: number;

  // Timing
  bestTimeToApply: string;
  seasonality: string;
}
export const mockGenreEvolution: GenreEvolution = {
  artistId: 'u1',
  snapshots: [{
    date: '2023-01-01',
    primaryGenre: 'rock',
    subGenres: ['alternative rock', 'garage rock'],
    confidence: 85,
    basedOn: {
      setlists: 8,
      venuesPlayed: 5,
      audienceReception: 82
    }
  }, {
    date: '2023-04-01',
    primaryGenre: 'rock',
    subGenres: ['indie rock', 'alternative rock', 'garage rock'],
    confidence: 88,
    basedOn: {
      setlists: 12,
      venuesPlayed: 8,
      audienceReception: 85
    }
  }, {
    date: '2023-07-01',
    primaryGenre: 'indie rock',
    subGenres: ['indie rock', 'alternative rock', 'post-punk'],
    confidence: 90,
    basedOn: {
      setlists: 16,
      venuesPlayed: 12,
      audienceReception: 88
    }
  }, {
    date: '2023-10-01',
    primaryGenre: 'indie rock',
    subGenres: ['indie rock', 'post-punk', 'alternative rock', 'shoegaze'],
    confidence: 92,
    basedOn: {
      setlists: 20,
      venuesPlayed: 15,
      audienceReception: 90
    }
  }],
  currentGenres: ['indie rock', 'post-punk', 'alternative rock', 'shoegaze'],
  emergingGenres: ['shoegaze', 'post-punk'],
  evolutionRate: 'gradual',
  direction: 'expanding',
  predictedGenres: ['indie rock', 'post-punk', 'shoegaze', 'dream pop'],
  confidence: 85,
  crossoverVenues: [{
    venueId: 'v15',
    venueName: 'The Echo',
    city: 'Los Angeles',
    reason: 'Strong shoegaze/post-punk scene, perfect for your evolving sound',
    matchScore: 92
  }, {
    venueId: 'v16',
    venueName: 'Elsewhere',
    city: 'Brooklyn',
    reason: 'Books indie rock transitioning to experimental sounds',
    matchScore: 88
  }, {
    venueId: 'v17',
    venueName: 'Cheer Up Charlies',
    city: 'Austin',
    reason: 'Local venue embracing your genre evolution',
    matchScore: 85
  }]
};
export const mockCrossoverOpportunities: CrossoverOpportunity[] = [{
  id: 'co1',
  venueId: 'v15',
  venueName: 'The Echo',
  city: 'Los Angeles',
  capacity: 250,
  primaryGenres: ['indie rock', 'shoegaze', 'dream pop'],
  crossoverGenres: ['post-punk', 'alternative'],
  reason: "You're evolving into shoegaze territory - this venue specializes in that crossover. 78% of indie rock bands who added shoegaze elements successfully booked here.",
  matchScore: 92,
  similarArtistsSuccessRate: 78,
  averageAttendance: 210,
  bestTimeToApply: 'Spring/Fall',
  seasonality: 'Year-round strong'
}, {
  id: 'co2',
  venueId: 'v16',
  venueName: 'Elsewhere',
  city: 'Brooklyn',
  capacity: 400,
  primaryGenres: ['indie rock', 'experimental', 'post-punk'],
  crossoverGenres: ['alternative', 'electronic'],
  reason: "Your post-punk influences align perfectly with this venue's aesthetic. They actively seek bands pushing genre boundaries.",
  matchScore: 88,
  similarArtistsSuccessRate: 72,
  averageAttendance: 320,
  bestTimeToApply: 'Fall',
  seasonality: 'Peak: Sept-Nov'
}, {
  id: 'co3',
  venueId: 'v17',
  venueName: 'Cheer Up Charlies',
  city: 'Austin',
  capacity: 200,
  primaryGenres: ['indie', 'experimental', 'electronic'],
  crossoverGenres: ['rock', 'post-punk'],
  reason: 'Local Austin venue perfect for testing your evolving sound. Supportive crowd open to experimentation.',
  matchScore: 85,
  similarArtistsSuccessRate: 82,
  averageAttendance: 170,
  bestTimeToApply: 'Any time',
  seasonality: 'Consistent year-round'
}];
export function getGenreEvolution(artistId: string): GenreEvolution | null {
  if (artistId === 'u1') return mockGenreEvolution;
  return null;
}
export function detectGenreShift(snapshots: GenreSnapshot[]): {
  hasShifted: boolean;
  shiftType: 'expansion' | 'refinement' | 'pivot' | 'stable';
  newGenres: string[];
  droppedGenres: string[];
} {
  if (snapshots.length < 2) {
    return {
      hasShifted: false,
      shiftType: 'stable',
      newGenres: [],
      droppedGenres: []
    };
  }
  const earliest = snapshots[0];
  const latest = snapshots[snapshots.length - 1];
  const newGenres = latest.subGenres.filter(g => !earliest.subGenres.includes(g));
  const droppedGenres = earliest.subGenres.filter(g => !latest.subGenres.includes(g));
  let shiftType: 'expansion' | 'refinement' | 'pivot' | 'stable' = 'stable';
  if (newGenres.length > 2 && droppedGenres.length === 0) {
    shiftType = 'expansion';
  } else if (newGenres.length === 0 && droppedGenres.length > 1) {
    shiftType = 'refinement';
  } else if (newGenres.length > 0 && droppedGenres.length > 0) {
    shiftType = 'pivot';
  }
  return {
    hasShifted: newGenres.length > 0 || droppedGenres.length > 0,
    shiftType,
    newGenres,
    droppedGenres
  };
}
export function findCrossoverVenues(currentGenres: string[], emergingGenres: string[], location?: string): CrossoverOpportunity[] {
  let opportunities = mockCrossoverOpportunities;

  // Filter by location if specified
  if (location) {
    opportunities = opportunities.filter(opp => opp.city.toLowerCase().includes(location.toLowerCase()));
  }

  // Score based on genre alignment
  const scored = opportunities.map(opp => {
    let score = opp.matchScore;

    // Bonus for matching emerging genres
    emergingGenres.forEach(genre => {
      if (opp.primaryGenres.some(pg => pg.toLowerCase().includes(genre.toLowerCase()))) {
        score += 10;
      }
    });
    return {
      ...opp,
      matchScore: Math.min(100, score)
    };
  });
  return scored.sort((a, b) => b.matchScore - a.matchScore);
}
export function generateEvolutionInsights(evolution: GenreEvolution): {
  summary: string;
  opportunities: string[];
  warnings: string[];
} {
  const shift = detectGenreShift(evolution.snapshots);
  let summary = '';
  const opportunities: string[] = [];
  const warnings: string[] = [];
  if (shift.shiftType === 'expansion') {
    summary = `Your sound is expanding! You've added ${shift.newGenres.join(', ')} to your palette while maintaining your core ${evolution.currentGenres[0]} identity.`;
    opportunities.push('Explore venues that book multiple genres you now cover');
    opportunities.push('Market yourself as versatile and genre-fluid');
    opportunities.push('Consider festival slots that value diversity');
  } else if (shift.shiftType === 'refinement') {
    summary = `You're refining your sound, focusing on ${evolution.currentGenres.slice(0, 2).join(' and ')}.`;
    opportunities.push('Target venues specializing in your refined genres');
    opportunities.push('Build deeper connections in your core scene');
    warnings.push('May lose some crossover booking opportunities');
  } else if (shift.shiftType === 'pivot') {
    summary = `Your sound is evolving! Moving from ${shift.droppedGenres.join(', ')} toward ${shift.newGenres.join(', ')}.`;
    opportunities.push('Perfect time to explore new venue circuits');
    opportunities.push('Rebrand and reach new audiences');
    warnings.push('Some existing venues may not fit your new direction');
    warnings.push('Update your EPK to reflect your evolution');
  } else {
    summary = `Your sound has remained consistent in ${evolution.currentGenres.join(', ')}.`;
    opportunities.push('Deepen relationships with venues in your genre');
    opportunities.push('Build reputation as reliable act in your scene');
  }
  return {
    summary,
    opportunities,
    warnings
  };
}