export interface EmailPreferences {
  userId: string;

  // Opportunity Notifications
  newOpportunities: {
    enabled: boolean;
    frequency: 'instant' | 'daily' | 'weekly';
    matchingGenres: boolean;
    matchingLocation: boolean;
    minCompensation?: 'paid' | 'door-split' | 'any';
  };

  // Application Updates
  applicationUpdates: {
    enabled: boolean;
    statusChanges: boolean;
    newMessages: boolean;
    deadlineReminders: boolean;
  };

  // Follower Activity
  followerActivity: {
    enabled: boolean;
    newFollowers: boolean;
    followingActivity: boolean; // Posts from people you follow
  };

  // Show Reminders
  showReminders: {
    enabled: boolean;
    daysBefore: number[];
    includeLogistics: boolean;
  };

  // Marketing
  marketing: {
    enabled: boolean;
    newsletter: boolean;
    productUpdates: boolean;
    tips: boolean;
  };

  // Metadata
  lastModified: string;
}
export const mockEmailPreferences: EmailPreferences[] = [{
  userId: 'u1',
  newOpportunities: {
    enabled: true,
    frequency: 'daily',
    matchingGenres: true,
    matchingLocation: true,
    minCompensation: 'paid'
  },
  applicationUpdates: {
    enabled: true,
    statusChanges: true,
    newMessages: true,
    deadlineReminders: true
  },
  followerActivity: {
    enabled: true,
    newFollowers: true,
    followingActivity: false
  },
  showReminders: {
    enabled: true,
    daysBefore: [7, 3, 1],
    includeLogistics: true
  },
  marketing: {
    enabled: false,
    newsletter: false,
    productUpdates: true,
    tips: false
  },
  lastModified: '2023-11-01T10:00:00Z'
}, {
  userId: 'u2',
  newOpportunities: {
    enabled: false,
    frequency: 'weekly',
    matchingGenres: false,
    matchingLocation: false
  },
  applicationUpdates: {
    enabled: true,
    statusChanges: true,
    newMessages: true,
    deadlineReminders: false
  },
  followerActivity: {
    enabled: true,
    newFollowers: true,
    followingActivity: true
  },
  showReminders: {
    enabled: true,
    daysBefore: [3, 1],
    includeLogistics: false
  },
  marketing: {
    enabled: true,
    newsletter: true,
    productUpdates: true,
    tips: true
  },
  lastModified: '2023-10-15T14:30:00Z'
}];
export function getEmailPreferences(userId: string): EmailPreferences | undefined {
  return mockEmailPreferences.find(ep => ep.userId === userId);
}
export function getDefaultEmailPreferences(userId: string): EmailPreferences {
  return {
    userId,
    newOpportunities: {
      enabled: true,
      frequency: 'daily',
      matchingGenres: true,
      matchingLocation: true,
      minCompensation: 'any'
    },
    applicationUpdates: {
      enabled: true,
      statusChanges: true,
      newMessages: true,
      deadlineReminders: true
    },
    followerActivity: {
      enabled: true,
      newFollowers: true,
      followingActivity: false
    },
    showReminders: {
      enabled: true,
      daysBefore: [7, 3, 1],
      includeLogistics: true
    },
    marketing: {
      enabled: false,
      newsletter: false,
      productUpdates: false,
      tips: false
    },
    lastModified: new Date().toISOString()
  };
}