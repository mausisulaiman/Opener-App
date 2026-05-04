export interface VenueCluster {
  id: string;
  centerCity: string;
  centerState: string;
  centerLatitude: number;
  centerLongitude: number;
  radius: number; // miles

  // Venues in cluster
  venues: {
    id: string;
    name: string;
    city: string;
    address: string;
    latitude: number;
    longitude: number;
    distanceFromCenter: number;
    averageCapacity: number;
    typicalGenres: string[];
    averageGuarantee?: number;
  }[];

  // Cluster stats
  totalVenues: number;
  averageDistance: number;
}
export const mockVenueClusters: VenueCluster[] = [{
  id: 'cluster1',
  centerCity: 'Austin',
  centerState: 'TX',
  centerLatitude: 30.2672,
  centerLongitude: -97.7431,
  radius: 50,
  venues: [{
    id: 'v1',
    name: 'The Velvet Lounge',
    city: 'Austin',
    address: '123 Music St',
    latitude: 30.2672,
    longitude: -97.7431,
    distanceFromCenter: 0,
    averageCapacity: 300,
    typicalGenres: ['rock', 'indie'],
    averageGuarantee: 500
  }, {
    id: 'v2',
    name: 'Mohawk Austin',
    city: 'Austin',
    address: '912 Red River St',
    latitude: 30.2676,
    longitude: -97.735,
    distanceFromCenter: 0.5,
    averageCapacity: 400,
    typicalGenres: ['rock', 'punk', 'indie'],
    averageGuarantee: 600
  }, {
    id: 'v3',
    name: "Emo's East",
    city: 'Austin',
    address: '2015 E Riverside Dr',
    latitude: 30.2515,
    longitude: -97.7289,
    distanceFromCenter: 1.2,
    averageCapacity: 500,
    typicalGenres: ['rock', 'metal', 'punk'],
    averageGuarantee: 700
  }, {
    id: 'v4',
    name: "Stubb's BBQ",
    city: 'Austin',
    address: '801 Red River St',
    latitude: 30.2668,
    longitude: -97.7355,
    distanceFromCenter: 0.6,
    averageCapacity: 600,
    typicalGenres: ['rock', 'country', 'indie'],
    averageGuarantee: 800
  }, {
    id: 'v5',
    name: 'The Saxon Pub',
    city: 'Austin',
    address: '1320 S Lamar Blvd',
    latitude: 30.2545,
    longitude: -97.7658,
    distanceFromCenter: 1.5,
    averageCapacity: 150,
    typicalGenres: ['blues', 'rock', 'folk'],
    averageGuarantee: 300
  }],
  totalVenues: 5,
  averageDistance: 0.76
}, {
  id: 'cluster2',
  centerCity: 'Dallas',
  centerState: 'TX',
  centerLatitude: 32.7831,
  centerLongitude: -96.7806,
  radius: 50,
  venues: [{
    id: 'v6',
    name: 'Deep Ellum Art Company',
    city: 'Dallas',
    address: '3200 Commerce St',
    latitude: 32.7831,
    longitude: -96.7806,
    distanceFromCenter: 0,
    averageCapacity: 450,
    typicalGenres: ['rock', 'indie', 'electronic'],
    averageGuarantee: 600
  }, {
    id: 'v7',
    name: 'The Bomb Factory',
    city: 'Dallas',
    address: '2713 Canton St',
    latitude: 32.7845,
    longitude: -96.7789,
    distanceFromCenter: 0.2,
    averageCapacity: 800,
    typicalGenres: ['rock', 'indie', 'pop'],
    averageGuarantee: 1000
  }, {
    id: 'v8',
    name: 'Trees',
    city: 'Dallas',
    address: '2709 Elm St',
    latitude: 32.7838,
    longitude: -96.7798,
    distanceFromCenter: 0.1,
    averageCapacity: 350,
    typicalGenres: ['indie', 'rock', 'punk'],
    averageGuarantee: 500
  }],
  totalVenues: 3,
  averageDistance: 0.1
}, {
  id: 'cluster3',
  centerCity: 'Houston',
  centerState: 'TX',
  centerLatitude: 29.8011,
  centerLongitude: -95.3675,
  radius: 50,
  venues: [{
    id: 'v9',
    name: 'White Oak Music Hall',
    city: 'Houston',
    address: '2915 N Main St',
    latitude: 29.8011,
    longitude: -95.3675,
    distanceFromCenter: 0,
    averageCapacity: 550,
    typicalGenres: ['rock', 'indie', 'electronic'],
    averageGuarantee: 650
  }, {
    id: 'v10',
    name: 'House of Blues Houston',
    city: 'Houston',
    address: '1204 Caroline St',
    latitude: 29.752,
    longitude: -95.3617,
    distanceFromCenter: 3.5,
    averageCapacity: 1000,
    typicalGenres: ['rock', 'blues', 'pop'],
    averageGuarantee: 1200
  }, {
    id: 'v11',
    name: 'The Continental Club',
    city: 'Houston',
    address: '3700 Main St',
    latitude: 29.738,
    longitude: -95.395,
    distanceFromCenter: 4.2,
    averageCapacity: 200,
    typicalGenres: ['rock', 'country', 'blues'],
    averageGuarantee: 350
  }],
  totalVenues: 3,
  averageDistance: 2.57
}];
export function getVenueCluster(city: string): VenueCluster | undefined {
  return mockVenueClusters.find(vc => vc.centerCity.toLowerCase() === city.toLowerCase());
}
export function findNearbyClusters(latitude: number, longitude: number, maxDistance: number = 100): VenueCluster[] {
  return mockVenueClusters.filter(cluster => {
    const distance = calculateDistance(latitude, longitude, cluster.centerLatitude, cluster.centerLongitude);
    return distance <= maxDistance;
  });
}
export function getClustersByGenre(genre: string): VenueCluster[] {
  return mockVenueClusters.filter(cluster => cluster.venues.some(venue => venue.typicalGenres.some(g => g.toLowerCase().includes(genre.toLowerCase()))));
}

// Haversine formula for distance calculation
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959; // Earth's radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}