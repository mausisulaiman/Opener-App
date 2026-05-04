import React, { useState } from 'react';
export interface FeaturedListing {
  id: string;
  userId: string;
  type: 'artist_profile' | 'show_listing';
  startDate: Date;
  endDate: Date;
  status: 'active' | 'expired' | 'pending';
  price: number;
  impressions: number;
  clicks: number;
}
export interface FeaturedListingPlan {
  id: string;
  name: string;
  duration: number; // days
  price: number;
  features: string[];
  popular?: boolean;
}
export const ARTIST_FEATURED_PLANS: FeaturedListingPlan[] = [{
  id: 'artist_7day',
  name: '7 Days',
  duration: 7,
  price: 49,
  features: ['Top of search results', 'Homepage featured section', 'Priority in recommendations', 'Analytics dashboard']
}, {
  id: 'artist_30day',
  name: '30 Days',
  duration: 30,
  price: 149,
  features: ['Top of search results', 'Homepage featured section', 'Priority in recommendations', 'Analytics dashboard', 'Featured badge on profile'],
  popular: true
}, {
  id: 'artist_90day',
  name: '90 Days',
  duration: 90,
  price: 349,
  features: ['Top of search results', 'Homepage featured section', 'Priority in recommendations', 'Analytics dashboard', 'Featured badge on profile', 'Social media promotion']
}];
export const SHOW_FEATURED_PLANS: FeaturedListingPlan[] = [{
  id: 'show_3day',
  name: '3 Days',
  duration: 3,
  price: 29,
  features: ['Top of browse page', 'Highlighted in search', 'More applications']
}, {
  id: 'show_7day',
  name: '7 Days',
  duration: 7,
  price: 59,
  features: ['Top of browse page', 'Highlighted in search', 'More applications', 'Featured badge'],
  popular: true
}, {
  id: 'show_14day',
  name: '14 Days',
  duration: 14,
  price: 99,
  features: ['Top of browse page', 'Highlighted in search', 'More applications', 'Featured badge', 'Email blast to artists']
}];
export function useFeaturedListings() {
  const [listings, setListings] = useState<FeaturedListing[]>([]);
  const purchaseFeaturedListing = async (userId: string, type: 'artist_profile' | 'show_listing', planId: string) => {
    // Find the plan
    const plans = type === 'artist_profile' ? ARTIST_FEATURED_PLANS : SHOW_FEATURED_PLANS;
    const plan = plans.find(p => p.id === planId);
    if (!plan) return null;
    // Simulate purchase
    const newListing: FeaturedListing = {
      id: Date.now().toString(),
      userId,
      type,
      startDate: new Date(),
      endDate: new Date(Date.now() + plan.duration * 24 * 60 * 60 * 1000),
      status: 'active',
      price: plan.price,
      impressions: 0,
      clicks: 0
    };
    setListings(prev => [...prev, newListing]);
    return newListing;
  };
  const getActiveListings = (userId: string) => {
    return listings.filter(l => l.userId === userId && l.status === 'active' && new Date(l.endDate) > new Date());
  };
  const hasActiveFeaturedListing = (userId: string, type?: 'artist_profile' | 'show_listing') => {
    const active = getActiveListings(userId);
    if (type) {
      return active.some(l => l.type === type);
    }
    return active.length > 0;
  };
  return {
    listings,
    purchaseFeaturedListing,
    getActiveListings,
    hasActiveFeaturedListing,
    ARTIST_FEATURED_PLANS,
    SHOW_FEATURED_PLANS
  };
}