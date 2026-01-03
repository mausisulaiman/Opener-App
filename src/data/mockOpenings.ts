export type CompensationType = 'paid' | 'door-split' | 'exposure';
export interface Opening {
  id: string;
  venue: string;
  location: string;
  city: string;
  state: string;
  date: string;
  genre: string[];
  headliner: string;
  compensation: CompensationType;
  amount?: string;
  description: string;
  promoterName: string;
  promoterContact: string;
  postedDate: string;
  latitude: number;
  longitude: number;
}
export const mockOpenings: Opening[] = [{
  id: '1',
  venue: 'The Velvet Lounge',
  location: 'Austin, TX',
  city: 'Austin',
  state: 'TX',
  date: '2023-11-15',
  genre: ['Indie Rock', 'Alternative'],
  headliner: 'Neon Trees',
  compensation: 'paid',
  amount: '$250',
  description: 'Looking for a high-energy indie rock band to open for Neon Trees. Set time is 45 minutes. Must have original material.',
  promoterName: 'Red River Productions',
  promoterContact: 'booking@redriver.com',
  postedDate: '2023-10-01',
  latitude: 30.2672,
  longitude: -97.7431
}, {
  id: '2',
  venue: 'Basement East',
  location: 'Nashville, TN',
  city: 'Nashville',
  state: 'TN',
  date: '2023-11-20',
  genre: ['Folk', 'Americana'],
  headliner: 'The Lone Bellow',
  compensation: 'door-split',
  description: 'Intimate acoustic opener needed. 30 minute set. Great exposure opportunity for emerging folk artists.',
  promoterName: 'Music City Bookings',
  promoterContact: 'hello@musiccitybookings.com',
  postedDate: '2023-10-05',
  latitude: 36.1627,
  longitude: -86.7816
}, {
  id: '3',
  venue: '9:30 Club',
  location: 'Washington, DC',
  city: 'Washington',
  state: 'DC',
  date: '2023-12-01',
  genre: ['Punk', 'Rock'],
  headliner: 'IDLES',
  compensation: 'paid',
  amount: '$500',
  description: 'High energy punk or garage rock band needed to warm up the crowd. Must be able to handle a large stage.',
  promoterName: 'IMP Concerts',
  promoterContact: 'booking@imp.com',
  postedDate: '2023-10-10',
  latitude: 38.9072,
  longitude: -77.0369
}, {
  id: '4',
  venue: 'The Echo',
  location: 'Los Angeles, CA',
  city: 'Los Angeles',
  state: 'CA',
  date: '2023-11-12',
  genre: ['Electronic', 'Synthpop'],
  headliner: 'Nation of Language',
  compensation: 'paid',
  amount: '$300',
  description: 'Seeking a synth-heavy local act. 40 min set. Visuals preferred but not required.',
  promoterName: 'Spaceland Presents',
  promoterContact: 'talent@spaceland.com',
  postedDate: '2023-10-12',
  latitude: 34.0522,
  longitude: -118.2437
}, {
  id: '5',
  venue: 'Empty Bottle',
  location: 'Chicago, IL',
  city: 'Chicago',
  state: 'IL',
  date: '2023-11-25',
  genre: ['Garage', 'Psych Rock'],
  headliner: 'Ty Segall',
  compensation: 'paid',
  amount: '$400',
  description: 'Loud, fuzzy, and fast. We need a local opener that fits the vibe. 30 mins.',
  promoterName: 'Empty Bottle Presents',
  promoterContact: 'booking@emptybottle.com',
  postedDate: '2023-10-15',
  latitude: 41.8781,
  longitude: -87.6298
}, {
  id: '6',
  venue: "Baby's All Right",
  location: 'Brooklyn, NY',
  city: 'Brooklyn',
  state: 'NY',
  date: '2023-12-05',
  genre: ['Dream Pop', 'Shoegaze'],
  headliner: 'Beach Fossils',
  compensation: 'door-split',
  description: 'Looking for atmospheric sounds to start the night. 45 minute set.',
  promoterName: 'Bowery Presents',
  promoterContact: 'info@bowerypresents.com',
  postedDate: '2023-10-18',
  latitude: 40.6782,
  longitude: -73.9442
}, {
  id: '7',
  venue: 'The Earl',
  location: 'Atlanta, GA',
  city: 'Atlanta',
  state: 'GA',
  date: '2023-11-30',
  genre: ['Hip Hop', 'R&B'],
  headliner: 'EarthGang',
  compensation: 'paid',
  amount: '$350',
  description: 'Local support needed. Must bring a crowd. 30 minute set.',
  promoterName: 'Zero Mile',
  promoterContact: 'booking@zeromile.com',
  postedDate: '2023-10-20',
  latitude: 33.749,
  longitude: -84.388
}, {
  id: '8',
  venue: 'Mohawk',
  location: 'Austin, TX',
  city: 'Austin',
  state: 'TX',
  date: '2023-12-10',
  genre: ['Metal', 'Hardcore'],
  headliner: 'Power Trip',
  compensation: 'paid',
  amount: '$300',
  description: 'Heavy local opener needed. Mosh pit friendly.',
  promoterName: 'Transmission Events',
  promoterContact: 'booking@transmission.com',
  postedDate: '2023-10-22',
  latitude: 30.2672,
  longitude: -97.7431
}];