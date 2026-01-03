import React, { useEffect, useState } from 'react';
interface Coordinates {
  latitude: number;
  longitude: number;
}
interface LocationState {
  coordinates: Coordinates | null;
  error: string | null;
  loading: boolean;
  permissionGranted: boolean;
}
export function useGeolocation() {
  const [location, setLocation] = useState<LocationState>({
    coordinates: null,
    error: null,
    loading: true,
    permissionGranted: false
  });
  useEffect(() => {
    // Check if permission was previously granted
    const permission = localStorage.getItem('location_permission');
    if (permission === 'granted') {
      requestLocation();
    } else {
      setLocation(prev => ({
        ...prev,
        loading: false
      }));
    }
  }, []);
  const requestLocation = () => {
    setLocation(prev => ({
      ...prev,
      loading: true,
      error: null
    }));
    if (!navigator.geolocation) {
      setLocation(prev => ({
        ...prev,
        loading: false,
        error: 'Geolocation is not supported by your browser'
      }));
      return;
    }
    navigator.geolocation.getCurrentPosition(position => {
      setLocation({
        coordinates: {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        },
        error: null,
        loading: false,
        permissionGranted: true
      });
      localStorage.setItem('location_permission', 'granted');
    }, error => {
      setLocation({
        coordinates: null,
        error: error.message,
        loading: false,
        permissionGranted: false
      });
    });
  };
  // Haversine formula to calculate distance in miles
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 3959; // Radius of Earth in miles
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return Math.round(d * 10) / 10; // Round to 1 decimal place
  };
  return {
    ...location,
    requestLocation,
    calculateDistance
  };
}