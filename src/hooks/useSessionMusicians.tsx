import React, { useState } from 'react';
export interface SessionMusician {
  id: string;
  name: string;
  instrument: string[];
  genres: string[];
  location: string;
  hourlyRate: number;
  experience: string;
  bio: string;
  availability: 'available' | 'limited' | 'booked';
  rating: number;
  reviewCount: number;
  profileImage?: string;
  audioSamples?: string[];
  verified: boolean;
}
export interface SessionBooking {
  id: string;
  musicianId: string;
  clientId: string;
  clientName: string;
  musicianName: string;
  date: Date;
  duration: number; // hours
  rate: number;
  totalAmount: number;
  platformFee: number; // 12.5% commission
  netAmount: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  location?: string;
}
const MOCK_MUSICIANS: SessionMusician[] = [{
  id: 'sm1',
  name: 'Sarah Chen',
  instrument: ['Drums', 'Percussion'],
  genres: ['Rock', 'Pop', 'Indie'],
  location: 'Los Angeles, CA',
  hourlyRate: 75,
  experience: '10+ years',
  bio: 'Professional session drummer with studio and live experience. Toured with major label artists.',
  availability: 'available',
  rating: 4.9,
  reviewCount: 47,
  verified: true
}, {
  id: 'sm2',
  name: 'Marcus Johnson',
  instrument: ['Bass Guitar', 'Upright Bass'],
  genres: ['Jazz', 'R&B', 'Funk'],
  location: 'New York, NY',
  hourlyRate: 85,
  experience: '15+ years',
  bio: 'Berklee-trained bassist specializing in groove-based music. Studio and live work.',
  availability: 'limited',
  rating: 5.0,
  reviewCount: 62,
  verified: true
}, {
  id: 'sm3',
  name: 'Emma Rodriguez',
  instrument: ['Violin', 'Viola'],
  genres: ['Classical', 'Folk', 'Indie'],
  location: 'Austin, TX',
  hourlyRate: 65,
  experience: '8+ years',
  bio: 'Classically trained string player. Available for recording sessions and live performances.',
  availability: 'available',
  rating: 4.8,
  reviewCount: 34,
  verified: true
}];
export function useSessionMusicians() {
  const [musicians] = useState<SessionMusician[]>(MOCK_MUSICIANS);
  const [bookings, setBookings] = useState<SessionBooking[]>([]);
  const PLATFORM_FEE_RATE = 0.125; // 12.5% commission
  const searchMusicians = (filters?: {
    instrument?: string;
    genre?: string;
    location?: string;
    maxRate?: number;
  }): SessionMusician[] => {
    let results = [...musicians];
    if (filters?.instrument) {
      results = results.filter(m => m.instrument.some(i => i.toLowerCase().includes(filters.instrument!.toLowerCase())));
    }
    if (filters?.genre) {
      results = results.filter(m => m.genres.some(g => g.toLowerCase().includes(filters.genre!.toLowerCase())));
    }
    if (filters?.location) {
      results = results.filter(m => m.location.toLowerCase().includes(filters.location!.toLowerCase()));
    }
    if (filters?.maxRate) {
      results = results.filter(m => m.hourlyRate <= filters.maxRate!);
    }
    return results;
  };
  const bookMusician = async (musicianId: string, clientId: string, clientName: string, date: Date, duration: number, notes?: string, location?: string): Promise<SessionBooking> => {
    const musician = musicians.find(m => m.id === musicianId);
    if (!musician) throw new Error('Musician not found');
    const totalAmount = musician.hourlyRate * duration;
    const platformFee = totalAmount * PLATFORM_FEE_RATE;
    const netAmount = totalAmount - platformFee;
    const booking: SessionBooking = {
      id: Date.now().toString(),
      musicianId,
      clientId,
      clientName,
      musicianName: musician.name,
      date,
      duration,
      rate: musician.hourlyRate,
      totalAmount,
      platformFee,
      netAmount,
      status: 'pending',
      notes,
      location
    };
    setBookings(prev => [...prev, booking]);
    return booking;
  };
  const getUserBookings = (userId: string): SessionBooking[] => {
    return bookings.filter(b => b.clientId === userId || b.musicianId === userId);
  };
  const updateBookingStatus = (bookingId: string, status: SessionBooking['status']) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? {
      ...b,
      status
    } : b));
  };
  return {
    musicians,
    bookings,
    searchMusicians,
    bookMusician,
    getUserBookings,
    updateBookingStatus,
    PLATFORM_FEE_RATE
  };
}