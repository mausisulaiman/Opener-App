export interface ArtistAnalytics {
  userId: string;
  totalApplications: number;
  acceptedApplications: number;
  deniedApplications: number;
  pendingApplications: number;
  acceptanceRate: number;
  profileViews: number;
  profileViewsThisMonth: number;
  averageResponseTime: number; // in hours
  mostSuccessfulGenre: string;
  applicationsByMonth: {
    month: string;
    applications: number;
    accepted: number;
  }[];
}
export interface PromoterAnalytics {
  userId: string;
  totalOpenings: number;
  activeOpenings: number;
  averageApplicationsPerOpening: number;
  averageResponseTime: number; // in hours
  totalApplicationsReceived: number;
  acceptanceRate: number;
  mostPopularGenre: string;
  openingsByMonth: {
    month: string;
    openings: number;
    applications: number;
  }[];
  bestPostingTimes: {
    dayOfWeek: string;
    hour: number;
    averageApplications: number;
  }[];
}
export const mockArtistAnalytics: ArtistAnalytics = {
  userId: 'u1',
  totalApplications: 12,
  acceptedApplications: 3,
  deniedApplications: 4,
  pendingApplications: 5,
  acceptanceRate: 25,
  // 3/12 = 25%
  profileViews: 247,
  profileViewsThisMonth: 89,
  averageResponseTime: 48,
  // 2 days
  mostSuccessfulGenre: 'Indie Rock',
  applicationsByMonth: [{
    month: 'Aug',
    applications: 3,
    accepted: 1
  }, {
    month: 'Sep',
    applications: 4,
    accepted: 1
  }, {
    month: 'Oct',
    applications: 5,
    accepted: 1
  }]
};
export const mockPromoterAnalytics: PromoterAnalytics = {
  userId: 'u2',
  totalOpenings: 8,
  activeOpenings: 3,
  averageApplicationsPerOpening: 5.2,
  averageResponseTime: 36,
  // 1.5 days
  totalApplicationsReceived: 42,
  acceptanceRate: 19,
  // 8/42 = 19%
  mostPopularGenre: 'Indie Rock',
  openingsByMonth: [{
    month: 'Aug',
    openings: 2,
    applications: 12
  }, {
    month: 'Sep',
    openings: 3,
    applications: 15
  }, {
    month: 'Oct',
    openings: 3,
    applications: 15
  }],
  bestPostingTimes: [{
    dayOfWeek: 'Monday',
    hour: 10,
    averageApplications: 7.2
  }, {
    dayOfWeek: 'Tuesday',
    hour: 14,
    averageApplications: 6.8
  }, {
    dayOfWeek: 'Wednesday',
    hour: 9,
    averageApplications: 6.5
  }]
};