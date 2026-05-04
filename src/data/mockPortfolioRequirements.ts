export interface PortfolioRequirement {
  id: string;
  field: string;
  label: string;
  description: string;
  required: boolean;
  weight: number; // For calculating completeness score
}
export interface PortfolioCompleteness {
  userId: string;

  // Overall
  completenessScore: number; // 0-100
  isComplete: boolean;
  canApply: boolean;

  // Individual requirements
  requirements: {
    [key: string]: {
      completed: boolean;
      value?: any;
    };
  };

  // Missing items
  missingRequired: string[];
  missingOptional: string[];

  // Last updated
  lastUpdated: string;
}
export const portfolioRequirements: PortfolioRequirement[] = [{
  id: 'bio',
  field: 'bio',
  label: 'Biography',
  description: 'A detailed bio about your music and experience (minimum 100 characters)',
  required: true,
  weight: 15
}, {
  id: 'location',
  field: 'location',
  label: 'Location',
  description: 'Your primary location or touring base',
  required: true,
  weight: 10
}, {
  id: 'genres',
  field: 'genres',
  label: 'Genres',
  description: 'At least one genre tag',
  required: true,
  weight: 10
}, {
  id: 'audio',
  field: 'audioFiles',
  label: 'Audio Samples',
  description: 'At least 2 audio samples of your music',
  required: true,
  weight: 25
}, {
  id: 'photos',
  field: 'pressPhotos',
  label: 'Press Photos',
  description: 'At least 2 professional photos',
  required: true,
  weight: 20
}, {
  id: 'social',
  field: 'socialLinks',
  label: 'Social Media',
  description: 'At least one social media link',
  required: false,
  weight: 10
}, {
  id: 'videos',
  field: 'videos',
  label: 'Performance Videos',
  description: 'At least one live performance video',
  required: false,
  weight: 10
}];
export const mockPortfolioCompleteness: PortfolioCompleteness[] = [{
  userId: 'u1',
  completenessScore: 95,
  isComplete: true,
  canApply: true,
  requirements: {
    bio: {
      completed: true,
      value: 'Full bio text...'
    },
    location: {
      completed: true,
      value: 'Austin, TX'
    },
    genres: {
      completed: true,
      value: ['Rock', 'Indie']
    },
    audio: {
      completed: true,
      value: 3
    },
    photos: {
      completed: true,
      value: 5
    },
    social: {
      completed: true,
      value: 4
    },
    videos: {
      completed: true,
      value: 2
    }
  },
  missingRequired: [],
  missingOptional: [],
  lastUpdated: '2023-11-20T10:00:00Z'
}, {
  userId: 'u4',
  completenessScore: 65,
  isComplete: false,
  canApply: false,
  requirements: {
    bio: {
      completed: true,
      value: 'Short bio...'
    },
    location: {
      completed: true,
      value: 'Nashville, TN'
    },
    genres: {
      completed: true,
      value: ['Punk']
    },
    audio: {
      completed: true,
      value: 2
    },
    photos: {
      completed: false,
      value: 1
    },
    social: {
      completed: true,
      value: 2
    },
    videos: {
      completed: false,
      value: 0
    }
  },
  missingRequired: ['photos'],
  missingOptional: ['videos'],
  lastUpdated: '2023-11-20T10:00:00Z'
}];
export function getPortfolioCompleteness(userId: string): PortfolioCompleteness | undefined {
  return mockPortfolioCompleteness.find(pc => pc.userId === userId);
}
export function calculateCompleteness(user: any): PortfolioCompleteness {
  const requirements: PortfolioCompleteness['requirements'] = {};
  let totalWeight = 0;
  let completedWeight = 0;
  const missingRequired: string[] = [];
  const missingOptional: string[] = [];
  portfolioRequirements.forEach(req => {
    let completed = false;
    let value: any;
    switch (req.field) {
      case 'bio':
        completed = user.bio && user.bio.length >= 100;
        value = user.bio;
        break;
      case 'location':
        completed = !!user.location;
        value = user.location;
        break;
      case 'genres':
        completed = user.genres && user.genres.length > 0;
        value = user.genres;
        break;
      case 'audioFiles':
        completed = user.audioFiles && user.audioFiles.length >= 2;
        value = user.audioFiles?.length || 0;
        break;
      case 'pressPhotos':
        completed = user.pressPhotos && user.pressPhotos.length >= 2;
        value = user.pressPhotos?.length || 0;
        break;
      case 'socialLinks':
        completed = user.socialLinks && Object.keys(user.socialLinks).length > 0;
        value = user.socialLinks ? Object.keys(user.socialLinks).length : 0;
        break;
      case 'videos':
        completed = user.videos && user.videos.length >= 1;
        value = user.videos?.length || 0;
        break;
    }
    requirements[req.id] = {
      completed,
      value
    };
    totalWeight += req.weight;
    if (completed) {
      completedWeight += req.weight;
    } else {
      if (req.required) {
        missingRequired.push(req.label);
      } else {
        missingOptional.push(req.label);
      }
    }
  });
  const completenessScore = Math.round(completedWeight / totalWeight * 100);
  const isComplete = missingRequired.length === 0;
  const canApply = completenessScore >= 70; // Minimum 70% to apply

  return {
    userId: user.id,
    completenessScore,
    isComplete,
    canApply,
    requirements,
    missingRequired,
    missingOptional,
    lastUpdated: new Date().toISOString()
  };
}
export function getMinimumRequirements(): PortfolioRequirement[] {
  return portfolioRequirements.filter(req => req.required);
}
export function getOptionalRequirements(): PortfolioRequirement[] {
  return portfolioRequirements.filter(req => !req.required);
}